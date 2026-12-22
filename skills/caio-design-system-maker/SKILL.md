---
name: caio-design-system-maker
description: Método do Caio para criar, expandir, auditar ou documentar um design system (tokens, fundações, componentes, gráficos e tabelas, motion, conteúdo) e as interfaces feitas com ele, com as boas práticas de Apple HIG, Material 3, Carbon, Atlassian, Polaris, impeccable e Emil Kowalski, e sem a cara de "design feito por IA". Usar quando o pedido for criar ou refazer um design system, montar tokens ou um tema, desenhar componentes, gráficos, tabelas, dashboards ou relatórios em PDF, criar uma tela com um design system que já existe, criticar ou polir uma interface, ou documentar o sistema para pessoas e para IA (DESIGN.md, AGENTS.md, llms.txt).
license: MIT
---

# caio-design-system-maker

Um método para fazer design systems com IA que pareçam decididos por um designer, e não a média do modelo.

A IA otimiza a execução; o critério continua humano. A diferença está em três coisas:
- **bagagem de UX**, para enquadrar as decisões além de uma UI bonita;
- **repertório**, referências reais com motivo;
- **revisão crítica**, com rubrica e olhando o render.

## Postura

- **O pedido vence.** Se o usuário fixou estética, fonte, paleta ou era, honre, mesmo que esteja na lista de vícios.
- **Recomende, não imponha.** Dê uma recomendação com motivo; a decisão é do usuário. Aceite respostas fora das opções.
- **Pergunte pouco:** 2 ou 3 perguntas por rodada, afirmando a leitura provável. Nunca um questionário.
- **Evidência, não intenção.** Toda regra se confere no render: screenshot em 390, 1024 e 1440px, claro e escuro.
- **Nada inventado:** depoimento, cliente, número, preço e benchmark não se inventam. Dado de exemplo é rotulado como exemplo.
- **Herde antes de inventar.** Se já existe um mundo visual coerente no código, ele manda, mesmo sem DESIGN.md.
- **Os números são piso, não estilo.** A marca decide a aparência, mas não desce abaixo de contraste, alvo de toque, tamanho de texto nem segurança de movimento.

## Como conduzir

1. **Olhe antes de perguntar.** Leia `AGENTS.md`, `CLAUDE.md`, `PRODUCT.md`, `DESIGN.md`, o contrato de direção, os tokens e os componentes que existirem. Não pergunte o que o projeto já responde.
2. **Escolha o menor caminho** na tabela de atalhos e diga em uma linha quais etapas vai fazer.
3. **Leia só a referência da etapa atual**, antes de executá-la.
4. **Pare nas decisões em negrito** da tabela e espere a resposta. Nas outras, mostre o resultado, registre a suposição e siga. Se o usuário pediu para não parar, ou não há como responder, use a sua recomendação e marque a decisão como provisória.
5. **Grave cada decisão no arquivo dela** (`PRODUCT.md`, `DIRECTION-CONTRACT.md`, `tokens.css`) antes de avançar. Outra sessão precisa conseguir retomar só com os arquivos.

## Fluxo em 7 etapas

| # | Etapa | Entrega | Referência | Ponto de decisão do usuário |
|---|---|---|---|---|
| 1 | **Descoberta** | `PRODUCT.md` (usuários, contexto, princípios, restrições) e modo de cada superfície | [01](references/01-descoberta-e-direcao.md) | Confirmar a leitura do produto |
| 2 | **Repertório e direção** | 5 a 7 referências com motivo; 3 direções estruturalmente diferentes; `DIRECTION-CONTRACT.md` | [01](references/01-descoberta-e-direcao.md) | **Escolher a direção** |
| 3 | **Fundações** | Tipografia, cor, espaço, densidade, forma e elevação decididos e justificados | [02](references/02-fundacoes.md), [09](references/09-numeros.md) | Aprovar o tema em uma página |
| 4 | **Tokens** | `tokens.css` (primitivo → semântico → componente; claro, escuro e contraste alto) e variáveis no Figma, se for o caso | [03](references/03-tokens.md), [assets/tokens.css](assets/tokens.css) | — |
| 5 | **Componentes, dados e motion** | De 5 a 10 componentes-base com todos os estados; padrões de gráfico e tabela; tokens e regras de motion; regras de conteúdo | [04](references/04-componentes.md), [05](references/05-dados.md), [06](references/06-motion.md), [07](references/07-conteudo.md) | Revisar a página-vitrine |
| 6 | **Crítica e polimento** | Nota de Nielsen (sobre 40), auditoria (sobre 20), lista P0–P3 corrigida, checagem dos vícios de IA | [08](references/08-critica-e-polimento.md) | Ver o antes e depois |
| 7 | **Documentação** | `DESIGN.md` escrito a partir do que foi construído, e não antes; `AGENTS.md` e um arquivo por componente, para a próxima IA usar o sistema sem inventar | [10](references/10-camada-para-ia.md), [assets/DESIGN.md](assets/DESIGN.md) | — |

### Atalhos por pedido

| Pedido | Etapas |
|---|---|
| "Cria um design system" | Todas, nessa ordem |
| "Faz um tema ou uns tokens" | 1 (curta), 3 e 4 |
| "Faz essa tela com o nosso design system" | [Usar um sistema que já existe](references/10-camada-para-ia.md#1-usar-um-sistema-que-já-existe), depois 6 |
| "Desenha esse componente" | 4 (só ler os tokens existentes) e 5, depois 6 |
| "Gráfico, dashboard ou relatório em PDF" | [05-dados](references/05-dados.md) e 6 |
| "Critica ou melhora essa tela" | 6, depois corrige |
| "Documenta o sistema que já existe" | Extrai do código e escreve a etapa 7 |
| "Prepara o sistema para IA" | 7, com o teste do agente novo |

## Regras que valem em todas as etapas

1. **Direção sai do assunto**, do vocabulário, dos materiais e da cena de uso, não da categoria. Faça o teste do pedido vizinho: se um pedido parecido chegaria ao mesmo resultado, é padrão, não escolha.
2. **Modo da superfície.**
   - Em Operate (produto) e Read (documentação), a ambição aparece como precisão e contenção.
   - Em Persuade (marketing), compromisso total, mas com uma ação primária real.
3. **Ousadia num lugar só.** Um elemento memorável e o resto quieto. Antes de entregar, tire um acessório.
4. **Cor:** escolha a estratégia antes da cor. Papéis semânticos, pares "on" previstos, nunca cor sozinha como sinal.
5. **Tipo:**
   - o mínimo de famílias;
   - hierarquia por tamanho, peso, espaço e cor juntos;
   - corpo ≥16px na web;
   - medida de 65–75ch;
   - `tabular-nums` em dados.
6. **Espaço:** base 4. O ritmo vem do contraste entre intervalos; mais espaço acima do título do que abaixo.
7. **Estados completos** em todo componente: default, hover, focus-visible, active, disabled, loading, error, success e vazio.
8. **Motion com motivo:**
   - nada em ação de teclado ou de alta frequência;
   - UI abaixo de 300ms;
   - ease-out para entrar e sair, nunca ease-in;
   - só `transform` e `opacity`;
   - reduced motion de verdade.
9. **Texto é design:** botão diz a ação, erro diz problema e saída, vazio dá o próximo passo, conteúdo real.
10. **Acessibilidade como piso:**
    - contraste de 4.5:1 no corpo e 3:1 em texto grande e UI;
    - alvo de 44–48px no toque;
    - teclado completo com foco visível;
    - zoom de 200%.

## Os vícios que este método existe para evitar

Antes de entregar qualquer coisa, confira a lista completa em [08-critica-e-polimento.md](references/08-critica-e-polimento.md#2-os-vícios-do-design-genérico-de-ia). Resumo:
- Os looks padrão:
  - creme com serifa e terracota;
  - quase preto com um acento neon;
  - editorial de jornal;
  - neobrutalismo chapado;
  - kit SaaS: Inter, gradiente roxo, cards iguais com a mesma sombra, hero centralizado, shadcn sem customização.
- Eyebrow em CAIXA ALTA acima do título. **Banido**, salvo pedido explícito.
- Numeração 01/02/03 sem sequência, texto em gradiente, vidro decorativo, emoji como ícone, barra colorida num lado só.
- Template de métrica com número grande e gradiente; sparkline como enfeite.
- Fade-and-slide em toda seção, hover em todo card, modal como primeira ideia.

## Pronto quer dizer

Antes de dizer que terminou, confira o que se aplica ao pedido:
- [ ] `node scripts/verificar-sistema.mjs tokens.css <código>` sem erros, e os avisos lidos um a um.
- [ ] Screenshots olhados em 390, 1024 e 1440px, no claro e no escuro.
- [ ] Fluxo principal feito só com o teclado.
- [ ] Nenhum P0 ou P1 aberto.
- [ ] Todo token, componente e variante usado existe no sistema.

Feche com um relato curto: o que foi entregue, o que foi verificado e como, o que **não** foi verificado e quais decisões ficaram provisórias. Sem navegador ou sem Node, diga isso; nunca relate uma checagem que não rodou.

## Ferramentas que combinam

- **Mobbin** (MCP `mobbin`, quando disponível): repertório de telas e fluxos reais na etapa 2.
- **Figma:** com `figma-generate-library` e `figma-use`, leve os tokens e componentes para variáveis e componentes do Figma nas etapas 4 e 5.
- **impeccable:** se estiver instalada, use `critique`, `audit` e `polish` como segunda opinião na etapa 6.
- **Site institucional:** para um site completo de empresa, use a skill `site-institucional-premium`, que chama este método nas fundações.

## Arquivos

- `references/01-descoberta-e-direcao.md`: entrevista, modos, como escolher o mundo visual, 3 direções, contrato.
- `references/02-fundacoes.md`: tipografia, cor, espaço, densidade, forma, elevação, tema de uma página.
- `references/03-tokens.md`: camadas, nomenclatura, temas, conjunto mínimo, entregáveis.
- `references/04-componentes.md`: estados, variantes, robustez, vazios, adaptação, como documentar.
- `references/05-dados.md`: escolha de gráfico, regras de gráfico, tabelas, dashboards e PDF.
- `references/06-motion.md`: decidir, tokens, microinterações, coreografia, acessibilidade.
- `references/07-conteudo.md`: voz, regras práticas, erros, destrutivas, vazios.
- `references/08-critica-e-polimento.md`: vícios de IA, rubrica Nielsen, personas, auditoria, polimento, intensidade.
- `references/09-numeros.md`: Apple, Material 3, Carbon e Atlassian, com a tabela lado a lado.
- `references/10-camada-para-ia.md`: usar um sistema existente sem inventar e preparar o seu para outros agentes.
- `references/11-prompts.md`: prompts prontos para o usuário colar.
- `assets/tokens.css`, `assets/DESIGN.md`, `assets/AGENTS-modelo.md` e `assets/COMPONENTE.md`: modelos.
- `scripts/verificar-sistema.mjs`: contraste em todos os temas, tokens inexistentes e valores soltos. Node 18+, sem dependências.

## Ao terminar um projeto

Proponha ao usuário o que o método não previu: um vício novo, uma regra que faltou, um número conferido. Com o ok dele, acrescente na referência certa, sem dados do cliente ou do projeto. A skill melhora a cada uso.
