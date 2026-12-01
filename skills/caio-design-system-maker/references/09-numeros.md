# 09 · Números de referência

Tabela de consulta rápida, com os números que os grandes sistemas usam. Servem de piso e de régua: a marca decide o estilo, mas não desce abaixo dos mínimos de acessibilidade.

**Convertendo para a web**
- 1 pt da Apple = 1 dp do Material = 1 px CSS.
- Interface de toque segue os números de toque. Ferramenta densa operada por mouse pode usar os de desktop, sem descer dos mínimos.
- Site público fica no padrão de toque, mesmo no desktop.

---

## Apple (Human Interface Guidelines)

Fonte: apple-design (Emil Kowalski), que resume as HIG.

### Alvo e espaço

| Item | Valor |
|---|---|
| Alvo de toque iOS/iPadOS | padrão 44×44 pt, mínimo 28×28 |
| Alvo macOS | padrão 28×28, mínimo 20×20 |
| Folga em volta de controle | ~12 pt com bezel visível, ~24 pt sem |
| Auditoria de proximidade | controles a menos de 8 px um do outro são problema |

### Texto e contraste

| Item | Valor |
|---|---|
| Texto padrão / mínimo | iOS 17/11 pt · macOS 13/10 pt |
| Ampliação de texto | layout aguenta ao menos 200% |
| Contraste | até 17 pt: 4.5:1 · 18 pt ou mais e negrito: 3:1 · mirar 7:1 em texto pequeno e em cor própria |
| Linha de texto | menos de 80 caracteres |
| Pesos | evitar Ultralight, Thin e Light em tamanho pequeno |

### Escala de tipo iOS (tamanho/leading em pt)

| Estilo | Valor |
|---|---|
| Large Title | 34/41 |
| Title 1 | 28/34 |
| Title 2 | 22/28 |
| Title 3 | 20/25 |
| Headline | 17/22 semibold |
| Body | 17/22 |
| Callout | 16/21 |
| Subhead | 15/20 |
| Footnote | 13/18 |
| Caption 1 | 12/16 |
| Caption 2 | 11/13 |

A razão do Body é 22/17 ≈ 1.29.

### Escala de tipo macOS (tamanho/leading em pt)

| Estilo | Valor |
|---|---|
| Large Title | 26/32 |
| Title 1 | 22/26 |
| Title 2 | 17/22 |
| Title 3 | 15/20 |
| Headline | 13/16 bold |
| Body | 13/16 |
| Callout | 12/15 |
| Subheadline | 11/14 |
| Footnote e Captions | 10/13 |

### Tracking

Quanto maior o texto, mais fechado o tracking, até um ponto em que volta a abrir. Valores da SF Pro, em 1/1000 em:

| Tamanho | Tracking |
|---|---|
| 11 pt | +6 |
| 13 pt | −6 |
| 17 pt | −26 |
| 22 pt | −12 |
| 28 pt | +14 |
| 48 pt | +8 |

Use como referência de direção para outras fontes, não como valor absoluto.

### Configurações do sistema como media queries

| Configuração | Media query |
|---|---|
| Aumentar contraste | `prefers-contrast: more` |
| Reduzir movimento | `prefers-reduced-motion: reduce` |
| Aparência | `prefers-color-scheme` |
| Filtros de cor | `forced-colors: active` |

### Auditoria

Medir em 390, 1024 e 1440 px, no claro e no escuro.

---

## Google Material Design 3

Fontes: m3.material.io e os tokens do repositório material-components/material-web. A atualização "Expressive" mudou alguns valores; os listados aqui são os atuais.

### Escala de tipo (px/sp)

| Estilo | Tamanho/entrelinha | Tracking | Peso |
|---|---|---|---|
| Display L | 57/64 | −0.25 | 400 |
| Display M | 45/52 | 0 | 400 |
| Display S | 36/44 | 0 | 400 |
| Headline L | 32/40 | 0 | 400 |
| Headline M | 28/36 | 0 | 400 |
| Headline S | 24/32 | 0 | 400 |
| Title L | 22/28 | 0 | 400 |
| Title M | 16/24 | 0.15 | 500 |
| Title S | 14/20 | 0.1 | 500 |
| Body L | 16/24 | 0.5 | 400 |
| Body M | 14/20 | 0.25 | 400 |
| Body S | 12/16 | 0.4 | 400 |
| Label L | 14/20 | 0.1 | 500 |
| Label M | 12/16 | 0.5 | 500 |
| Label S | 11/16 | 0.5 | 500 |

- **Famílias:** duas configuráveis. "Brand" serve Display e Headline; "plain" serve Body e Label.
- **Leitura:** 40–60 caracteres por linha.

### Raio de canto (dp)

| Token | Valor |
|---|---|
| none | 0 |
| extra-small | 4 |
| small | 8 |
| medium | 12 |
| large | 16 |
| large-increased | 20 |
| extra-large | 28 |
| extra-large-increased | 32 |
| extra-extra-large | 48 |
| full | pílula |

- **Raio interno** = raio externo − padding.
- **Componentes densos:** evite raio grande ou full.

### Elevação (dp)

| Nível | Valor |
|---|---|
| 0 | 0 |
| 1 | 1 |
| 2 | 3 |
| 3 | 6 |
| 4 | 8 |
| 5 | 12 |

- **Níveis 0 a 3:** repouso.
- **Níveis 4 e 5:** interação (hover, arrastar).
- **Separação padrão:** é tonal, pela escala de surface-container. A sombra é alternativa.

### Camadas de estado

Uma sobreposição da cor "on", uma por vez:

| Estado | Opacidade |
|---|---|
| Hover | 8% |
| Focus | 10% |
| Pressed | 10% |
| Dragged | 16% |
| Disabled (conteúdo) | 38% |

Antes da atualização Expressive, focus e pressed eram 12%.

### Cor
- **Paletas tonais** com tons de 0 a 100, de 10 em 10, mais 95, 98 e 99.
- **Papéis:** primary, secondary, tertiary, error, surface e outline. Cada um tem container, on-X e variant.
- **Pares sempre previstos:** primary com on-primary, container com on-container.
- **Tons típicos dos papéis:**

| Papel | Claro | Escuro |
|---|---|---|
| primary | 40 | 80 |
| on-primary | 100 | 20 |
| primary-container | 90 | 30 |
| surface | N98 | N6 |
| on-surface | N10 | N90 |
| surface-container | N94 | N12 |

- **Níveis de contraste:** padrão; médio (≥3:1); alto (7:1 nos essenciais).

### Layout

| Breakpoint | Largura | Margem | Painéis |
|---|---|---|---|
| Compact | <600dp | 16 | 1 |
| Medium | 600–839 | 24 | 1 ou 2 |
| Expanded | 840–1199 | 24 | 2 recomendado |
| Large | 1200–1599 | 24 | 2 |
| Extra-large | ≥1600 | 24 | 1 a 3 |

- **Painel fixo:** 360dp no Expanded; 412dp no Large.
- **Alvos:** toque ≥48×48dp, ponteiro ≥44×44dp, ≥8dp entre alvos e ícone de 24dp dentro de alvo de 48dp.

### Motion

Durações (ms):

| Grupo | Valores |
|---|---|
| short | 50 · 100 · 150 · 200 |
| medium | 250 · 300 · 350 · 400 |
| long | 450 · 500 · 550 · 600 |
| extra-long | 700 · 800 · 900 · 1000 |

Easings:

| Token | Curva |
|---|---|
| standard | `cubic-bezier(0.2, 0, 0, 1)` |
| standard-decelerate | `cubic-bezier(0, 0, 0, 1)` |
| standard-accelerate | `cubic-bezier(0.3, 0, 1, 1)` |
| emphasized-decelerate | `cubic-bezier(0.05, 0.7, 0.1, 1)` |
| emphasized-accelerate | `cubic-bezier(0.3, 0, 0.8, 0.15)` |

Exemplos de uso:

| Situação | Duração e curva |
|---|---|
| Seleção | 200ms, standard |
| FAB virando sheet | 400ms, emphasized |
| Card abrindo em tela cheia | 500ms, emphasized |

O M3 Expressive migrou componentes para springs (damping/stiffness):

| Mola | Valores |
|---|---|
| fast | 0.9/1400 |
| default | 0.9/700 |
| slow | 0.9/300 |

---

## Lado a lado

| Item | Apple | Material 3 | Carbon | Recomendação da skill |
|---|---|---|---|---|
| Alvo de toque | 44pt | 48dp | — | 44–48px no toque; mínimo de 24px (WCAG) |
| Corpo de texto | 17pt (iOS) | 16 (Body L) / 14 (Body M) | 14 (tabelas) | 16px na web; 14px em UI densa |
| Base de espaço | — | 4dp (não confirmado) | 2/4/8 | base 4 |
| Raio | — | 0–48dp em 10 degraus | quase reto | 4 a 6 degraus, com papel claro |
| Estados | — | 8/10/10/16% | — | camada de estado com a cor "on" |
| Motion de UI | — | 50–400ms | — | 100–300ms, saída mais rápida que entrada |
| Contraste | 4.5 / 3 / mirar 7 | 3 / 4.5 / 7 por nível | — | 4.5 corpo, 3 grande e UI, 7 em texto pequeno |

---

## IBM Carbon

Fontes: carbondesignsystem.com, páginas de spacing, 2x grid e data table.

### Espaçamento

| Token | px |
|---|---|
| `$spacing-01` | 2 |
| `$spacing-02` | 4 |
| `$spacing-03` | 8 |
| `$spacing-04` | 12 |
| `$spacing-05` | 16 |
| `$spacing-06` | 24 |
| `$spacing-07` | 32 |
| `$spacing-08` | 40 |
| `$spacing-09` | 48 |
| `$spacing-10` | 64 |
| `$spacing-11` | 80 |
| `$spacing-12` | 96 |
| `$spacing-13` | 160 |

- Os tokens de espaço não são responsivos. No breakpoint menor, desça degraus na escala.
- Mais espaço em volta indica mais importância.

### Grid 2x

- A unidade mínima é um quadrado de 8px.
- Padding de 16px; gutter total de 32px.

| Breakpoint | Largura | Colunas | Margem |
|---|---|---|---|
| sm | 320 | 4 | 0 |
| md | 672 | 8 | 16 |
| lg | 1056 | 16 | 16 |
| xlg | 1312 | 16 | 16 |
| max | 1584 | 16 | 24 |

### Tabela

- Alturas de linha: 24 / 32 / 40 (padrão) / 48 / 64px.
- Cabeçalho em 14px semibold; células em 14px regular.
- Padding de 16px entre colunas.

---

## Atlassian

Fontes: atlassian.design, páginas de tokens e spacing.

### Escala de espaço

A base é 8 e o número do token é o multiplicador da base:

| Token | px |
|---|---|
| `space.025` | 2 |
| `space.050` | 4 |
| `space.075` | 6 |
| `space.100` | 8 |
| `space.150` | 12 |
| `space.200` | 16 |
| `space.250` | 20 |
| `space.300` | 24 |
| `space.400` | 32 |
| `space.500` | 40 |
| `space.600` | 48 |
| `space.800` | 64 |
| `space.1000` | 80 |

Faixas de uso:

| Faixa | Valores | Onde |
|---|---|---|
| Pequena | 0 a 8px | ícone com texto, badge, célula, dentro de input |
| Média | 12 a 24px | padding de botão, espaço entre itens |
| Grande | 32 a 80px | seções e layout |

### Nome de token

`fundação.propriedade.modificador`, por exemplo `color.text.subtle` e `color.icon.success`.
