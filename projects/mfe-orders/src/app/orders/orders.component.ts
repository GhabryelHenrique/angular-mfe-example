import { Component, OnInit } from '@angular/core';

interface Order {
  id: string;
  date: Date;
  customer: string;
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  items: number;
}

@Component({
  selector: 'app-orders',
  template: `
    <div class="orders-container">
      <div class="header">
        <h1>🛒 Gerenciamento de Pedidos</h1>
        <p class="subtitle">MFE Orders - Carregado dinamicamente via Module Federation</p>
      </div>

      <div class="stats">
        <div class="stat-card">
          <div class="stat-number">{{ getTotalOrders() }}</div>
          <div class="stat-label">Total de Pedidos</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">{{ getPendingOrders() }}</div>
          <div class="stat-label">Pendentes</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">R$ {{ getTotalRevenue().toFixed(2) }}</div>
          <div class="stat-label">Receita Total</div>
        </div>
      </div>

      <div class="filters">
        <button 
          *ngFor="let status of statuses" 
          (click)="filterByStatus(status.value)"
          [class.active]="selectedStatus === status.value"
          class="filter-btn">
          {{ status.label }}
        </button>
      </div>

      <div class="orders-list">
        <div *ngFor="let order of filteredOrders" class="order-card">
          <div class="order-header">
            <div>
              <h3>Pedido #{{ order.id }}</h3>
              <p class="order-date">{{ formatDate(order.date) }}</p>
            </div>
            <span class="status-badge" [ngClass]="'status-' + order.status">
              {{ getStatusLabel(order.status) }}
            </span>
          </div>
          
          <div class="order-info">
            <div class="info-row">
              <span class="label">Cliente:</span>
              <span class="value">{{ order.customer }}</span>
            </div>
            <div class="info-row">
              <span class="label">Itens:</span>
              <span class="value">{{ order.items }} produto(s)</span>
            </div>
            <div class="info-row">
              <span class="label">Total:</span>
              <span class="value price">R$ {{ order.total.toFixed(2) }}</span>
            </div>
          </div>

          <div class="order-actions">
            <button class="action-btn primary">Ver Detalhes</button>
            <button class="action-btn secondary">Rastrear</button>
          </div>
        </div>
      </div>

      <div *ngIf="filteredOrders.length === 0" class="empty-state">
        <p>Nenhum pedido encontrado com este status.</p>
      </div>
    </div>
  `,
  styles: [`
    .orders-container {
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
      background: #fff3e0;
      padding: 0.5rem 1rem;
      border-radius: 20px;
      display: inline-block;
    }

    .stats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1.5rem;
      margin-bottom: 2rem;
    }

    .stat-card {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 1.5rem;
      border-radius: 8px;
      text-align: center;
    }

    .stat-number {
      font-size: 2rem;
      font-weight: bold;
      margin-bottom: 0.5rem;
    }

    .stat-label {
      font-size: 0.9rem;
      opacity: 0.9;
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
      border: 2px solid #ff9800;
      background: white;
      color: #ff9800;
      border-radius: 20px;
      cursor: pointer;
      transition: all 0.3s;
      font-weight: 500;
    }

    .filter-btn:hover {
      background: #fff3e0;
    }

    .filter-btn.active {
      background: #ff9800;
      color: white;
    }

    .orders-list {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .order-card {
      background: white;
      border: 1px solid #e0e0e0;
      border-radius: 8px;
      padding: 1.5rem;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      transition: transform 0.3s, box-shadow 0.3s;
    }

    .order-card:hover {
      transform: translateX(4px);
      box-shadow: 0 4px 16px rgba(0,0,0,0.15);
    }

    .order-header {
      display: flex;
      justify-content: space-between;
      align-items: start;
      margin-bottom: 1rem;
      padding-bottom: 1rem;
      border-bottom: 1px solid #f0f0f0;
    }

    .order-header h3 {
      margin: 0;
      color: #333;
      font-size: 1.1rem;
    }

    .order-date {
      color: #999;
      font-size: 0.85rem;
      margin: 0.25rem 0 0 0;
    }

    .status-badge {
      padding: 0.25rem 0.75rem;
      border-radius: 12px;
      font-size: 0.75rem;
      font-weight: 600;
    }

    .status-pending { background: #fff3e0; color: #f57c00; }
    .status-processing { background: #e3f2fd; color: #1976d2; }
    .status-shipped { background: #f3e5f5; color: #7b1fa2; }
    .status-delivered { background: #c8e6c9; color: #2e7d32; }
    .status-cancelled { background: #ffcdd2; color: #c62828; }

    .order-info {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      margin-bottom: 1.5rem;
    }

    .info-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .info-row .label {
      color: #666;
      font-weight: 500;
    }

    .info-row .value {
      color: #333;
    }

    .info-row .price {
      color: #2e7d32;
      font-weight: bold;
      font-size: 1.1rem;
    }

    .order-actions {
      display: flex;
      gap: 1rem;
    }

    .action-btn {
      flex: 1;
      padding: 0.75rem;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-weight: 500;
      transition: all 0.3s;
    }

    .action-btn.primary {
      background: #ff9800;
      color: white;
    }

    .action-btn.primary:hover {
      background: #f57c00;
    }

    .action-btn.secondary {
      background: #f5f5f5;
      color: #666;
    }

    .action-btn.secondary:hover {
      background: #e0e0e0;
    }

    .empty-state {
      text-align: center;
      padding: 3rem;
      color: #999;
    }

    @media (max-width: 768px) {
      .stats {
        grid-template-columns: 1fr;
      }

      .order-actions {
        flex-direction: column;
      }
    }
  `]
})
export class OrdersComponent implements OnInit {
  orders: Order[] = [
    { id: '1001', date: new Date('2024-11-01'), customer: 'João Silva', total: 1599.90, status: 'delivered', items: 3 },
    { id: '1002', date: new Date('2024-11-02'), customer: 'Maria Santos', total: 899.00, status: 'shipped', items: 2 },
    { id: '1003', date: new Date('2024-11-03'), customer: 'Pedro Oliveira', total: 2499.99, status: 'processing', items: 5 },
    { id: '1004', date: new Date('2024-11-03'), customer: 'Ana Costa', total: 349.99, status: 'pending', items: 1 },
    { id: '1005', date: new Date('2024-11-04'), customer: 'Carlos Souza', total: 1299.00, status: 'delivered', items: 2 },
    { id: '1006', date: new Date('2024-10-28'), customer: 'Juliana Lima', total: 549.90, status: 'cancelled', items: 2 },
    { id: '1007', date: new Date('2024-11-04'), customer: 'Ricardo Alves', total: 3849.99, status: 'processing', items: 4 },
  ];

  filteredOrders: Order[] = [];
  selectedStatus: string = 'all';
  
  statuses = [
    { value: 'all', label: 'Todos' },
    { value: 'pending', label: 'Pendentes' },
    { value: 'processing', label: 'Processando' },
    { value: 'shipped', label: 'Enviados' },
    { value: 'delivered', label: 'Entregues' },
    { value: 'cancelled', label: 'Cancelados' }
  ];

  ngOnInit(): void {
    this.filteredOrders = this.orders;
  }

  filterByStatus(status: string): void {
    this.selectedStatus = status;
    if (status === 'all') {
      this.filteredOrders = this.orders;
    } else {
      this.filteredOrders = this.orders.filter(o => o.status === status);
    }
  }

  getTotalOrders(): number {
    return this.orders.length;
  }

  getPendingOrders(): number {
    return this.orders.filter(o => o.status === 'pending' || o.status === 'processing').length;
  }

  getTotalRevenue(): number {
    return this.orders
      .filter(o => o.status !== 'cancelled')
      .reduce((sum, order) => sum + order.total, 0);
  }

  formatDate(date: Date): string {
    return new Intl.DateTimeFormat('pt-BR', { 
      day: '2-digit', 
      month: 'long', 
      year: 'numeric' 
    }).format(date);
  }

  getStatusLabel(status: string): string {
    const labels: { [key: string]: string } = {
      pending: 'Pendente',
      processing: 'Processando',
      shipped: 'Enviado',
      delivered: 'Entregue',
      cancelled: 'Cancelado'
    };
    return labels[status] || status;
  }
}
