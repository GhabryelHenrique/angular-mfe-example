# Contribuindo para Angular MFE Example

Obrigado por considerar contribuir com este projeto! 🎉

## Como Contribuir

### Reportando Bugs

Se você encontrou um bug, por favor:

1. Verifique se o bug já não foi reportado nas [Issues](https://github.com/GhabryelHenrique/angular-mfe-example/issues)
2. Crie uma nova issue com:
   - Descrição clara do problema
   - Passos para reproduzir
   - Comportamento esperado vs atual
   - Screenshots (se aplicável)
   - Versão do Node, Angular e navegador

### Sugerindo Melhorias

Para sugerir novas funcionalidades:

1. Abra uma issue descrevendo:
   - O problema que a funcionalidade resolve
   - Como você imagina a solução
   - Exemplos de uso

### Pull Requests

1. **Fork o repositório**

2. **Clone seu fork**
   ```bash
   git clone https://github.com/GhabryelHenrique/angular-mfe-example.git
   cd angular-mfe-example
   ```

3. **Crie uma branch**
   ```bash
   git checkout -b feature/minha-feature
   # ou
   git checkout -b fix/meu-bug-fix
   ```

4. **Instale as dependências**
   ```bash
   npm install
   ```

5. **Faça suas alterações**
   - Siga o style guide do projeto
   - Adicione testes se aplicável
   - Mantenha commits atômicos e com mensagens claras

6. **Teste suas alterações**
   ```bash
   npm run test:all
   npm run build:all
   ```

7. **Commit suas mudanças**
   ```bash
   git commit -m "feat: adiciona nova funcionalidade X"
   ```

   Convenção de commits:
   - `feat:` Nova funcionalidade
   - `fix:` Correção de bug
   - `docs:` Mudanças na documentação
   - `style:` Formatação, ponto e vírgula, etc
   - `refactor:` Refatoração de código
   - `test:` Adição ou correção de testes
   - `chore:` Tarefas de build, configuração, etc

8. **Push para seu fork**
   ```bash
   git push origin feature/minha-feature
   ```

9. **Abra um Pull Request**
   - Descreva suas mudanças claramente
   - Referencie issues relacionadas
   - Adicione screenshots se relevante

## Diretrizes de Código

### TypeScript

- Use tipagem forte
- Evite `any` quando possível
- Documente funções complexas com JSDoc

### Angular

- Siga o [Angular Style Guide](https://angular.io/guide/styleguide)
- Use Observables para operações assíncronas
- Implemente OnDestroy quando necessário
- Use trackBy em *ngFor para listas dinâmicas

### CSS/SCSS

- Use BEM ou metodologia similar
- Mantenha estilos componentizados
- Evite estilos globais

### Testes

- Escreva testes unitários para componentes
- Mantenha cobertura de testes acima de 80%
- Use mocks para dependências externas

## Estrutura de Pastas

```
projects/
├── shell/              # Aplicação host
│   ├── src/
│   └── webpack.config.js
├── mfe-products/       # MFE de produtos
│   ├── src/
│   └── webpack.config.js
└── mfe-orders/         # MFE de pedidos
    ├── src/
    └── webpack.config.js
```

## Desenvolvendo Localmente

```bash
# Iniciar todos os MFEs
npm run start:all

# Ou iniciar individualmente
npm run start:shell       # http://localhost:4200
npm run start:mfe-products # http://localhost:4201
npm run start:mfe-orders   # http://localhost:4202
```

## Dúvidas?

Se tiver dúvidas, sinta-se à vontade para:

- Abrir uma issue com a tag `question`
- Entrar em contato via [seu-email@exemplo.com]

## Código de Conduta

Este projeto segue o [Contributor Covenant Code of Conduct](https://www.contributor-covenant.org/version/2/0/code_of_conduct/).

---

Obrigado por contribuir! 🚀
