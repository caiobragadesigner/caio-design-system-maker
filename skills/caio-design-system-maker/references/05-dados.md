# 05 · Dados: gráficos e tabelas

Dados são onde o design genérico mais aparece: número grande com gradiente, sparkline decorativa, pizza com oito fatias. Aqui, cada escolha parte da pergunta que o dado responde.

Fontes: FT Visual Vocabulary (Financial Times), IBM Carbon (data visualization e data table), Polaris e impeccable. Tudo foi reescrito; os números são os das fontes.

## 1. Escolher o gráfico pela relação

Primeiro pergunte qual relação você quer mostrar. Só depois escolha o tipo.

| Relação | Quando | Gráficos sugeridos |
|---|---|---|
| **Desvio** | Acima ou abaixo de uma referência (zero, meta, média) | barra divergente, linha de superávit/déficit |
| **Correlação** | Relação entre variáveis (deixe claro que não é causa) | dispersão, linha + coluna, bolhas, heatmap XY |
| **Ranking** | A posição importa mais que o valor | barra ordenada, lollipop, slope, dot strip |
| **Distribuição** | Frequência e forma do conjunto | histograma, boxplot, violino, barcode |
| **Mudança no tempo** | Tendência; o período dá contexto | linha, coluna, área, slope, fan chart (projeção), heatmap de calendário |
| **Magnitude** | Comparar tamanhos, de preferência contagens | barra, coluna, coluna pareada, lollipop |
| **Parte-todo** | Como o todo se divide | barra empilhada proporcional, treemap, cascata, rosca (poucas fatias) |
| **Espacial** | Só quando o lugar é o principal | coropleto (taxa), símbolo proporcional (contagem) |
| **Fluxo** | Volume entre estados ou lugares | Sankey, cascata, chord |

- **Parte-todo:** se só o tamanho de cada parte importa, um gráfico de magnitude lê melhor que pizza.
- **Barra ou coluna:** na dúvida entre as duas, prefira barra horizontal quando os rótulos são longos.

## 2. Regras de gráfico

### Título e rótulos
- **O título diz o achado**, não o tema: "Vendas caíram 12% após março", e não "Vendas por mês".
- **Rótulo direto** no lugar da legenda, sempre que couber.
- **Legenda dispensada** com uma categoria só.
- **Fatias muito pequenas** de pizza e rosca: abaixo de 3° usam chamada (callout). Abaixo de 1° não aparecem, e o dado precisa estar numa tabela.

### Eixos
- **Barras e áreas** começam em zero. Linha e dispersão podem começar acima, para mostrar tendência.
- **Lacunas:** nunca interpole períodos sem dados; rotule o começo e o fim da lacuna.
- **Ticks em série temporal:** não mude o intervalo para caber os dados. Para comprimir, use quebra de eixo, uma linha senoidal de 16px.
- **Viradas de período:** quando a série vira o dia, o mês ou o ano, o rótulo vai em semibold.
- **Datas e números** no formato do locale do usuário.

### Cor
- **Categórica:**
  - para categorias sem relação entre si;
  - aplique as cores numa ordem fixa, montada para que vizinhas contrastem (o Carbon usa 14);
  - para 4 categorias, um grupo pronto já testado.
- **Sequencial:**
  - um matiz só, de 10 passos;
  - no tema claro, o tom mais escuro é o maior valor; no escuro, o mais claro.
- **Divergente:**
  - dois matizes, com o centro claro;
  - quente e frio só para dado com ideia de temperatura;
  - para desempenho e variação, use um par neutro (ex.: roxo e verde-azulado).
- **Alerta:** cores com significado fixo (erro, aviso sério, aviso, ok), que nunca são reaproveitadas como categoria.
- **Gradientes:** evite. Gradiente não substitui a paleta sequencial.
- **Cor nunca sozinha:** some forma, padrão, rótulo ou lightness.
- **Contraste:** cada cor de série com 3:1 contra o fundo, nos dois temas.

### Legenda
- **Posição:** embaixo por padrão; em cima quando falta espaço, como em dashboard.
- **Hover** num item apaga as outras séries a 30% de opacidade. **Clique** isola a série.
- **Altura:** no máximo 2 linhas; expandida, não passa de 30% da altura do gráfico.
- **No mobile:** um botão abre a lista de séries com toggles.

### Tooltip
Repete os valores dos dois eixos e os detalhes que importam, com o mesmo formato de número da tabela.

### Acessibilidade
- **Tabela equivalente:** todo gráfico tem uma, ou uma alternativa textual com o achado principal.
- **Teclado:** pontos interativos alcançáveis pelo teclado, com foco visível.
- **Movimento:** respeitar reduced motion nas transições entre estados.
- **Troca de estado:** ao mudar o estado, transforme um gráfico no outro em vez de substituir.

### Não usar como enfeite
- Sparkline, anel de progresso ou retângulo com sombra no lugar de conteúdo real.
- O template "número grande, rótulo pequeno, stats de apoio e gradiente".
- Monospace como fantasia de "técnico" quando não é código nem medida.

## 3. Tabelas

### Densidade

Use uma altura só por tabela. O cabeçalho tem a altura da linha.

| Tamanho | Altura | Uso |
|---|---|---|
| xs | 24px | telas muito densas |
| sm | 32px | interfaces compactas |
| md | 40px | padrão |
| lg | 48px | layouts espaçosos |
| xl | 64px | linha com duas linhas de texto |

### Tipografia e medidas
- **Tamanhos:** título da tabela em 20px regular; cabeçalho em 14px semibold; células em 14px regular.
- **Padding entre colunas:** 16px.
- **Números:**
  - alinhados à direita (prática comum, não regra do Carbon);
  - com `tabular-nums`;
  - mesma casa decimal na coluna;
  - unidade no cabeçalho, não em cada célula.
- **Texto** alinhado à esquerda, e o cabeçalho alinha com o conteúdo da coluna.
- **Títulos de coluna** de 1 ou 2 palavras, em sentence case. Os longos quebram em duas linhas e truncam, com tooltip.

### Comportamento
- **Ordenação:**
  - três estados: sem ordem, crescente e decrescente;
  - só a coluna ordenada mostra o ícone;
  - nas outras, a seta aparece no hover.
- **Seleção:**
  - múltipla com checkbox por linha, e o do cabeçalho tem estado indeterminado;
  - única com radio na primeira coluna.
- **Ações em lote:** com itens selecionados, uma barra aparece no topo e as ações de cada linha ficam desativadas.
- **Toolbar:** só ações globais (filtro, exportar, configurar), até 5. O resto vai para um menu.
- **Ações por linha:** menos de 3, botões de ícone; 3 ou mais, menu overflow.
- **Paginação** embaixo, com a altura da linha. Para dezenas de milhares de linhas, virtual scroll.
- **Hover de linha** ligado; zebra opcional.
- **Carregando:** skeleton.
- **Largura:** a maior possível, sem tabela aninhada.
- **Vazio** ocupa o corpo inteiro da tabela. "Nenhum resultado no filtro" tem texto diferente de "ainda não há itens" e oferece limpar o filtro.
- **No mobile:** a tabela vira lista de cartões (`display: block` com `data-label`), ou mantém as colunas-chave com rolagem horizontal contida.

## 4. Dashboards e relatórios (incluindo PDF)

- **Uma pergunta por bloco.** O título de cada gráfico diz o achado.
- **Hierarquia:** o número principal lidera, mas com contexto (comparação, período, meta), não sozinho com um gradiente.
- **Cor:** a contida é o piso. Uma cor de categoria pode carregar o relatório inteiro.
- **Escalas compartilhadas** entre gráficos que se comparam.
- **Impressão e PDF:**
  - paleta com contraste suficiente em papel;
  - padrões além da cor;
  - legendas diretas;
  - nada que dependa de hover;
  - números das tabelas com a mesma formatação dos gráficos.
