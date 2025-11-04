import { Component } from '@angular/core';

@Component({
  selector: 'app-fallback',
  template: `
    <div class="fallback-container">
      <div class="fallback-content">
        <div class="icon">⚠️</div>
        <h1>Micro Frontend Indisponível</h1>
        <p>Não foi possível carregar este módulo. Por favor, tente novamente mais tarde.</p>
        <button (click)="reload()" class="retry-button">🔄 Tentar Novamente</button>
        <a routerLink="/" class="home-link">← Voltar para Home</a>
      </div>
    </div>
  `,
  styles: [`
    .fallback-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 50vh;
      padding: 2rem;
    }

    .fallback-content {
      text-align: center;
      max-width: 500px;
    }

    .icon {
      font-size: 4rem;
      margin-bottom: 1rem;
    }

    h1 {
      color: #d32f2f;
      margin-bottom: 1rem;
    }

    p {
      color: #666;
      line-height: 1.6;
      margin-bottom: 2rem;
    }

    .retry-button {
      background: #1976d2;
      color: white;
      border: none;
      padding: 0.75rem 2rem;
      border-radius: 4px;
      font-size: 1rem;
      cursor: pointer;
      margin-bottom: 1rem;
      transition: background 0.3s;
    }

    .retry-button:hover {
      background: #1565c0;
    }

    .home-link {
      display: block;
      color: #1976d2;
      text-decoration: none;
      margin-top: 1rem;
    }

    .home-link:hover {
      text-decoration: underline;
    }
  `]
})
export class FallbackComponent {
  reload(): void {
    window.location.reload();
  }
}
