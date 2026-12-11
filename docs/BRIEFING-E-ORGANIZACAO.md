# Briefing e organização do projeto

Documentação do escopo original, decisões de arquitetura e como o repositório está organizado hoje (**Portfólio Professora Cristiane**).

---

## Contexto e objetivo

Criar uma aplicação web de **portfólio profissional para professora**, com visual **profissional, educativo, lúdico, acolhedor e interativo** — estilo “papelaria moderna” e didática.

O site apresenta:

- Apresentação e formação (**Home** + **Sobre**)
- **Projetos pedagógicos** com crianças (práticas, BNCC, galeria)
- **Videoaulas** para concursos e processos seletivos (YouTube + materiais de apoio)
- Contato rápido via **redes sociais no rodapé** (sem formulário dedicado na versão atual)

---

## Identidade visual (resumo)

Paleta, tipografia e tokens implementados em `apps/frontend/src/styles/_variables.scss`. Detalhes, prompts de logo e referências visuais em [LOGO-E-IDENTIDADE.md](./LOGO-E-IDENTIDADE.md).

---

## Evolução em relação ao briefing inicial

| Item do briefing original | Situação atual |
| ------------------------- | -------------- |
| Monorepo com **NestJS + PostgreSQL/Prisma** | **Conteúdo via Sanity CMS** (headless). Não há `apps/backend` nem `prisma/` neste repositório. |
| Formulário **Contato** (`/contato` + API) | Removido; contato por **e-mail / WhatsApp / redes** no footer. |
| Filtros por categoria nas listagens | **Tags nos cards**; sem chips de filtro em Projetos e Aulas. |
| Detalhe de projeto em **modal** | Rota dedicada **`/projetos/:slug`**. |
| Home = Sobre + tudo junto | **Home** (hero) + **`/sobre`** (formação, timeline, áreas). |
| Dados mockados → API própria | **Sanity** em produção + **fallbacks locais** se o CMS não estiver configurado. |

Isso reduz custo de deploy e permite **atualizar textos, imagens e projetos sem novo build** do Angular (apenas publicar no Sanity).

---

## Arquitetura do monorepo (atual)

Workspaces **npm** na raiz (`package.json`):

```text
portifolocris/
├── apps/
│   ├── frontend/                 # Site público — Angular 19 (standalone, signals, @if/@for)
│   └── studio/                   # Sanity Studio — edição de conteúdo (React)
├── packages/
│   └── shared/                   # Tipos TypeScript compartilhados (TeacherProfile, Project, Class…)
├── scripts/
│   └── sanity/seed-sanity.ts     # Popula Sanity com dados dos fallbacks + imagens
├── docs/                         # Briefing, identidade, referências
├── vercel.json                   # Build e SPA rewrites
├── .env.example                  # Variáveis para seed / Studio
├── .nvmrc                        # Node 20+
└── package.json                  # Scripts: dev:frontend, dev:studio, build, test, seed:sanity
```

### Frontend Angular (`apps/frontend`)

Organização por responsabilidade:

```text
src/app/
├── core/
│   ├── i18n/                     # models/, services/, pipes/
│   ├── layout/                   # main-layout, header, footer
│   └── data-access/sanity/       # client/, image/, models/, queries/, mapper/, service/, fallback/
├── features/
│   ├── home/
│   ├── sobre/
│   ├── projetos/                 # lista + detail/
│   └── aulas/
├── shared/
│   ├── ui/                       # brand-logo, page-intro
│   └── labels/                   # categoria de projeto e disciplina
├── testing/mocks/                # mocks reutilizáveis nos testes
├── app.routes.ts                 # lazy loading por rota
└── app.config.ts
```

Alias TypeScript: `@app/*` → `src/app/*`.

### Sanity Studio (`apps/studio`)

```text
schemas/          # pedagogicalProject, recordedClass
structure/        # desk-structure (menu do Studio)
sanity.config.ts
sanity.cli.ts
```

Schemas principais:

- `pedagogicalProject` — Projetos com Crianças (galeria, BNCC)
- `recordedClass` — VideosAulas (PDF/Word, URL externa de material)

Home e Sobre não usam Sanity; textos em `assets/copy` e fallbacks locais.

Project ID de produção: `v0j1qeg6`, dataset: `production` (espelhado em `environment.ts` do frontend).

### Pacote compartilhado (`packages/shared`)

`src/models/` — tipos por domínio (`pedagogical-project`, `recorded-class`, `teacher-profile`), reexportados em `src/index.ts`.

---

## Layout global (implementado)

1. **Header fixo** (`sticky`, blur): `<app-brand-logo>`, navegação (Sobre, Projetos, Videoaulas), menu hambúrguer no mobile.
2. **Main** com `router-outlet`, scroll interno e **scroll suave para fragmentos** (`#formacao` em Sobre).
3. **Footer** com redes, e-mail e copyright.
4. **Responsivo** mobile-first; tokens de espaçamento e tipografia em `_variables.scss`.

---

## Páginas e rotas

| Rota | Componente | Função |
| ---- | ---------- | ------ |
| `/` | `HomeComponent` | Hero, foto, filosofia, CTAs |
| `/sobre` | `SobreComponent` | Áreas, timeline, filosofia expandida |
| `/projetos` | `ProjetosComponent` | Grid de projetos |
| `/projetos/:slug` | `ProjectDetailComponent` | Relato completo, galeria, resultados |
| `/aulas` | `AulasComponent` | Cards com YouTube e download de material |

---

## Fluxo de dados (Sanity)

```mermaid
flowchart LR
  Studio[Sanity Studio] -->|Publish| API[Sanity Content API]
  API -->|GROQ read-only| Angular[Angular ContentService]
  Angular -->|map| UI[Páginas]
  Angular -->|se offline / erro| Fallback[JSON fallbacks locais]
```

- Leitura: `@sanity/client` + CDN (`useCdn: true` em produção).
- Escrita: apenas Studio, seed script ou tokens Editor (nunca no browser).

---

## Testes

- **Karma + Jasmine**, cobertura 100% no escopo configurado (`apps/frontend/karma.conf.js`).
- CI local: `npm run test` (raiz) ou `npm run test:ci` no frontend.

---

## Deploy

- **Site:** Vercel — `vercel.json` na raiz (`npm run build`, saída `apps/frontend/dist/frontend/browser`, rewrites SPA).
- **Studio:** pode ser hospedado em [sanity.io/manage](https://www.sanity.io/manage) (`sanity deploy`) ou rodado localmente com `npm run dev:studio`.

---

## Briefing original (referência completa)

O texto abaixo é o pedido inicial usado para conceber o projeto (partes adaptadas conforme a tabela de evolução acima).

### Contexto e objetivo (texto do briefing)

Atuar como arquiteto de software e UI/UX para portfólio de professora: visual profissional, educativo, lúdico, acolhedor e interativo; monorepo preparado para escalar.

### Design system (pedido)

- Neutros: Fresh Paper `#FFFCFD`, Blush/creme `#FDF0EC` / `#F5EFE6`
- Destaques: Teachers Pen `#F8817B`, Marigold `#EAB96B`, Tangerine `#FFA934`
- Apoio: Sky `#97CCCE`, Teal `#4E88C3`, Avocado `#98C54E`, Eraser Pink `#F4B8B8`
- Tipografia display + corpo legível; bordas arredondadas; slot de logo no header

### Funcionalidades pedidas

Home com hero; Sobre e metodologia; timeline; projetos com filtro e detalhe; aulas com player e PDF; contato com formulário reativo.

### Entregáveis iniciais

Árvore do monorepo, tokens SCSS, layout Angular, páginas com mocks, schema Prisma e instruções de run — **substituídos/evoluídos** para Angular + Sanity + Vercel conforme descrito neste documento.
