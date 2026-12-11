# Frontend — Portfólio Professora Cristiane

Aplicação **Angular 19** (standalone components, signals, control flow `@if` / `@for`).

Documentação completa do monorepo, Sanity, env e deploy: **[README na raiz](../../README.md)**.

## Comandos

Na raiz do monorepo:

```bash
npm run dev:frontend   # ng serve → http://localhost:4200
npm run build          # produção
npm run test           # testes + cobertura
```

Ou dentro desta pasta:

```bash
npm start
npm run test:ci
```

## Pastas principais

- `src/app/core/` — layout e Sanity (`ContentService`)
- `src/app/features/` — páginas (home, sobre, projetos, aulas)
- `src/app/shared/` — UI reutilizável e utils
- `src/styles/` — `_variables.scss` (design tokens), `_mixins.scss`
- `public/images/` — logo e assets estáticos
