import { Component } from '@angular/core';

@Component({
  selector: 'app-product-detail',
  template: `
    <div class="detail-container">
      <h2>Detalhes do Produto</h2>
      <p>Componente de detalhes - ID: {{ productId }}</p>
      <button (click)="goBack()">← Voltar</button>
    </div>
  `,
  styles: [`
    .detail-container {
      padding: 2rem;
    }
    button {
      margin-top: 1rem;
      padding: 0.5rem 1rem;
      background: #1976d2;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }
  `]
})
export class ProductDetailComponent {
  productId: string = '1';

  goBack(): void {
    window.history.back();
  }
}
