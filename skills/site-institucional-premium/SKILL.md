---
name: site-institucional-premium
description: Método de ponta a ponta do Caio para criar ou refazer sites institucionais premium, da investigação do site atual e da pesquisa de referências às decisões de direção, construção, auditoria, refinamento e publicação. Esta skill deve ser usada quando o pedido for refazer, criar, redesenhar, auditar ou publicar um site institucional ou de empresa, ao receber um link com "investiga esse site" ou "refazer esse site", ou ao retomar um projeto criado com este método.
---

# Site institucional premium

Conduzir um site do link inicial até o ar, com evidência, decisões registradas, acabamento revisado e continuidade entre agentes. Método extraído da construção do projeto-piloto, em novembro de 2026.

Falar em português do Brasil, com passos curtos e numerados. Avançar sozinho entre as paradas e trazer recomendação em cada decisão.

## Etapas

Abrir a referência indicada ao chegar em cada etapa.

| # | Etapa | Entrega | Referência |
|---|---|---|---|
| 1 | Investigar o site atual | Inventário e coleta preservada | `references/descoberta-e-direcao.md` |
| 2 | Separar fato de alegação | `CONTEUDO-BASE.md`, `PRODUCT.md` | idem |
| 3 | Pesquisar referências | Pesquisa, painel, proposta de motion | idem |
| 4 | Escolher a direção | Contrato de direção | idem |
| 5 | Construir | Site navegável e `DESIGN.md` | `references/construcao.md` |
| 6 | Auditar | Lista conferida na página renderizada | `references/auditoria-e-refinamento.md` |
| 7 | Refinar | PRs curtos e veredito de acabamento | idem |
| 8 | Publicar a prévia | Repositório, CI, hospedagem, portão | `references/publicacao.md` |
| 9 | Colocar no ar | Domínio e site aberto | idem |

Para um pedido parcial, entrar na etapa correspondente e ler os docs do projeto antes. Em projeto existente, começar por `git status`, `CLAUDE.md`, `AGENTS.md` e o handoff.

## Paradas de decisão

Parar e esperar o usuário nestes pontos:

1. **Depois da etapa 2:** ação principal do visitante, stack e forma de começar o visual.
2. **Etapa 4:** direção visual. A escolha é do usuário, mesmo contra a recomendação.
3. **Etapa 8:** criar repositório, conta e projeto de hospedagem.
4. **Cada merge:** só quando o usuário pedir. Um pedido de envio direto vale só para aquela entrega.
5. **Etapa 9:** domínio, DNS, remoção do portão e proteção da hospedagem.

## Regras permanentes

- Preservar a coleta original.
- Não inventar clientes, depoimentos, números, certificações ou frota.
- Formulário sem serviço real só prepara a mensagem. Nunca mostrar "enviado" sem confirmação real.
- Nunca mostrar, copiar ou commitar senhas e chaves.
- Parágrafos e títulos sem viúva, em todos os idiomas, conferidos na página renderizada.
- Textos sem travessão e sem a fórmula "não é X, é Y".
- Fotos sem marcas de terceiros, inspecionadas com `scripts/inspecionar-foto.cjs`.
- Movimento reduzido sempre respeitado.
- Docs atualizados no mesmo commit do código, incluindo `docs/PENDENCIAS.md`.
- Commitar ao fim de cada etapa e confirmar antes de dizer que algo foi enviado.
- Relatar o que foi e o que não foi testado.
- Em comandos, usar caminhos absolutos e parar no primeiro erro, para nunca escrever na pasta errada.
- Conferir datas no fuso do usuário, porque commits podem estar em UTC.

## Skills por etapa

Usar a que existir no ambiente. As skills do Codex ficam em `~/.codex/skills/`; no Claude Code, ler o `SKILL.md` delas diretamente quando não estiverem listadas.

| Etapa | Codex | Claude Code |
|---|---|---|
| 1, 3 | playwright | webapp-testing, navegador do app |
| 2 | impeccable (`init`), better-writing | design:ux-copy |
| 4 | impeccable | design:design-critique, apple-design |
| 5 | impeccable, better-ui, better-layout, better-typography, better-colors | apple-design, design:design-system |
| 6 | impeccable (`audit`, `harden`), better-accessibility, interface-review, playwright | design:accessibility-review, code-review |
| 7 | impeccable (`critique`, `polish`), better-interface, better-writing | design:design-critique, simplify |
| 8, 9 | playwright | engineering:deploy-checklist |

## Scripts

Rodar a partir da pasta de um projeto com as dependências instaladas:

- `scripts/inspecionar-foto.cjs foto saida/`: amplia em blocos e força contraste nas sombras e nas luzes. Requer `sharp`.
- `scripts/testar-paginas.cjs URL /pagina/ ...`: testa Chromium e WebKit em três larguras. Requer `playwright` na versão dos navegadores instalados.
- `scripts/gerar-fotos.cjs foto saida nome [qualidade] [x,y,largura,altura]`: gera as quatro versões e imprime o registro de proveniência. Requer `sharp`.

## Recursos

- `references/caso-real.md`: caso real, com ritmo, tom do usuário, decisões e defeitos. Ler no início de um projeto novo.
- `references/prompts.md`: prompts de início, retomada, auditoria e publicação.
- `assets/modelos/`: `START-HERE`, `PRODUCT`, `DESIGN`, `DIRECTION-CONTRACT`, `HANDOFF`, `PENDENCIAS`, `CONTEUDO-BASE`, `PESQUISA` e `ASSETS-DO-SITE.json`.
- `assets/base/`: código reaproveitável, com portão de senha, CI e componentes contra viúvas. Ver `LEIA-ME.md`.

## Continuidade

Copiar os modelos de `assets/modelos/` no início do projeto e mantê-los atuais. Outro agente precisa conseguir retomar só com esses arquivos, porque sessões acabam por limite de uso. Ao trocar de agente, deixar no handoff um prompt pronto para colar.

Ao fim do projeto, acrescentar a esta skill o que o método não previu.
