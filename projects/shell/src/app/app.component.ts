import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <div class="shell-container">
      <header class="header">
        <nav class="nav">
          <h1>MFE Example - Shell</h1>
          <ul class="nav-links">
            <li><a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Home</a></li>
            <li><a routerLink="/products" routerLinkActive="active">Products</a></li>
            <li><a routerLink="/orders" routerLinkActive="active">Orders</a></li>
          </ul>
        </nav>
      </header>
      
      <main class="main-content">
        <router-outlet></router-outlet>
      </main>
      
      <footer class="footer">
        <p>&copy; 2024 Angular MFE Example - Powered by Module Federation</p>
      </footer>
    </div>
  `,
  styles: [`
    .shell-container {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }

    .header {
      background: #1976d2;
      color: white;
      padding: 1rem 2rem;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .nav h1 {
      margin: 0 0 1rem 0;
      font-size: 1.5rem;
    }

    .nav-links {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      gap: 2rem;
    }

    .nav-links a {
      color: white;
      text-decoration: none;
      padding: 0.5rem 1rem;
      border-radius: 4px;
      transition: background 0.3s;
    }

    .nav-links a:hover {
      background: rgba(255,255,255,0.1);
    }

    .nav-links a.active {
      background: rgba(255,255,255,0.2);
      font-weight: bold;
    }

    .main-content {
      flex: 1;
      padding: 2rem;
      max-width: 1200px;
      width: 100%;
      margin: 0 auto;
    }

    .footer {
      background: #f5f5f5;
      padding: 1rem;
      text-align: center;
      color: #666;
      border-top: 1px solid #ddd;
    }

    .footer p {
      margin: 0;
    }
  `]
})
export class AppComponent {
  title = 'shell';
}
