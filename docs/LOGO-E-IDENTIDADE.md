# Logo, identidade visual e prompts de IA

Como o logo e a paleta foram definidos, o que está **de fato no código**, e os prompts/referências usados na criação.

---

## Logo em produção

| Item | Caminho |
|------|---------|
| Arquivo principal (header + hero) | `apps/frontend/public/images/logo-professora-cristiane.png` |
| Componente | `apps/frontend/src/app/shared/ui/brand-logo/` (`<app-brand-logo>`) |

Variantes e moodboard gerados na fase de conceito estão em [`docs/referencias/`](./referencias/) (Adobe Color + opções de logo com coruja / lettering colorido).

---

## Paleta oficial implementada (código)

O tema **“Meu tema de cores”** do Adobe Color foi adotado como base (ver `AdobeColor-Meu_tema_de_cores-*.jpg` em `docs/referencias/`). Os tokens vivem em `apps/frontend/src/styles/_variables.scss`.

### Cores base (Adobe Color → CSS)

| Nome no código | Hex | Uso |
|----------------|-----|-----|
| `--palette-pink` | `#F28DB2` | Eraser / bubblegum, blush |
| `--palette-teal` | `#60BFBF` | Sky, bordas, cards |
| `--palette-green` | `#9AA644` | Avocado / sage, destaques |
| `--palette-gold` | `#F2AE2E` | Marigold, lápis, badges |
| `--palette-coral` | `#F25C5C` | CTA principal, ênfase |

### Neutros e semânticos

| Token | Valor / derivação |
|-------|-------------------|
| `--color-fresh-paper` | `#FFFCFD` |
| `--color-blush` | `color-mix` do pink com branco |
| `--color-cream` | `color-mix` do gold com branco |
| `--color-teachers-pen` | = coral |
| `--color-marigold` / `--color-pencil-yellow` / `--color-tangerine` | = gold (harmonização com o tema Adobe) |
| `--color-cafeteria-tray` | = teal |
| `--color-locker-door` | `#4AB3B3` (contraste em títulos) |
| `--color-avocado` / `--color-sage` | = green |
| `--color-eraser-pink` / `--color-bubblegum` | = pink |

### Cores por letra do logo (CSS)

Para eventuais versões tipográficas SVG: `--logo-letter-c` … `--logo-letter-e`, `--logo-professora` em `_variables.scss`.

### Relação com o briefing textual

O briefing citava também tons como `#F8817B`, `#97CCCE`, `#4E88C3`, `#F4B8B8`. Na implementação final, **prevaleceu o tema Adobe de 5 cores** acima, com misturas `color-mix` para blush e bordas — mantendo o espírito “papelaria pedagógica” das referências (Jupier, Tiny Grails, Abidoodle, paletas “Fresh Paper”, etc.).

---

## Tipografia (Google Fonts)

Carregada em `apps/frontend/src/index.html`:

| Papel | Família | Pesos |
|-------|---------|-------|
| **Display** (títulos, botões, nav) | **Fredoka** | 500, 600, 700 |
| **Corpo** | **Plus Jakarta Sans** | 400, 500, 600, 700 |

Variáveis: `--font-display`, `--font-body` em `_variables.scss`.

---

## Referências visuais (moodboard)

Inspirções usadas na conversa de design (capturas e paletas):

- Paleta **Fresh Paper / Eraser / No. 2 Pencil** (kaylamakes)
- Lettering colorido: Jupier, Tiny Grails, Empowered Parent Toolkit
- Logos lúdicos: murion, yolk, Rabiscart, Museum of Bad Art, bubblegum palette
- Brand boards: abidoodle, Teacher Gustavo Souza

Arquivos commitados em `docs/referencias/`:

- `AdobeColor-Meu_tema_de_cores-….jpg`
- `flat-vector-brand-logo-design-….png` (versões com “PROFESSORA” + lettering + coruja)

---

## Ferramentas de imagem gerativa (logos)

### Quando usar cada uma

| Ferramenta | Melhor para |
|------------|-------------|
| **Midjourney** (v6) | Texturas, mascotes, selos educativos, hand-drawn |
| **Leonardo.ai** | Ilustração 2D flat, controle de paleta |
| **Ideogram** (v2) | **Texto legível** no logo (“PROFESSORA”, “Cristiane”) |
| **Recraft** | **Vetor / SVG** nativo para header responsivo |
| **Kittle** | Selos, distintivos, papelaria |
| **Brandmark / Looka** | Rascunhos rápidos (mais genéricos) |

---

## Prompts usados / recomendados

### Prompt principal (logo educativo flat — inglês)

Texto base para Midjourney, Leonardo, Recraft ou Ideogram:

```text
A whimsical and professional flat vector educational logo for a teacher's portfolio, featuring a cute stylized open book blending into a flourishing tree with small colorful leaves, a subtle smiling sun, and playful artistic sparkles (pencil, stars, small rainbow arcs). Style: modern playful branding, clean lines, charming flat design, minimalist Scandinavian illustration style, friendly, educational, warm, handcrafted feel. Color palette: Coral pink (#F8817B), warm marigold yellow (#EAB96B), bright tangerine (#FFA934), soft sky cyan (#97CCCE), deep ocean teal (#4E88C3), and eraser blush (#F4B8B8) on a clean white background. Centered composition, isolated emblem, high contrast, SVG style icon, vector graphic, cute and professional, child-friendly yet authoritative. No complex gradients, no 3D rendering. --no photorealism, realistic, 3d, shadows, messy lines
```

### Variante com **nome + arco “PROFESSORA”** (Ideogram / Ideogram-friendly)

Ajuste o nome conforme necessário:

```text
Round emblem badge with the text "PROFESSORA" in a small arched friendly sans-serif above the large playful lowercase name "cristiane", each letter a different color from palette coral #F25C5C, marigold #F2AE2E, teal #60BFBF, pink #F28DB2, olive #9AA644. Optional tiny cute owl mascot sitting on the letters. Flat vector, modern stationery, warm cream background #FFFCFD, no gradients, no 3D, SVG-ready, educational portfolio for elementary teacher.
```

### Variante alinhada à **paleta Adobe final** (a que o site usa)

```text
Flat vector brand logo for Brazilian teacher portfolio "Professora Cristiane Soares", playful rounded lettering, word "PROFESSORA" in muted teal arc, letters of Cristiane in colors #F25C5C #F2AE2E #60BFBF #F28DB2 #9AA644, small illustrated owl icon, clean warm cream background, child-friendly professional, SVG style, no photorealism, no shadows
```

### Dicas

- Pedir export **PNG transparente** ou **SVG** para o header (`height` ~2rem no CSS).
- Incluir a imagem do **Adobe Color** como reference image quando a ferramenta permitir.
- Para o site, preferir **uma linha horizontal** (logo wide) — como em `logo-professora-cristiane.png`.

---

## Onde alterar identidade no código

| Mudança | Arquivo |
|---------|---------|
| Cores globais | `apps/frontend/src/styles/_variables.scss` |
| Botões, seções, tipografia base | `apps/frontend/src/styles.scss` |
| Logo (imagem) | `apps/frontend/public/images/` + `brand-logo.component` |
| Favicon | `apps/frontend/public/favicon.ico` |