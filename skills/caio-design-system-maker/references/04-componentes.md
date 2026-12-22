# 04 · Componentes

Componente bom é o que funciona em todos os estados, com conteúdo real e extremo, no teclado, no toque e em outro idioma.

Fontes: impeccable (polish, harden, adapt, distill, operate, onboard), apple-design, Material 3 e Polaris. Tudo foi reescrito.

## 1. Estados obrigatórios

**Em todo controle interativo:**

| Estado | Regra |
|---|---|
| default | — |
| hover | só com `@media (hover: hover) and (pointer: fine)` |
| focus-visible | anel sempre visível, ≥3:1, aparece sem transição |
| active / pressed | feedback imediato, por exemplo `scale(0.97)` |
| disabled | sem acento saturado; explique por que, quando der |
| loading | o botão fica desabilitado durante o envio (teste com 10 cliques rápidos) |
| error | — |
| success | — |

**Camadas de estado (Material 3):** uma sobreposição da cor "on" com opacidade fixa por estado mantém hover, focus e pressed consistentes em todo o sistema. Os valores estão em [09-numeros.md](09-numeros.md).

**Estados de tela:** primeiro uso, vazio, carregando, erro, sucesso, sem permissão e overflow. Em conteúdo, use skeleton em vez de spinner.

## 2. Variantes enxutas

- **Poucas variantes:** pergunte se precisa de 12 ou se 3 cobrem 90% dos casos. Em botão, normalmente primário, secundário, terciário/ghost e destrutivo.
- **Ação primária:** uma só por tela, com 1 ou 2 secundárias e o resto em menu.
- **Destaque e risco:** a ação preferida se distingue por estilo, não por tamanho. A ação destrutiva nunca é a primária.
- **Vocabulário único:** mesma forma de botão, mesmo conjunto de controles e mesmo estilo de ícone. Se o "salvar" aparece diferente em duas telas, uma está errada.
- **Affordances padrão** (scrollbar, select, modal) não se reinventam só para dar sabor.

## 3. Anatomia que costuma dar errado

- **Overlays escapam do container:** use `<dialog>`, a API de popover, `position: fixed` ou portal. Um dropdown dentro de `overflow: hidden` é cortado.
- **Modal não é a primeira resposta.** Esgote soluções inline e progressivas antes. Modal acessível tem focus trap, fecha com ESC e devolve o foco ao gatilho.
- **Popover nasce do gatilho**, com `transform-origin` no ponto de âncora.
- **Superfícies do navegador também são design:** tematize seleção de texto, caret, scrollbar, anel de foco e offset de sublinhado pela paleta.
- **Controles customizados** (slider, drag, carrossel): teste o gesto até o fim e a rolagem por cima do controle. Screenshot não verifica gesto.

## 4. Robustez

| Situação | Regra |
|---|---|
| Texto extremo | Teste vazio, 1 caractere, mais de 100 caracteres, emoji, acentos, RTL e números grandes |
| Overflow | Ellipsis em uma linha, `line-clamp` em várias, `overflow-wrap: break-word`, `min-width: 0` em flex e grid |
| Volume | Teste com 0 e com mais de 1000 itens; paginação ou virtual scroll |
| i18n | Reserve 30–40% de espaço para tradução; nada de largura fixa em texto; propriedades lógicas (`margin-inline-start`); plural por biblioteca; nada de mensagem montada com fragmentos |
| Números e datas | `Intl.NumberFormat` e `Intl.DateTimeFormat`, de acordo com o locale |
| Formulário | Erro inline perto do campo; preserve o que foi digitado; rótulo persistente (placeholder é exemplo, não rótulo) |
| Rede | Botão de tentar de novo; timeout tratado; uma falha de componente não derruba a tela |
| Gestos | Limpe o estado em `pointercancel`, ao soltar fora e em `blur` |
| Busca | Debounce de 300ms |

**Mapa de erros de API:**

| Código | Resposta da interface |
|---|---|
| 400 | Validação |
| 401 | Login |
| 403 | Explica a falta de permissão |
| 404 | Não encontrado |
| 429 | Limite de requisições |
| 500 | Mensagem genérica com caminho para suporte |

## 5. Estados vazios

| Tipo | O que mostra |
|---|---|
| **Primeiro uso** | O que vai aparecer ali, por que importa, como começar e um template ou exemplo |
| **Limpo pelo usuário** | Toque leve, fácil de recriar |
| **Sem resultado** | Sugere outra busca e oferece limpar os filtros |
| **Sem permissão** | Explica por quê e como obter acesso |
| **Erro** | Diz o que houve e oferece tentar de novo |

## 6. Adaptação por contexto

| Contexto | Padrão |
|---|---|
| Mobile | Coluna única, navegação inferior, bottom sheet no lugar de dropdown, controles ao alcance do polegar, alvo ≥44px |
| Tablet | Duas colunas, master-detail, toque e ponteiro juntos |
| Desktop | Várias colunas, `max-width` (não esticar até 4K), atalhos de teclado, multi-seleção com Shift/Cmd |
| Email | Até 600px, coluna única, CSS inline |

- **Mobile-first** com `min-width`.
- **Entrada:** detecte por `pointer` e `hover`, não pelo tamanho da tela. Nenhuma função depende de hover.
- **Safe areas:** `env(safe-area-inset-*)`.
- **Mesma arquitetura:** nunca esconda função central no mobile nem mude a arquitetura de informação entre contextos.

## 7. Documentar cada componente

Para cada componente:
1. **Nome e propósito** em uma frase.
2. **Quando usar e quando não usar**, apontando a alternativa. Esse é o formato do Polaris.
3. **Anatomia:** as partes nomeadas.
4. **Variantes e tamanhos**, com os tokens que cada um consome.
5. **Estados**, com uma imagem ou demo de cada.
6. **Conteúdo:** como escrever o rótulo e os limites de caracteres.
7. **Acessibilidade:** papel ARIA, teclado, foco e leitor de tela.
8. **Boas práticas e o que evitar**, com exemplo.
9. **Componentes relacionados.**

Use um arquivo por componente, a partir de `assets/COMPONENTE.md`. O mesmo arquivo serve a pessoas e a agentes: veja [10-camada-para-ia.md](10-camada-para-ia.md).

Documente de 5 a 10 componentes representativos primeiro (botão, input, select, card, navegação, tabela, modal, toast, mais um componente-assinatura) antes de expandir.

**Tokens só do que se repete:** extraia um componente ou token quando o padrão se repete 3 ou mais vezes com a mesma intenção. Abstração prematura é pior que duplicação.
