# 08 · Crítica, auditoria e polimento

O ponto que separa "design by Claude" de design é a revisão crítica, com rubrica, olhando o render e não a intenção.

Fontes: impeccable (critique, critique-rubric, audit, polish, quieter, bolder, distill, delight, craft-floor, new-work), frontend-design (Anthropic) e as heurísticas de Nielsen. Tudo foi reescrito.

## 1. Primeiro, a especificidade

Antes de qualquer checklist, pergunte: a composição, a interação e a linguagem visual pertencem a *este* produto, ou qualquer produto da categoria usaria igual?

Julgue isso antes de rodar ferramenta automática, para não se ancorar no relatório dela.

## 2. Os vícios do design genérico de IA

São defaults, não proibições: o pedido do usuário pode reconquistá-los. Mas cair num deles com o eixo livre significa que você não estava decidindo. Reescreva o elemento em vez de suavizá-lo.

**Os quatro looks em que a IA converge**
1. Fundo creme quente (perto de #F4F1EA), serifa display de alto contraste e acento terracota (perto de #D97757).
2. Quase preto com um único acento neon (verde-ácido, vermelhão) e bordas brilhando.
3. Editorial de jornal: fios finos, itálico display, labels mono pequenos e espaçados.
4. Tinta chapada saturada, caixas pretas, sombra dura deslocada, display condensado pesado.

**O kit SaaS**
- Inter ou fonte de sistema com gradiente roxo ou azul.
- Cards iguais de ícone, título e texto; mesmo raio e mesma sombra `rgba(0,0,0,.1)` em tudo.
- Hero centralizado, ou hero dividido com fileira de badges.
- Template de métrica: número grande, label pequeno, stats de apoio e gradiente.
- shadcn sem customização.

**Cromo de template**
- Eyebrow em CAIXA ALTA espaçada acima do título. **Banido**, salvo pedido explícito.
- Numeração 01/02/03 sem sequência real.
- Metadados com ponto médio, "PALAVRA — fragmento", `→` no fim de todo link.
- Uma palavra do título em itálico ou em outra cor.
- Texto em gradiente, vidro e blur decorativos, barra colorida num só lado.
- Mono como fantasia de "técnico", emoji como ícone.
- Fade-and-slide em toda seção, hover em todo card.

**Em produto**
- Estranheza sem propósito: botão sobre-decorado, controles desencontrados, display font em label ou dado.
- Modal como primeira ideia.

**Autoteste:** alguém adivinharia a estética só pela categoria, ou pela categoria mais o que você evitou? Se sim, refaça.

## 3. Rubrica de crítica (Nielsen, 0 a 4 cada)

1. Visibilidade do status do sistema
2. Correspondência com o mundo real
3. Controle e liberdade
4. Consistência e padrões
5. Prevenção de erros
6. Reconhecer em vez de lembrar
7. Flexibilidade e eficiência
8. Estética minimalista
9. Recuperação de erros
10. Ajuda e documentação

O 4 é excelente de verdade, não "bom o bastante".

**Faixas sobre 40**

| Pontos | Faixa |
|---|---|
| 36–40 | Excelente |
| 28–35 | Bom |
| 20–27 | Aceitável |
| 12–19 | Ruim |
| 0–11 | Crítico |

Interfaces reais costumam ficar entre 20 e 32. Em landing page e portfólio, as heurísticas 7 e 10 podem ser `n/a`: dê o motivo em uma linha, renormalize o total e leia a faixa pela porcentagem (90%, 70%, 50%, 30%).

**Carga cognitiva**
- Itens a checar:
  - foco único;
  - blocos de até 4 itens;
  - agrupamento;
  - hierarquia;
  - uma decisão por vez;
  - até 4 opções visíveis;
  - memória de trabalho;
  - revelação progressiva.
- Falhas: 0–1 é baixa, 2–3 é moderada, 4 ou mais é crítica.
- Memória: até 4 itens está ok, 5–7 é limite, 8 ou mais é sobrecarga.
- Na prática: 1 ação primária, 1–2 secundárias e até 5 itens no topo da navegação.

**Personas (escolha 2 ou 3)**

| Persona | O que testa |
|---|---|
| **Alex**, power user | Tarefa central em menos de 60s, atalhos, ESC fecha |
| **Jordan**, primeira vez | Primeira ação clara em 5s, ícone com texto |
| **Sam**, acessibilidade | Só teclado, 4.5:1, zoom de 200% |
| **Riley**, testa limites | 0 e 1000 itens, refresh no meio, colar do Excel |
| **Casey**, mobile com uma mão | Zona do polegar, 3G, alvo de 44pt |

Qual combinação usar:

| Superfície | Personas |
|---|---|
| Dashboard | Alex e Sam |
| Landing | Jordan, Riley e Casey |
| Checkout | Casey, Riley e Jordan |
| Formulário longo | Jordan, Sam e Casey |

**Severidade**

| Nível | Significado |
|---|---|
| **P0** | Bloqueia a tarefa |
| **P1** | Dificuldade séria ou violação de WCAG AA; corrigir antes de lançar |
| **P2** | Incômodo com contorno |
| **P3** | Polimento |

Na dúvida, pergunte: "o usuário abriria chamado?" Se sim, é no mínimo P1.

**Formato do relatório**
- Impressão geral, com a maior oportunidade.
- 2 ou 3 acertos, com o porquê.
- 3 a 5 problemas prioritários, cada um com o quê, por que importa e a correção concreta.
- Red flags por persona.
- Observações menores.

**Como dar o feedback:** direto e específico ("o botão de enviar", não "alguns elementos"). Corte "considere explorar". Não amacie.

## 4. Auditoria (0 a 4 por dimensão, total sobre 20)

| Dimensão | O que checar |
|---|---|
| **Acessibilidade** | contraste; teclado e foco visível; HTML semântico e landmarks; alt; labels; live regions; skip link; nada só por cor; reduced motion intencional (não `0.01ms` global) |
| **Performance** | LCP < 2.5s, INP < 200ms, CLS < 0.1; animação a 60fps; só `transform` e `opacity`; `aspect-ratio` em imagem; imagens a 80–85% de qualidade |
| **Tema** | nenhuma cor fora dos tokens; dark mode completo; tokens que trocam com o tema |
| **Responsivo** | sem rolagem horizontal; aguenta texto ampliado; alvos ≥24×24 (ideal 44 ou 48) |
| **Integridade** | sem deriva do sistema, sem conteúdo enganoso, estrutura que não é intercambiável com outro produto |

**Faixas sobre 20**

| Pontos | Faixa |
|---|---|
| 18–20 | Excelente |
| 14–17 | Bom |
| 10–13 | Aceitável |
| 6–9 | Ruim |
| 0–5 | Crítico |

Agrupe os problemas sistêmicos (ex.: "cor fixa em mais de 15 componentes") e registre também os acertos.

## 5. Polimento

Polir é refinar, nunca redesenhar escondido. Se o conceito está errado, diga isso.

**Ordem de triagem**
1. Tarefa quebrada, perda de dados, estado enganoso, caminho inacessível.
2. Estados faltando.
3. Fluxo, hierarquia, responsividade e deriva do sistema.
4. Inconsistências visuais e de movimento.
5. Limpeza de código e de assets.

**Como classificar cada desvio antes de corrigir:**
- token faltando;
- implementação avulsa que deveria usar componente;
- desencontro conceitual com fluxos vizinhos;
- defeito local.

Corrija no nível mais estreito correto.

**Piso de qualidade, verificado no render**
- Contraste: corpo ≥4.5:1, texto grande ≥3:1.
- Tipo:
  - medida de 65–75ch;
  - display ≤6rem e tracking ≥−0.04em;
  - títulos balanceados;
  - degraus de tamanho óbvios.
- Espaço: grupos apertados, separação generosa, mais espaço acima do título.
- Estados completos e skeleton em conteúdo.
- Motion: um momento autoral; produto em 150–250ms; reduced motion de verdade.
- Superfícies do navegador tematizadas (seleção, caret, scrollbar, foco).
- Copy na língua do produto, sem lorem.
- Básicos: favicon, página 404 na voz do produto, imagem de compartilhamento 1200×630.
- Verificado em 390, 1024 e 1440px, claro e escuro, mouse, teclado e toque.

## 6. Calibrar intensidade

**Mais quieto**
- Saturação a 70–85%; o acento ocupa ~10% da tela.
- Pesos de 900 para 600 e de 700 para 500.
- Motion de 10–20px em vez de 40px, sem bounce.
- Quieto ainda tem ponto de vista: cinza no branco com uma sans num peso só é genérico, não quieto.

**Simplificar**
- 1–2 cores de marca mais neutros.
- 1 família, 3–4 tamanhos, 2–3 pesos.
- 1 ação primária.

**Mais ousado**
- Só no alvo nomeado.
- Amplifique o que o sistema já tem, sem cor nem fonte nova.
- Um movimento decisivo, com o entorno silenciado.
- **Teste do esqueleto:** sem o texto, a estrutura ainda diz o que a seção é?

**Encanto**
- Só nos momentos que merecem: primeiro uso, conclusão, recuperação.
- Nunca atrasa a tarefa.
- **Teste:** um produto vizinho não poderia usar o mesmo detalhe.

**Contenção (Chanel):** gaste a ousadia num lugar só e, antes de entregar, tire um acessório.

## 7. Revisar como designer

- Olhe screenshots reais em lote, nos tamanhos de entrega.
- Anote o que já tentou, para não repetir.
- Revise no dia seguinte, com olhos frescos.
- No refinamento, lapide o que existe em vez de acrescentar.
