# Arquitetura do Projeto

## Visão Geral

Este projeto demonstra uma arquitetura de Micro Frontends (MFE) usando Angular e Module Federation do Webpack 5.

## Diagrama de Arquitetura

```
┌─────────────────────────────────────────────────────────────┐
│                         SHELL (Host)                         │
│                     http://localhost:4200                    │
│                                                              │
│  ┌────────────────────────────────────────────────────┐     │
│  │              App Component (Navigation)             │     │
│  └────────────────────────────────────────────────────┘     │
│                            │                                 │
│              ┌─────────────┴─────────────┐                  │
│              ▼                           ▼                   │
│  ┌──────────────────────┐    ┌──────────────────────┐      │
│  │   Products Route     │    │    Orders Route      │      │
│  │  (Lazy Loaded MFE)   │    │  (Lazy Loaded MFE)   │      │
│  └──────────────────────┘    └──────────────────────┘      │
└─────────────────────────────────────────────────────────────┘
                 │                           │
    ┌────────────┘                           └────────────┐
    ▼                                                     ▼
┌─────────────────────────┐              ┌─────────────────────────┐
│   MFE Products (Remote) │              │   MFE Orders (Remote)   │
│  http://localhost:4201  │              │  http://localhost:4202  │
│                         │              │                         │
│  ┌──────────────────┐   │              │  ┌──────────────────┐   │
│  │ Products Module  │   │              │  │  Orders Module   │   │
│  │  - List View     │   │              │  │  - List View     │   │
│  │  - Detail View   │   │              │  │  - Status Filter │   │
│  │  - Categories    │   │              │  │  - Statistics    │   │
│  └──────────────────┘   │              │  └──────────────────┘   │
└─────────────────────────┘              └─────────────────────────┘
```

## Componentes Principais

### 1. Shell (Host Application)

**Responsabilidades:**
- Ponto de entrada da aplicação
- Gerenciamento de rotas globais
- Layout e navegação principal
- Carregamento dinâmico de MFEs
- Tratamento de erros (fallback)

**Arquivos Principais:**
- `app-routing.module.ts` - Configuração de rotas com loadRemoteModule
- `app.component.ts` - Layout principal com navegação
- `webpack.config.js` - Configuração de remotes

### 2. MFE Products

**Responsabilidades:**
- Gerenciamento de produtos
- Listagem com filtros
- Detalhes de produtos
- Categorização

**Arquivos Principais:**
- `products.module.ts` - Módulo exposto via Module Federation
- `products.component.ts` - Lista de produtos
- `webpack.config.js` - Configuração de exposição

### 3. MFE Orders

**Responsabilidades:**
- Gerenciamento de pedidos
- Listagem com filtros por status
- Estatísticas de pedidos
- Histórico de compras

**Arquivos Principais:**
- `orders.module.ts` - Módulo exposto via Module Federation
- `orders.component.ts` - Lista de pedidos
- `webpack.config.js` - Configuração de exposição

## Fluxo de Dados

### Carregamento de MFE

```
1. Usuário acessa /products
   ↓
2. Shell detecta rota e inicia carregamento
   ↓
3. loadRemoteModule() busca remoteEntry.js de Products
   ↓
4. Webpack carrega o módulo remotamente
   ↓
5. ProductsModule é renderizado no router-outlet
   ↓
6. Componente Products exibido ao usuário
```

### Comunicação entre MFEs

#### Opção 1: Shared Service (Singleton)

```typescript
// Injetado em qualquer MFE
constructor(private sharedState: SharedStateService) {}

// Atualizar estado
this.sharedState.setUser(user);

// Observar mudanças
this.sharedState.user$.subscribe(user => {
  console.log('User updated:', user);
});
```

#### Opção 2: Custom Events

```typescript
// MFE Products - Emitir evento
window.dispatchEvent(new CustomEvent('product-added', {
  detail: { productId: 123 }
}));

// MFE Orders - Ouvir evento
window.addEventListener('product-added', (event: any) => {
  console.log('Product added:', event.detail);
});
```

## Module Federation - Configuração

### Shared Dependencies

```javascript
shared: {
  ...shareAll({ 
    singleton: true,      // Uma única instância compartilhada
    strictVersion: true,  // Valida versões compatíveis
    requiredVersion: 'auto' // Usa versão do package.json
  }),
}
```

**Vantagens:**
- Reduz tamanho do bundle
- Garante consistência de versões
- Singleton patterns funcionam corretamente

### Estratégia de Loading

```javascript
// Eager Loading (carrega com o host)
exposes: {
  './ProductsModule': './path/to/module.ts'
}

// Lazy Loading (carrega sob demanda)
loadChildren: () =>
  loadRemoteModule({
    remoteEntry: 'http://localhost:4201/remoteEntry.js',
    exposedModule: './ProductsModule'
  })
```

## Padrões de Design

### 1. Container/Presentational Pattern

```
Shell (Container)
  ├── Lógica de roteamento
  ├── Estado global
  └── Carregamento de MFEs

MFEs (Presentational)
  ├── UI Components
  ├── Estado local
  └── Business Logic específica
```

### 2. Error Boundary Pattern

```typescript
loadChildren: () =>
  loadRemoteModule(...)
    .then(m => m.ProductsModule)
    .catch(err => {
      console.error('Error loading MFE:', err);
      return import('./fallback.module').then(m => m.FallbackModule);
    })
```

### 3. Facade Pattern

```typescript
// SharedStateService age como facade
// Abstrai complexidade de comunicação entre MFEs
export class SharedStateService {
  // API simplificada para MFEs
  setUser(user: User): void { ... }
  getUser(): User | null { ... }
}
```

## Estratégia de Deploy

### Desenvolvimento

```
Shell:    localhost:4200
Products: localhost:4201
Orders:   localhost:4202
```

### Produção

```
Shell:    https://app.exemplo.com
Products: https://products.exemplo.com (ou CDN)
Orders:   https://orders.exemplo.com (ou CDN)
```

**Vantagens:**
- Deploy independente de cada MFE
- Versionamento independente
- Rollback granular
- Cache eficiente

## Performance

### Bundle Optimization

1. **Code Splitting**
   - MFEs carregados apenas quando necessários
   - Reduz bundle inicial

2. **Shared Dependencies**
   - Angular, RxJS compartilhados
   - Evita duplicação

3. **Lazy Loading**
   - Módulos carregados sob demanda
   - Melhora TTI (Time to Interactive)

### Caching Strategy

```
remoteEntry.js → Short TTI (5 min)
vendor.js      → Long TTI (1 year)
main.js        → Medium TTI (1 day)
```

## Segurança

### CORS

```javascript
// Configurar CORS para permitir carregamento de MFEs
Access-Control-Allow-Origin: https://app.exemplo.com
```

### CSP (Content Security Policy)

```html
<meta http-equiv="Content-Security-Policy" 
      content="script-src 'self' https://products.exemplo.com https://orders.exemplo.com">
```

## Monitoramento

### Métricas Importantes

1. **Load Time de MFEs**
   - Tempo para carregar remoteEntry.js
   - Tempo de renderização

2. **Error Rate**
   - Falhas no carregamento de MFEs
   - Uso de fallback

3. **Bundle Size**
   - Tamanho de cada MFE
   - Shared chunks

### Ferramentas

- Webpack Bundle Analyzer
- Lighthouse
- Chrome DevTools Performance

## Escalabilidade

### Adicionando Novo MFE

1. Criar nova aplicação Angular
2. Configurar Module Federation
3. Expor módulos necessários
4. Adicionar remote no Shell
5. Configurar rotas
6. Deploy independente

### Time Autônomo

```
Team Products
  ├── Repository: mfe-products
  ├── Pipeline: CI/CD independente
  └── Deploy: Sem dependência de outros times

Team Orders
  ├── Repository: mfe-orders
  ├── Pipeline: CI/CD independente
  └── Deploy: Sem dependência de outros times
```

## Limitações e Trade-offs

### Vantagens
✅ Deploy independente
✅ Escalabilidade de times
✅ Tecnologias diferentes (possível)
✅ Compartilhamento de código

### Desvantagens
❌ Complexidade aumentada
❌ Debugging mais difícil
❌ Overhead de rede inicial
❌ Gerenciamento de versões

## Próximos Passos

1. **Implementar autenticação centralizada**
2. **Adicionar testes E2E**
3. **Configurar monitoramento**
4. **Implementar cache strategy**
5. **Adicionar mais MFEs**

## Recursos

- [Module Federation Docs](https://webpack.js.org/concepts/module-federation/)
- [Angular Architects Plugin](https://github.com/angular-architects/module-federation-plugin)
- [Micro Frontends by Martin Fowler](https://martinfowler.com/articles/micro-frontends.html)
