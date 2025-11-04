import { Component, OnInit } from '@angular/core';

interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  category: string;
  inStock: boolean;
}

@Component({
  selector: 'app-products',
  template: `
    <div class="products-container">
      <div class="header">
        <h1>📦 Catálogo de Produtos</h1>
        <p class="subtitle">MFE Products - Carregado dinamicamente via Module Federation</p>
      </div>

      <div class="filters">
        <button 
          *ngFor="let category of categories" 
          (click)="filterByCategory(category)"
          [class.active]="selectedCategory === category"
          class="filter-btn">
          {{ category }}
        </button>
      </div>

      <div class="products-grid">
        <div *ngFor="let product of filteredProducts" class="product-card">
          <div class="product-header">
            <h3>{{ product.name }}</h3>
            <span class="badge" [class.in-stock]="product.inStock" [class.out-stock]="!product.inStock">
              {{ product.inStock ? 'Em Estoque' : 'Esgotado' }}
            </span>
          </div>
          <p class="category">{{ product.category }}</p>
          <p class="description">{{ product.description }}</p>
          <div class="product-footer">
            <span class="price">R$ {{ product.price.toFixed(2) }}</span>
            <button (click)="viewDetails(product.id)" class="details-btn">Ver Detalhes →</button>
          </div>
        </div>
      </div>

      <div *ngIf="filteredProducts.length === 0" class="empty-state">
        <p>Nenhum produto encontrado nesta categoria.</p>
      </div>
    </div>
  `,
  styles: [`
    .products-container {
      padding: 2rem;
      max-width: 1200px;
      margin: 0 auto;
    }

    .header {
      text-align: center;
      margin-bottom: 2rem;
    }

    .header h1 {
      color: #333;
      margin: 0 0 0.5rem 0;
    }

    .subtitle {
      color: #666;
      font-size: 0.9rem;
      background: #e3f2fd;
      padding: 0.5rem 1rem;
      border-radius: 20px;
      display: inline-block;
    }

    .filters {
      display: flex;
      gap: 1rem;
      justify-content: center;
      flex-wrap: wrap;
      margin-bottom: 2rem;
    }

    .filter-btn {
      padding: 0.5rem 1.5rem;
      border: 2px solid #1976d2;
      background: white;
      color: #1976d2;
      border-radius: 20px;
      cursor: pointer;
      transition: all 0.3s;
      font-weight: 500;
    }

    .filter-btn:hover {
      background: #e3f2fd;
    }

    .filter-btn.active {
      background: #1976d2;
      color: white;
    }

    .products-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 2rem;
      margin-bottom: 2rem;
    }

    .product-card {
      background: white;
      border: 1px solid #e0e0e0;
      border-radius: 8px;
      padding: 1.5rem;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      transition: transform 0.3s, box-shadow 0.3s;
    }

    .product-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 4px 16px rgba(0,0,0,0.15);
    }

    .product-header {
      display: flex;
      justify-content: space-between;
      align-items: start;
      margin-bottom: 0.5rem;
    }

    .product-header h3 {
      margin: 0;
      color: #333;
      font-size: 1.2rem;
    }

    .badge {
      font-size: 0.75rem;
      padding: 0.25rem 0.75rem;
      border-radius: 12px;
      font-weight: 600;
    }

    .badge.in-stock {
      background: #c8e6c9;
      color: #2e7d32;
    }

    .badge.out-stock {
      background: #ffcdd2;
      color: #c62828;
    }

    .category {
      color: #1976d2;
      font-size: 0.85rem;
      font-weight: 500;
      margin: 0 0 1rem 0;
    }

    .description {
      color: #666;
      line-height: 1.5;
      margin-bottom: 1.5rem;
    }

    .product-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 1rem;
      border-top: 1px solid #f0f0f0;
    }

    .price {
      font-size: 1.5rem;
      font-weight: bold;
      color: #2e7d32;
    }

    .details-btn {
      background: #1976d2;
      color: white;
      border: none;
      padding: 0.5rem 1rem;
      border-radius: 4px;
      cursor: pointer;
      transition: background 0.3s;
      font-weight: 500;
    }

    .details-btn:hover {
      background: #1565c0;
    }

    .empty-state {
      text-align: center;
      padding: 3rem;
      color: #999;
    }

    @media (max-width: 768px) {
      .products-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class ProductsComponent implements OnInit {
  products: Product[] = [
    { id: 1, name: 'Notebook Dell', price: 3499.99, description: 'Intel i7, 16GB RAM, SSD 512GB', category: 'Eletrônicos', inStock: true },
    { id: 2, name: 'Mouse Logitech', price: 89.90, description: 'Mouse sem fio ergonômico', category: 'Eletrônicos', inStock: true },
    { id: 3, name: 'Teclado Mecânico', price: 349.99, description: 'RGB, Switch Blue', category: 'Eletrônicos', inStock: false },
    { id: 4, name: 'Cadeira Gamer', price: 1299.00, description: 'Ergonômica, ajuste de altura', category: 'Móveis', inStock: true },
    { id: 5, name: 'Mesa para Escritório', price: 899.99, description: 'Madeira MDF, 120x60cm', category: 'Móveis', inStock: true },
    { id: 6, name: 'Monitor LG 27"', price: 1199.00, description: 'Full HD, 75Hz, IPS', category: 'Eletrônicos', inStock: true },
    { id: 7, name: 'Webcam HD', price: 299.00, description: '1080p, microfone embutido', category: 'Eletrônicos', inStock: false },
    { id: 8, name: 'Headset Gamer', price: 249.90, description: 'Som surround 7.1', category: 'Eletrônicos', inStock: true },
  ];

  filteredProducts: Product[] = [];
  categories: string[] = ['Todos', 'Eletrônicos', 'Móveis'];
  selectedCategory: string = 'Todos';

  ngOnInit(): void {
    this.filteredProducts = this.products;
  }

  filterByCategory(category: string): void {
    this.selectedCategory = category;
    if (category === 'Todos') {
      this.filteredProducts = this.products;
    } else {
      this.filteredProducts = this.products.filter(p => p.category === category);
    }
  }

  viewDetails(id: number): void {
    console.log('Navigating to product:', id);
    // Router navigation would go here
  }
}
