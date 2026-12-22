---
name: "[Nome do sistema]"
description: "[Uma frase: para quem, em que contexto, com que caráter]"
colors:
  primary: "[valor]"
  on-primary: "[valor]"
  surface: "[valor]"
  on-surface: "[valor]"
typography:
  display: { family: "[fonte]", size: "[px]", lineHeight: "[px]", weight: "[peso]", tracking: "[em]" }
  headline: { family: "", size: "", lineHeight: "", weight: "", tracking: "" }
  title: { family: "", size: "", lineHeight: "", weight: "", tracking: "" }
  body: { family: "", size: "16px", lineHeight: "", weight: "400", tracking: "0" }
  label: { family: "", size: "", lineHeight: "", weight: "", tracking: "" }
rounded: { sm: "", md: "", lg: "", full: "9999px" }
spacing: { base: "4px", scale: [0, 2, 4, 8, 12, 16, 24, 32, 48, 64, 96] }
---

<!--
Modelo do caio-design-system-maker.
- Escreva este arquivo no FIM, a partir do que foi construído. Antes do código, só existe a semente: o frontmatter com [a resolver].
- Descrição primeiro, valor entre parênteses. Exemplo: "Cantos levemente curvos (8px)".
- Diga onde e por quê, não só o quê.
- Nunca sobrescreva um DESIGN.md existente sem perguntar se é para atualizar, substituir ou mesclar.
- Os valores exatos moram em tokens.css. Aqui não se repete um hex diferente.
-->

# [Nome do sistema]

## Visão geral

**Norte criativo:** "[Metáfora em 2 a 4 palavras]"

[2 ou 3 parágrafos de filosofia: o que o sistema possui e o que ele recusa. A cena de uso que decidiu claro ou escuro.]

**Características**
- [característica 1]
- [característica 2]
- [característica 3]

**Modos de superfície:** produto (Operate) · documentação (Read) · marketing (Persuade). [Diga como a intensidade muda entre eles.]

## Cores

**Estratégia:** [Contida · Comprometida · Paleta cheia · Encharcada] e por quê.

| Papel | Token | Claro | Escuro | Onde e por quê |
|---|---|---|---|---|
| Ação primária | `color.action` | | | |
| Superfície | `color.bg.surface-1` | | | |
| Texto | `color.text` | | | |
| Texto sutil | `color.text.subtle` | | | |
| Divisória | `color.border` | | | |
| Borda de controle | `color.border.control` | | | |
| Sucesso / aviso / erro / info | `color.status.*` | | | |
| Dados (categórica) | `color.data.1–8` | | | |

**Regra da cor:** [ex.: o acento ocupa ≤10% da tela e nunca decora.]

## Tipografia

**Famílias:** [fonte e papel]. [Por que esta fonte e não outra.]

| Papel | Tamanho/entrelinha | Peso | Tracking | Uso |
|---|---|---|---|---|
| display | | | | |
| headline | | | | |
| title | | | | |
| body | 16/24 | 400 | 0 | |
| label | | | | |

**Medida:** 65–75ch na prosa. **Números:** `tabular-nums` em dados.

## Layout

Grid, larguras de container, breakpoints, densidades (compacta, padrão, confortável) e escala de espaço com base 4. Como o ritmo é construído.

## Elevação e profundidade

Filosofia: [plana / em camadas / elevada]. Plano em repouso; sombra ou tom só em estado.

| Nível | Valor | Quando |
|---|---|---|

## Formas

Escala de raio e onde cada degrau se aplica. Raio interno = externo − padding. Bordas e ícones.

## Motion

Tese de motion em uma frase. Tokens de duração e curva. O que nunca anima. Comportamento em reduced motion.

## Componentes

Para cada um (comece por 5 a 10): forma, cor, padding, estados (hover, focus-visible, active, disabled, loading, error), quando usar e quando não usar.

### Botão
### Campo de texto
### Select / menu
### Card
### Navegação
### Tabela
### Modal / sheet
### Toast / banner
### [Componente-assinatura]

## Dados

Paleta categórica, sequencial e divergente. Regras de eixo, legenda e tooltip. Densidade de tabela.

## Conteúdo

Voz em 3 adjetivos ("X, mas não Y"). Glossário. Padrões de botão, erro e vazio.

## Faça e não faça

- **Faça:** [regra com valor exato]
- **Não faça:** [vício específico deste sistema]
