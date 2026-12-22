# 03 · Tokens

Tokens são o contrato entre design e código. Um bom sistema de tokens deixa trocar tema, densidade e marca sem tocar em componente.

Fontes: Material 3 (arquitetura ref/sys/comp), Atlassian (nomenclatura e temas), Carbon (escala de espaço) e impeccable (extract, document). Tudo foi reescrito.

## 1. Três camadas

| Camada | O que guarda | Exemplo | Muda com o tema? |
|---|---|---|---|
| **Primitivo** (ref) | O catálogo de valores, como rampas tonais, escala de espaço e fontes | `color.ref.indigo.40 = oklch(…)` | Não |
| **Semântico** (sys) | Papéis e decisões | `color.action → color.ref.indigo.40` | **Sim: o tema acontece aqui** |
| **Componente** (comp) | As partes de cada componente | `button.primary.bg → color.action` | Só pela camada semântica |

**Regras**
- **Componente aponta para semântico**, e semântico aponta para primitivo. Nunca há hex dentro de componente.
- **Primitivo não aponta para primitivo.**
- **Nome descreve o uso, não o valor:** `color.text.subtle`, não `gray-500`. Se o valor mudar, o nome fica.
- **Formato do nome:** `fundação.propriedade.modificador`, por exemplo `color.text.subtle`, `color.icon.success`, `space.200`, `radius.md`, `motion.duration.fast`. Sem modificador, é o padrão (`color.text`).
- **Escolha de token** pelo significado, nunca "porque o valor parece certo". Isso quebra em outro tema.
- **Valor e prosa:** uma única fonte de verdade por valor. A documentação nunca repete um hex diferente.
- **Quando criar token:** só quando o valor se repete 3 ou mais vezes com a mesma intenção. Abstração prematura é pior que duplicação.
- **Primitivos com nome descritivo** quando o projeto tem identidade (`oxblood-deep`); numerados quando é rampa (`indigo.40`). Mantenha os nomes que o projeto já usa.

## 2. Temas e contextos

Um tema é outro conjunto de valores para os mesmos nomes semânticos. Contextos que viram tema:
- claro, escuro e alto contraste;
- densidade (compacta, padrão, confortável);
- movimento reduzido;
- marca, em sistemas multimarca.

Em CSS:

```css
:root { --color-bg: var(--neutral-98); --color-text: var(--neutral-10); }
:root:where([data-theme="dark"]) { --color-bg: var(--neutral-6); --color-text: var(--neutral-90); }
@media (prefers-color-scheme: dark) { :root:where(:not([data-theme="light"])) { /* mesmo mapeamento do escuro */ } }
@media (prefers-contrast: more)     { :root { /* pares com 7:1 */ } }
@media (prefers-reduced-motion: reduce) { :root { --motion-distance: 0px; } }
```

O `:where()` mantém todos os blocos com a mesma especificidade, então vale a ordem do arquivo. Sem ele, o seletor do escuro vence o `:root` do alto contraste, e quem usa os dois juntos fica sem o reforço.

**O nome em CSS segue o do token:** `color.text.subtle` vira `--color-text-subtle`, no código, no Figma e na documentação. Se o projeto já tem outra convenção, mantenha a dele.

## 3. Conjunto mínimo de tokens

| Fundação | Tokens |
|---|---|
| **Cor** | rampas primitivas (8–13 passos por matiz); semânticos: `bg` (padrão, surface-1 a surface-5, inverse), `text` (padrão, subtle, disabled, inverse), `border` (padrão para divisória, control para campo com ≥3:1, focus), `action` e `action-container`, com os pares `on-action` e `on-action-container`, `status` (success, warning, danger, info, cada um com bg e text), `data` (categórica 1–8, sequencial, divergente) |
| **Tipo** | papéis `display`, `headline`, `title`, `body`, `label`, `code`, cada um com size, line-height, weight e tracking (tokens compostos) |
| **Espaço** | base 4: 0, 2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96 (nome por multiplicador, `space.100` = 8px, ou por degrau) |
| **Raio** | `none`, `sm`, `md`, `lg`, `xl`, `full` |
| **Elevação** | `0` a `3` em repouso, `4` e `5` só em interação; sombra ou tom |
| **Estado** | opacidade de camada: hover 8%, focus 10%, pressed 10%, dragged 16%, disabled 38% |
| **Motion** | durações e curvas de [06-motion.md](06-motion.md) |
| **Layout** | breakpoints, larguras de container, colunas e margens |
| **Z-index** | base, dropdown, sticky, overlay, modal, toast, tooltip |
| **Opacidade** | disabled, loading, scrim |

## 4. Verificar

```bash
node scripts/verificar-sistema.mjs caminho/tokens.css caminho/src
```

O script (em `scripts/` desta skill) mede o contraste em claro, escuro, automático e alto contraste, acusa placeholder e token inexistente e procura cor e medida soltas no código. Em sistemas com outros nomes de token, passe `--pares pares.json`. Par que ele lista como "não medido" continua pendente: meça no render.

## 5. Entregáveis

- **`tokens.css`:** custom properties com primitivo, semântico e tema. Há um modelo em `assets/tokens.css`.
- **`tokens.json`:** no formato do W3C Design Tokens (`$value`, `$type`), opcional, para Style Dictionary ou Tokens Studio.
- **Figma:** variáveis em coleções (Primitives, Semantic com modos Light e Dark, Density), quando o usuário trabalha no Figma. Use as skills `figma-generate-library` e `figma-use`.
- **`DESIGN.md`:** a documentação legível. Há um modelo em `assets/DESIGN.md`.
