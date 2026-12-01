# Caso real (anonimizado)

Exemplo de como o método rodou, para calibrar ritmo, profundidade e tom. Relatório completo fica no repositório do projeto (privado).

## Ritmo

Cerca de 2h50 do link até a prévia em três idiomas, com trocas de agente. Depois, ciclos curtos de refinamento.

| Tempo aproximado | Etapa |
|---|---|
| 8 min | Investigação do site antigo |
| 8 min | Pasta, catálogo e separação de fato e alegação |
| 12 min | Pesquisa de seis referências, painel e três direções |
| 30 min | Construção da v1 |
| 25 min | Revisão, GitHub, Vercel e portão |
| 50 min | Oito PRs de idiomas, motion, marca e auditoria mobile |
| 40 min | Fotos em alta, em outro dia |

## Como o usuário pede

Pedidos curtos, em português informal, sem especificação longa. O tipo de pedido:

- investigar o site atual e mapear todas as páginas e assets;
- refazer com acabamento profissional, citando um trabalho anterior como referência;
- pedir algo "premium", com loading, e pedir pesquisa de referências;
- recusar uma foto com uma frase curta sobre o que deveria aparecer.

Interpretar a intenção e propor a estrutura. Responder com resultado concreto, sem devolver um questionário.

## Decisões que ensinam

| Situação | O que aconteceu | Lição |
|---|---|---|
| Direção visual | O agente recomendou a direção A; o usuário escolheu a direção B | Recomendar, mas a decisão é dele |
| Ação principal | Pergunta com opções; resposta: "ambos" | Aceitar respostas fora das opções |
| Loading | Pedido de 1,5 s; acordo de 1,5 s só na primeira visita, com cortina curta nas trocas | Negociar quando o pedido literal piora a experiência |
| Formulário | Sem backend, o site prepara a mensagem e diz isso | Honestidade acima de aparência |
| Fotos | A primeira escolha foi rejeitada com uma frase curta | Tratar rejeição como critério novo |

## Defeitos que escaparam

1. Palavras coladas no título em tablet ("atençãoem"), por `<br>` e linhas sem espaço.
2. Texto de 9 a 11 px no celular.
3. Botão do WhatsApp cobrindo conteúdo.
4. Seletor CSS amplo demais, com o nome do rodapé uma letra por linha.
5. Foto de um setor parecido, mas não do setor do cliente.
6. Textos com a fórmula de contraste vetada, disfarçada ("mais do que destinos").
7. Fotos com logos de outras empresas, invisíveis em miniatura.

## Falhas de processo

1. Sessão bateu no limite de uso antes de qualquer commit. O agente tinha anunciado o envio ao GitHub.
2. Handoff citava `DESIGN.md`, que não existia.
3. Servidor órfão ocupou a porta e respondeu no lugar do build.
4. Datas em UTC viraram "o dia seguinte" nos docs.
5. Docs de planejamento ficaram desatualizados depois da decisão.
6. Um `cd` falhou no meio de um comando encadeado e os arquivos caíram na pasta errada, sobrescrevendo docs. Usar caminhos absolutos e parar no primeiro erro.
