# Angular Micro Frontends com Module Federation

Este repositório contém um exemplo completo de implementação de arquitetura Micro Frontends (MFE) em Angular usando Module Federation do Webpack 5.

## 📋 Sobre o Projeto

Este projeto demonstra como dividir uma aplicação Angular em múltiplos micro frontends independentes que podem ser desenvolvidos, testados e implantados separadamente.

### Estrutura do Projeto

```
angular-mfe-example/
├── projects/
│   ├── shell/              # Aplicação Host (Container)
│   ├── mfe-products/       # Micro Frontend - Produtos
│   └── mfe-orders/         # Micro Frontend - Pedidos
├── package.json
└── angular.json
```

## 🚀 Tecnologias

- **Angular 17+**
- **Webpack 5** com Module Federation
- **@angular-architects/module-federation**
- **TypeScript**
- **RxJS**

## 📦 Pré-requisitos

- Node.js 18+ 
- npm ou yarn
- Angular CLI

```bash
npm install -g @angular/cli
```

## 🔧 Instalação

1. Clone o repositório:

```bash
git clone https://github.com/GhabryelHenrique/angular-mfe-example.git
cd angular-mfe-example
```

2. Instale as dependências:

```bash
npm install
```

## 🏃 Executando o Projeto

Para rodar todos os micro frontends simultaneamente:

```bash
# Terminal 1 - Shell (Host)
npm run start:shell

# Terminal 2 - MFE Products
npm run start:mfe-products

# Terminal 3 - MFE Orders
npm run start:mfe-orders
```

Ou use o script de inicialização conjunta:

```bash
npm run start:all
```

### URLs das Aplicações

- **Shell**: http://localhost:4200
- **MFE Products**: http://localhost:4201
- **MFE Orders**: http://localhost:4202

## 🏗️ Arquitetura

### Shell (Host Application)

A aplicação shell é o container principal que:
- Orquestra os micro frontends
- Gerencia roteamento global
- Fornece layout e navegação compartilhados
- Carrega MFEs dinamicamente

### MFE Products

Micro frontend responsável por:
- Listagem de produtos
- Detalhes de produtos
- Busca e filtros

### MFE Orders

Micro frontend responsável por:
- Listagem de pedidos
- Histórico de compras
- Status de entrega

## 📝 Estrutura de Configuração

### webpack.config.js (Shell)

```javascript
const { shareAll, withModuleFederationPlugin } = require('@angular-architects/module-federation/webpack');

module.exports = withModuleFederationPlugin({
  remotes: {
    "mfeProducts": "http://localhost:4201/remoteEntry.js",
    "mfeOrders": "http://localhost:4202/remoteEntry.js",
  },
  shared: {
    ...shareAll({ 
      singleton: true, 
      strictVersion: true, 
      requiredVersion: 'auto' 
    }),
  },
});
```

### webpack.config.js (MFE Products)

```javascript
const { shareAll, withModuleFederationPlugin } = require('@angular-architects/module-federation/webpack');

module.exports = withModuleFederationPlugin({
  name: 'mfeProducts',
  exposes: {
    './ProductsModule': './projects/mfe-products/src/app/products/products.module.ts',
  },
  shared: {
    ...shareAll({ 
      singleton: true, 
      strictVersion: true, 
      requiredVersion: 'auto' 
    }),
  },
});
```

## 🔀 Roteamento

### Rotas do Shell

```typescript
const routes: Routes = [
  {
    path: 'products',
    loadChildren: () =>
      loadRemoteModule({
        type: 'module',
        remoteEntry: 'http://localhost:4201/remoteEntry.js',
        exposedModule: './ProductsModule'
      })
      .then(m => m.ProductsModule)
  },
  {
    path: 'orders',
    loadChildren: () =>
      loadRemoteModule({
        type: 'module',
        remoteEntry: 'http://localhost:4202/remoteEntry.js',
        exposedModule: './OrdersModule'
      })
      .then(m => m.OrdersModule)
  }
];
```

## 🔄 Comunicação entre MFEs

### 1. Shared Service (Singleton)

```typescript
@Injectable({
  providedIn: 'root'
})
export class SharedStateService {
  private userSubject = new BehaviorSubject<User | null>(null);
  public user$ = this.userSubject.asObservable();

  setUser(user: User): void {
    this.userSubject.next(user);
  }
}
```

### 2. Custom Events

```typescript
// Emitir
window.dispatchEvent(new CustomEvent('cart-updated', { 
  detail: { itemCount: 5 } 
}));

// Ouvir
window.addEventListener('cart-updated', (event: any) => {
  console.log('Cart updated:', event.detail);
});
```

## 🧪 Testes

Execute os testes de cada aplicação:

```bash
# Shell
npm run test:shell

# MFE Products
npm run test:mfe-products

# MFE Orders
npm run test:mfe-orders

# Todos os testes
npm run test:all
```

## 🏗️ Build para Produção

### Build individual:

```bash
npm run build:shell
npm run build:mfe-products
npm run build:mfe-orders
```

### Build de todos os MFEs:

```bash
npm run build:all
```

Os builds estarão disponíveis em `dist/`.

## 🚀 Deploy

### Estratégia de Deploy

Cada micro frontend pode ser implantado independentemente:

1. **Shell**: Implantado em `https://app.exemplo.com`
2. **MFE Products**: Implantado em `https://products.exemplo.com`
3. **MFE Orders**: Implantado em `https://orders.exemplo.com`

### Configuração Dinâmica

Use `mfe.manifest.json` para configurar URLs dos remotos por ambiente:

```json
{
  "mfeProducts": "https://products.exemplo.com/remoteEntry.js",
  "mfeOrders": "https://orders.exemplo.com/remoteEntry.js"
}
```

### CI/CD

Exemplo de pipeline GitHub Actions:

```yaml
name: Deploy MFE Products

on:
  push:
    branches: [ main ]
    paths:
      - 'projects/mfe-products/**'

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Setup Node
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build:mfe-products
      - name: Deploy to CDN
        run: |
          # Deploy para S3, Azure Storage, etc.
```

## 📚 Conceitos Importantes

### Singleton Pattern

Bibliotecas compartilhadas (como @angular/core) devem ser singleton para evitar múltiplas instâncias:

```javascript
shared: {
  "@angular/core": { 
    singleton: true, 
    strictVersion: true 
  }
}
```

### Lazy Loading

MFEs são carregados sob demanda, melhorando o tempo de carregamento inicial.

### Version Mismatch

Configure `strictVersion: false` durante desenvolvimento para flexibilidade, mas use `true` em produção.

## 🛠️ Troubleshooting

### Erro: "Shared module is not available"

- Verifique se as versões das dependências são compatíveis
- Confira a configuração `shared` no webpack.config.js

### MFE não carrega

- Verifique se todos os servidores estão rodando
- Confirme as URLs no `remoteEntry.js`
- Verifique o console para erros CORS

### Performance

- Use lazy loading para todos os módulos
- Monitore o tamanho dos bundles compartilhados
- Implemente cache strategies

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para:

1. Fazer fork do projeto
2. Criar uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abrir um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 📧 Contato

Seu Nome - [@seu-twitter](https://twitter.com/seu-twitter)

Link do Projeto: [https://github.com/GhabryelHenrique/angular-mfe-example](https://github.com/GhabryelHenrique/angular-mfe-example)

## 🙏 Agradecimentos

- [Angular Architects](https://github.com/angular-architects/module-federation-plugin) pelo excelente plugin
- [Webpack Team](https://webpack.js.org/) pelo Module Federation
- Comunidade Angular Brasil

## 📖 Recursos Adicionais

- [Artigo no Dev.to](https://dev.to/GhabryelHenrique/micro-frontends-angular-module-federation)
- [Module Federation Docs](https://webpack.js.org/concepts/module-federation/)
- [Angular Architecture Guide](https://angular.io/guide/architecture)

---

⭐ Se este projeto foi útil, considere dar uma estrela!
