# Portfólio Professora Cristiane

Site de **portfólio pedagógico** da Professora Cristiane Soares: apresentação profissional, projetos com crianças, videoaulas para concursos e formação — com visual acolhedor, educativo e lúdico.

**Stack:** [Angular 19](https://angular.dev/) (site) + [Sanity CMS](https://www.sanity.io/) (conteúdo) + deploy na [Vercel](https://vercel.com/).

Documentação extra:

- [Briefing e organização do repo](./docs/BRIEFING-E-ORGANIZACAO.md)
- [Logo, paleta, fontes e prompts de IA](./docs/LOGO-E-IDENTIDADE.md)

---

## O que é e para que serve

- **Público-alvo:** escolas, famílias, recrutadores e bancas de concurso que queiram conhecer a prática pedagógica e as aulas da professora.
- **Conteúdo editável:** textos, fotos, projetos e videoaulas são geridos no **Sanity Studio**; após publicar, o site consome via API (sem precisar redeploy só por troca de texto — o build continua necessário para mudanças de código).
- **Resiliência:** se o Sanity não estiver acessível, o Angular usa **dados fallback** em `apps/frontend/src/app/core/data-access/sanity/fallback/`.

---

## Estrutura do monorepo

```text
portifolocris/
├── apps/
│   ├── frontend/          # Site Angular (rotas, UI, testes)
│   └── studio/            # Sanity Studio (schemas e edição)
├── packages/
│   └── shared/            # Tipos TypeScript compartilhados
├── scripts/
│   └── sanity/seed-sanity.ts  # Carga inicial no Sanity (opcional)
├── docs/                  # Briefing, identidade, referências visuais
├── vercel.json            # Build + SPA na Vercel
├── .env.example
└── package.json
```

---

## Pré-requisitos

- **Node.js 20+** (ver `.nvmrc`)
- **npm 10+**
- Conta no [Sanity](https://www.sanity.io/) (projeto já referenciado: `v0j1qeg6`, dataset `production`)

---

## Instalação

Na raiz do repositório:

```bash
npm install
```

Isso instala os workspaces `apps/frontend` e `apps/studio`.

---

## Variáveis de ambiente

### Raiz (`.env`) — seed e automação

Copie o exemplo:

```bash
cp .env.example .env
```

| Variável | Obrigatória | Descrição |
| ---------- | ------------- | ----------- |
| `SANITY_STUDIO_PROJECT_ID` | Sim (seed) | ID do projeto Sanity (`v0j1qeg6`) |
| `SANITY_STUDIO_DATASET` | Não | Padrão `production` |
| `SANITY_WRITE_TOKEN` | Sim (seed) | Token **Editor** em [sanity.io/manage](https://www.sanity.io/manage) → API → Tokens |

Nunca commite `.env` com token.

### Studio (`apps/studio/.env`) — editar conteúdo localmente

```bash
cp apps/studio/.env.example apps/studio/.env
```

Preencha `SANITY_STUDIO_PROJECT_ID` e `SANITY_STUDIO_DATASET` (mesmos valores do site).

### Frontend — leitura pública

O site usa apenas leitura via CDN. Config em:

`apps/frontend/src/environments/environment.ts` (e `environment.development.ts` se existir):

- `projectId`, `dataset`, `apiVersion`, `useCdn`

Não é necessário token no browser para **consultar** conteúdo publicado.

---

## Desenvolvimento local

### Site (Angular)

```bash
npm run dev:frontend
```

Abra [http://localhost:4200](http://localhost:4200).

### Sanity Studio (painel editorial)

```bash
npm run dev:studio
```

Abra a URL indicada no terminal (geralmente [http://localhost:3333](http://localhost:3333)).

Faça login com a conta Sanity do projeto.

---

## Publicar conteúdo no Sanity

1. Rode o Studio (`npm run dev:studio`) ou use o projeto hospedado no Sanity (se `sanity deploy` foi configurado).
2. Edite documentos:
   - **Projetos com Crianças** (`pedagogicalProject`) — slug usado na URL `/projetos/:slug`
   - **VideosAulas** (`recordedClass`) — YouTube ID, PDF anexo ou URL de material
3. Clique em **Publish** em cada documento.
4. Atualize o site no navegador; o `ContentService` busca dados novos via GROQ (CDN).

### Carga inicial (seed)

Com `.env` configurado e token válido:

```bash
npm run seed:sanity
```

O script envia projetos e aulas baseados nos fallbacks e sobe imagens quando possível.

---

## Scripts npm (raiz)

| Script | Descrição |
| ------ | --------- |
| `npm run dev:frontend` | `ng serve` |
| `npm run dev:studio` | Sanity Studio em dev |
| `npm run build` | Build de produção do Angular |
| `npm run test` | Testes unitários + cobertura (frontend) |
| `npm run seed:sanity` | Popula o dataset Sanity |

---

## Testes

```bash
npm run test
```

- Runner: Karma + Jasmine (ChromeHeadless no CI).
- Cobertura mínima 100% no escopo configurado; relatório em `apps/frontend/coverage/`.

---

## Deploy

### Site na Vercel

O `vercel.json` na raiz define:

- `installCommand`: `npm install`
- `buildCommand`: `npm run build`
- `outputDirectory`: `apps/frontend/dist/frontend/browser`
- **Rewrites** para SPA (Angular Router)

Conecte o repositório GitHub à Vercel; não é preciso variável de ambiente para leitura pública do Sanity se o `projectId` já está no `environment.ts` de produção.

### Sanity Studio

No diretório `apps/studio`, após login CLI:

```bash
npx sanity login
npx sanity deploy
```

Isso gera uma URL `*.sanity.studio` para edição pela equipe.

---

## Idiomas (PT / EN)

Textos fixos da interface ficam em JSON:

- `apps/frontend/src/assets/copy/pt.json`
- `apps/frontend/src/assets/copy/en.json`

O header tem botões **PT** e **EN**. A escolha é salva em `localStorage` (`portifolio-locale`). No template use o pipe `copy`, por exemplo: `{{ 'nav.about' | copy }}`.

Conteúdo vindo do **Sanity** (projetos e aulas) permanece no idioma publicado no CMS; para bilíngue completo no conteúdo, será preciso campos ou documentos separados no Studio. Textos de home e sobre vêm dos JSON de cópia e dos fallbacks locais.

## Rotas do site

| Rota | Conteúdo |
| ---- | -------- |
| `/` | Home — hero e apresentação |
| `/sobre` | Formação, áreas, timeline |
| `/projetos` | Lista de projetos |
| `/projetos/:slug` | Detalhe do projeto |
| `/aulas` | Videoaulas e materiais |
| `/contato` | E-mail e LinkedIn (copiar) |

---

## Design system (resumo)

- **Tokens:** `apps/frontend/src/styles/_variables.scss`
- **Fontes:** Fredoka (títulos) + Plus Jakarta Sans (corpo)
- **Paleta base:** Adobe Color — pink `#F28DB2`, teal `#60BFBF`, green `#9AA644`, gold `#F2AE2E`, coral `#F25C5C`
- **Logo:** `public/images/logo-professora-cristiane.png`

Detalhes e prompts de logo: [docs/LOGO-E-IDENTIDADE.md](./docs/LOGO-E-IDENTIDADE.md).

---

## Licença e contato

Conteúdo e marca © Professora Cristiane Soares. Links de contato e redes no rodapé do site.
