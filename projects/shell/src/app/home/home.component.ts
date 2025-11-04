import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  template: `
    <div class="home-container">
      <div class="hero">
        <h1>🚀 Bem-vindo ao Angular MFE Example</h1>
        <p class="subtitle">
          Demonstração de arquitetura Micro Frontends usando Module Federation
        </p>
      </div>

      <div class="cards">
        <div class="card">
          <div class="card-icon">📦</div>
          <h2>Products MFE</h2>
          <p>Micro frontend independente para gerenciamento de produtos</p>
          <a routerLink="/products" class="card-link">Acessar Products →</a>
        </div>

        <div class="card">
          <div class="card-icon">🛒</div>
          <h2>Orders MFE</h2>
          <p>Micro frontend independente para gerenciamento de pedidos</p>
          <a routerLink="/orders" class="card-link">Acessar Orders →</a>
        </div>
      </div>

      <div class="features">
        <h2>🎯 Características</h2>
        <ul>
          <li><strong>Deploy Independente:</strong> Cada MFE pode ser implantado separadamente</li>
          <li><strong>Lazy Loading:</strong> Carregamento sob demanda dos micro frontends</li>
          <li><strong>Shared Dependencies:</strong> Compartilhamento eficiente de bibliotecas</li>
          <li><strong>Autonomia de Times:</strong> Desenvolvimento paralelo e independente</li>
        </ul>
      </div>

      <div class="tech-stack">
        <h2>🛠️ Tecnologias</h2>
        <div class="tech-badges">
          <span class="badge">Angular 17+</span>
          <span class="badge">Webpack 5</span>
          <span class="badge">Module Federation</span>
          <span class="badge">TypeScript</span>
          <span class="badge">RxJS</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .home-container {
      max-width: 1000px;
      margin: 0 auto;
    }

    .hero {
      text-align: center;
      padding: 3rem 0;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border-radius: 12px;
      margin-bottom: 3rem;
    }

    .hero h1 {
      font-size: 2.5rem;
      margin: 0 0 1rem 0;
    }

    .subtitle {
      font-size: 1.2rem;
      opacity: 0.9;
    }

    .cards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
      margin-bottom: 3rem;
    }

    .card {
      background: white;
      border: 1px solid #e0e0e0;
      border-radius: 8px;
      padding: 2rem;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      transition: transform 0.3s, box-shadow 0.3s;
    }

    .card:hover {
      transform: translateY(-4px);
      box-shadow: 0 4px 16px rgba(0,0,0,0.15);
    }

    .card-icon {
      font-size: 3rem;
      margin-bottom: 1rem;
    }

    .card h2 {
      color: #333;
      margin: 0 0 1rem 0;
    }

    .card p {
      color: #666;
      line-height: 1.6;
      margin-bottom: 1.5rem;
    }

    .card-link {
      display: inline-block;
      color: #1976d2;
      text-decoration: none;
      font-weight: bold;
      transition: color 0.3s;
    }

    .card-link:hover {
      color: #1565c0;
    }

    .features, .tech-stack {
      background: white;
      border: 1px solid #e0e0e0;
      border-radius: 8px;
      padding: 2rem;
      margin-bottom: 2rem;
    }

    .features h2, .tech-stack h2 {
      color: #333;
      margin-top: 0;
    }

    .features ul {
      list-style: none;
      padding: 0;
    }

    .features li {
      padding: 0.75rem 0;
      border-bottom: 1px solid #f0f0f0;
      color: #555;
    }

    .features li:last-child {
      border-bottom: none;
    }

    .features strong {
      color: #1976d2;
    }

    .tech-badges {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }

    .badge {
      display: inline-block;
      background: #e3f2fd;
      color: #1976d2;
      padding: 0.5rem 1rem;
      border-radius: 20px;
      font-size: 0.9rem;
      font-weight: 500;
    }

    @media (max-width: 768px) {
      .hero h1 {
        font-size: 1.8rem;
      }
      
      .cards {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class HomeComponent {}
