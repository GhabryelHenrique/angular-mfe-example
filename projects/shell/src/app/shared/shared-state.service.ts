import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

export interface CartItem {
  productId: number;
  quantity: number;
  price: number;
}

/**
 * Shared State Service
 * 
 * Este serviço é compartilhado entre todos os Micro Frontends usando o pattern Singleton.
 * É configurado com providedIn: 'root' para garantir uma única instância na aplicação.
 * 
 * Uso:
 * - Compartilhar estado do usuário autenticado
 * - Compartilhar carrinho de compras
 * - Comunicação entre MFEs
 */
@Injectable({
  providedIn: 'root'
})
export class SharedStateService {
  // User State
  private userSubject = new BehaviorSubject<User | null>(null);
  public user$: Observable<User | null> = this.userSubject.asObservable();

  // Cart State
  private cartSubject = new BehaviorSubject<CartItem[]>([]);
  public cart$: Observable<CartItem[]> = this.cartSubject.asObservable();

  // Loading State
  private loadingSubject = new BehaviorSubject<boolean>(false);
  public loading$: Observable<boolean> = this.loadingSubject.asObservable();

  constructor() {
    console.log('SharedStateService initialized');
    this.loadUserFromStorage();
  }

  // User Methods
  setUser(user: User): void {
    this.userSubject.next(user);
    this.saveUserToStorage(user);
    this.dispatchUserEvent(user);
  }

  getUser(): User | null {
    return this.userSubject.value;
  }

  logout(): void {
    this.userSubject.next(null);
    this.clearUserFromStorage();
    this.dispatchUserEvent(null);
  }

  // Cart Methods
  addToCart(item: CartItem): void {
    const currentCart = this.cartSubject.value;
    const existingItem = currentCart.find(i => i.productId === item.productId);

    if (existingItem) {
      existingItem.quantity += item.quantity;
      this.cartSubject.next([...currentCart]);
    } else {
      this.cartSubject.next([...currentCart, item]);
    }

    this.dispatchCartEvent(this.cartSubject.value);
  }

  removeFromCart(productId: number): void {
    const currentCart = this.cartSubject.value;
    const updatedCart = currentCart.filter(item => item.productId !== productId);
    this.cartSubject.next(updatedCart);
    this.dispatchCartEvent(updatedCart);
  }

  clearCart(): void {
    this.cartSubject.next([]);
    this.dispatchCartEvent([]);
  }

  getCartTotal(): number {
    return this.cartSubject.value.reduce((total, item) => {
      return total + (item.price * item.quantity);
    }, 0);
  }

  getCartItemCount(): number {
    return this.cartSubject.value.reduce((count, item) => {
      return count + item.quantity;
    }, 0);
  }

  // Loading Methods
  setLoading(isLoading: boolean): void {
    this.loadingSubject.next(isLoading);
  }

  // Private Helper Methods
  private loadUserFromStorage(): void {
    try {
      const userJson = localStorage.getItem('user');
      if (userJson) {
        const user = JSON.parse(userJson);
        this.userSubject.next(user);
      }
    } catch (error) {
      console.error('Error loading user from storage:', error);
    }
  }

  private saveUserToStorage(user: User): void {
    try {
      localStorage.setItem('user', JSON.stringify(user));
    } catch (error) {
      console.error('Error saving user to storage:', error);
    }
  }

  private clearUserFromStorage(): void {
    try {
      localStorage.removeItem('user');
    } catch (error) {
      console.error('Error clearing user from storage:', error);
    }
  }

  // Custom Events for communication between MFEs
  private dispatchUserEvent(user: User | null): void {
    window.dispatchEvent(new CustomEvent('user-changed', { 
      detail: user 
    }));
  }

  private dispatchCartEvent(cart: CartItem[]): void {
    window.dispatchEvent(new CustomEvent('cart-updated', { 
      detail: { 
        items: cart,
        total: this.getCartTotal(),
        itemCount: this.getCartItemCount()
      } 
    }));
  }

  // Listen to custom events from other MFEs
  listenToUserChanges(callback: (user: User | null) => void): () => void {
    const handler = (event: any) => callback(event.detail);
    window.addEventListener('user-changed', handler);
    
    // Return cleanup function
    return () => window.removeEventListener('user-changed', handler);
  }

  listenToCartChanges(callback: (data: any) => void): () => void {
    const handler = (event: any) => callback(event.detail);
    window.addEventListener('cart-updated', handler);
    
    // Return cleanup function
    return () => window.removeEventListener('cart-updated', handler);
  }
}
