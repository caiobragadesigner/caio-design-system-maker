# 01 · Descoberta e direção

O design genérico nasce de pular esta etapa. O sistema fica bom quando a direção sai do assunto, do público e do contexto de uso, e não do gosto médio do modelo.

Fontes: impeccable (shape, init, new-work, modos), frontend-design e canvas-design (Anthropic), e a prática do Caio. Tudo foi reescrito.

## 1. Bagagem de UX antes da UI

Separe três documentos, cada um com seu dono:

| Documento | Guarda | Não guarda |
|---|---|---|
| `PRODUCT.md` | usuários, propósito, posicionamento, contexto de uso, restrições, compromissos de marca, evidências, 3 a 5 princípios, acessibilidade | estética, cor, fonte |
| `DESIGN.md` | só as decisões visuais duráveis | estratégia de produto |
| Brief de superfície | a estratégia de uma tela ou página específica | o que vale para o produto todo |

- **Fato não decidido** fica marcado como aberto.
- **Nunca invente** depoimento, cliente, número, benchmark ou preço.

## 2. Como perguntar

- **Por rodada:** 2 ou 3 perguntas, e espere a resposta. O normal é uma rodada; uma segunda só se ficou lacuna que muda o resultado.
- **Sem questionário:** afirme a leitura provável e convide correção.
- **Fora do escopo das perguntas:** valores de CSS, "trilhas estéticas" prontas, cor e fonte (na entrevista de produto).

**Rodada 1, propósito**
- Para que serve isto?
- Quem chega aqui, em que situação, em que estado de espírito?
- O que a pessoa precisa entender ou fazer?
- O que é verdade só aqui, que um template da categoria não poderia afirmar?

**Rodada 2, material**
- Conteúdo real, com faixas mínima, típica e máxima.
- Estados que importam: primeiro uso, vazio, carregando, erro, sucesso, permissão, overflow.
- O que não pode ser tocado.
- O que faria o resultado parecer errado mesmo bem polido.
- Restrições de plataforma, acessibilidade e idioma.

## 3. Modo de superfície

O modo se escolhe pela superfície, não pelo produto. A landing de uma ferramenta é Persuade; a documentação de uma marca de moda é Read.

| Modo | Exemplos | Postura |
|---|---|---|
| **Persuade** | landing, marketing, pricing | Compromisso total; o mundo visual carrega a página, com uma ação primária real |
| **Operate** | app, dashboard, admin, settings | Escaneabilidade e padrões conhecidos primeiro; a marca vive nos detalhes precisos |
| **Read** | docs, artigos, changelog | Compreensão primeiro; o mundo cuida da moldura e a coluna de leitura fica calma |
| **Experience** | portfólio, galeria | A obra lidera desde a primeira dobra |

Um design system geralmente atende Operate e Read no produto e Persuade no marketing. Documente as duas intensidades.

## 4. Quanto inventar

| Situação | O que fazer |
|---|---|
| **Redesign** | Preserve verdade, conteúdo e função; troque o mundo visual inteiro. Nunca aplique "polimento de meio-termo" sobre o visual descartado. |
| **Mundo já estabelecido** | Herde-o. A falta de um DESIGN.md não apaga uma identidade coerente que já está no código. |
| **Peça local** (componente, seção, estado) | Herda o sistema; nunca vira exercício de identidade. |
| **Sistema novo** | Siga o processo abaixo. |

## 5. Repertório: referências de verdade

- **Quantidade:** pesquise de 5 a 7 referências publicadas, cada uma com um motivo diferente (tipografia, densidade, tratamento de dados, motion, tom).
- **Onde procurar:**
  - Mobbin, para telas e fluxos reais;
  - Component Gallery, para comparar o mesmo componente em dezenas de sistemas;
  - os sistemas grandes: Carbon, Material, HIG, Atlassian, Polaris, Primer, Geist.
- **Registre o motivo** de cada referência, não só o link. "Deixa bonito" não é motivo.

## 6. Escolher o mundo visual

1. **Mecanismo.** Escreva numa frase o mecanismo único do produto, a cena real do público e o que a primeira superfície precisa provar.
2. **O sulco.** Nomeie o que a categoria sempre entrega e o oposto previsível dela. Os dois ficam fora.
3. **Candidatos.** Liste 7 sistemas visuais, artefatos, lugares ou rituais que o público conhece de cor, ordenados por ressonância. Para cada um, escreva:
   - por que carrega o mecanismo;
   - como é: fundo, cores, vozes tipográficas e uma assinatura reconhecível.

   Inclua tradições gráficas (sinalização, notação, publicações, programas de identidade). Pergunte também como o produto seria como objeto físico, ou antes da web.
4. **Diversidade.** Cubra pelo menos 3 famílias materiais. Se mais de 3 candidatos são da mesma família, a busca parou cedo.
5. **Sem fantasia.** Em Operate e Read, nunca tire o mundo das ferramentas que o público opera (terminal, painel de instrumentos). Isso vira fantasia.
6. **O que o mundo empresta ao produto:** só tipo, paleta, densidade e um movimento-assinatura nomeado (ex.: saúde de serviços desenhada como mapa de metrô). Navegação e controles seguem os padrões da plataforma.
7. **Afirmações verdadeiras.** Uma direção só vale se tudo que ela mostra for verdade.
8. **Saída quieta.** Ofereça sempre uma: o padrão da categoria feito com seriedade, sem recomendá-la.

## 7. Três direções, o usuário escolhe

- **Variar a estrutura:** as três direções diferem no que lidera, na topologia, na densidade e na hierarquia, não são variações de cor. Uma direção só convida a carimbar a aprovação.
- **Formato de cada direção:**
  - um nome de 1 a 2 palavras;
  - um manifesto curto: espaço e forma, cor e material, escala e ritmo, composição e hierarquia;
  - 4 a 6 cores nomeadas com hex;
  - fontes e o papel de cada uma;
  - o conceito de layout em uma frase, com um wireframe ASCII.
- **Recomende, mas a escolha é do usuário.** Aceite respostas fora das opções e trate cada rejeição como critério novo.

## 8. Contrato de direção (antes do código)

Seis blocos, cerca de 150 palavras, salvos em `DIRECTION-CONTRACT.md`:

| Bloco | Conteúdo |
|---|---|
| **TESE** | A ideia que o sistema possui e o arranjo padrão que ele recusa |
| **MUNDO** | A paleta e a linguagem de componentes, reconhecíveis mesmo sem conteúdo |
| **HISTÓRIA** | O que a pessoa entende, acredita e faz |
| **PRIMEIRA TELA** | A composição exata e onde fica a ação primária |
| **FORMA** | A forma escolhida |
| **ACABAMENTO** | Termina com crítica, polimento e DESIGN.md |

- **Clima não é decisão:** se um bloco soa como "clima", a direção ainda não foi decidida.
- **Teste de memória:** quem viu uma tela descreveria o quê, uma hora depois?
- **Teste do pedido vizinho:** um pedido parecido chegaria ao mesmo resultado? Então aquilo é padrão, não escolha. Revise e diga o que mudou.

## 9. O pedido vence

Se o usuário fixou estética, fonte, paleta ou era, honre, mesmo que esteja na lista de vícios. Redirecionar para o seu gosto é falha.
