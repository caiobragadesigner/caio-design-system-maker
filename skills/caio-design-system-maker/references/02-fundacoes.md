# 02 · Fundações

Tipografia, cor, espaço, densidade, forma e elevação. É a base que todo componente herda. Os números de Apple e Material estão em [09-numeros.md](09-numeros.md).

Fontes: impeccable (typeset, colorize, layout, craft-floor, operate), apple-design (Emil Kowalski), Material 3, frontend-design e theme-factory (Anthropic). Tudo foi reescrito.

## 1. Tipografia

### Estrutura
- **Declare antes de desenhar:** papéis, contraste entre papéis, medida, densidade e faces autorizadas.
- **Mínimo de papéis e famílias** que deixe a hierarquia inconfundível.
  - Em produto, uma família costuma bastar.
  - Uma segunda família só entra se tiver um papel que só ela cumpre, e deve ser bem diferente da primeira.
- **Hierarquia** por tamanho, peso, espaço e cor juntos. Não peça ao tamanho que faça tudo.
- **Tokens por propósito**, não por valor: `display`, `headline`, `title`, `body`, `label`. Essa é a mesma anatomia do Material 3.

### Números
| Regra | Valor |
|---|---|
| Corpo na web | piso de 16px / 1rem (14px só para texto realmente secundário) |
| Input no mobile | ≥16px (o iOS dá zoom forçado abaixo disso) |
| Medida de prosa | 65–75ch (aceitável 45–75); tabelas podem passar de 120ch |
| Display | no máximo 6rem; tracking mínimo de −0.04em |
| Escala em produto | razão de 1.125–1.2, fixa em rem, nunca fluida |
| Escala em marketing | pode ser fluida com `clamp()` |
| Ampliação | o layout aguenta 200% |

### Ajuste fino
- **Line-height** cresce com a medida: linha mais larga pede mais entrelinha. Referência da Apple: Body 17/22 ≈ 1.29. Para títulos, menos.
- **Tracking** fecha conforme o texto cresce. A referência de direção é a SF Pro: 17pt −26, 28pt +14 (em 1/1000 em).
- **Texto claro sobre escuro:** um pouco mais de entrelinha e tracking, e às vezes um degrau a mais de peso.
- **Parágrafos:** espaço entre eles ou recuo de primeira linha, nunca os dois.
- **Quebra de linha:** `text-wrap: balance` em títulos e `text-wrap: pretty` no corpo.
- **Números:** `font-variant-numeric: tabular-nums` em dados, tabelas e preços.
- **Carregamento:** só os pesos usados, com fallback métrico compatível e sem texto invisível.
- **Pesos finos:** evite Thin, Light e Ultralight em tamanho pequeno.

### Escolha de face
- **Escolha pelo assunto e para este projeto**, não pela fonte que você usaria em qualquer um.
- **Defaults de treino:** Inter como display, Space Grotesk, DM Sans, Plus Jakarta, Outfit, Fraunces, Playfair, Cormorant, IBM Plex e Space Mono são sinais de que a busca parou cedo. Usar uma delas exige um motivo que nenhuma outra satisfaça. "Livro pede serifa" e "tech pede mono" não são motivo.
- **Produto e documentação:** em Operate e Read, a fonte de sistema e faces de trabalho bem afinadas servem.

## 2. Cor

### Estratégia primeiro
Escolha uma de quatro:

| Estratégia | Como é | Onde costuma servir |
|---|---|---|
| **Contida** | neutros tingidos e 1 acento | Produto (é o piso de Operate) |
| **Comprometida** | uma cor saturada cobre 30–60% da superfície | Marca, marketing, shells de produto |
| **Paleta cheia** | 3–4 papéis nomeados | Ilustração, produtos expressivos |
| **Encharcada** | a superfície é a cor | Peças de campanha |

A cor se compromete em escala de região, não em acentos espalhados sobre fundo neutro.

### Papéis, não swatches
Organize em dois níveis, como o Material e o Atlassian:
- **Primitivos:** rampas tonais por matiz.
- **Semânticos:**
  - canvas e superfícies (com níveis de container);
  - texto primário e secundário;
  - ação, foco e seleção;
  - borda;
  - sucesso, aviso, erro e info;
  - categorias de dados.

Cada papel de fundo tem o seu par "on" (texto e ícone em cima). Trocar de tema remapeia só os semânticos.

### Regras
- **OKLCH** para paleta nova na web. O matiz vem do significado do produto, nunca da associação padrão da categoria.
- **Rampas** de 8 a 13 passos no mesmo matiz, variando a lightness (de ~15% a ~95%) e reduzindo o chroma perto do branco e do preto.
- **A cor da ação primária** não se gasta em decoração.
- **Inativo** nunca ganha acento saturado.
- **Texto secundário sobre fundo colorido** deriva do matiz do fundo, nunca de cinza lavado.
- **Cores explícitas** em vez de cadeias de overlays translúcidos, que tornam o contraste imprevisível.
- **Uma cor, um significado**, sempre o mesmo. Respeite convenções do domínio (vermelho e verde em finanças, por exemplo).
- **A cor nunca carrega sozinha** estado ou informação: some forma, ícone, rótulo ou padrão.

### Contraste
| Elemento | Mínimo |
|---|---|
| Corpo e placeholder | 4.5:1 |
| Texto grande (≥18pt ou negrito ≥14pt) | 3:1 |
| Controles, ícones, anel de foco | 3:1 |
| Mirar em texto pequeno e cor de marca | 7:1 |

Verifique hover, desabilitado, texto sobre imagem, overlays e os dois temas.

### Claro e escuro
- **A cena decide.** Escreva uma frase sobre a cena física (quem usa, onde, sob que luz) e deixe que ela decida o tema padrão. Nunca escolha pela categoria.
- **Dark mode é composto à parte:** superfícies sobem de tom com a elevação, o fundo fica apagado, sem branco puro de texto em área grande e sem inversão mecânica.
- **Cada cor funciona** em claro, escuro e contraste aumentado (`prefers-contrast: more`).

## 3. Espaço, grid e densidade

- **Escala de espaçamento com base 4:** 4, 8, 12, 16, 24, 32, 48, 64, 96. A base 4 dá os degraus intermediários que uma escala só de 8 perde.
- **Tese espacial** antes de mover caixas: o caminho principal, o que agrupa, o que separa, quem lidera.
- **Agrupe por proximidade** antes de usar container ou borda.
- **Ritmo** vem do contraste entre intervalos apertados e generosos. Um valor repetido em tudo dá peso igual a tudo.
- **Títulos:** mais espaço acima do que abaixo.
- **`gap`** para o ritmo entre irmãos.
- **Responsivo é estrutural:** reordenar, colapsar, refluir. A ordem do DOM e do foco é a ordem visual.
- **Breakpoints guiados pelo conteúdo.** 3 costumam bastar. A referência do Material 3 está em [09-numeros.md](09-numeros.md).
- **Densidade proporcional** à frequência de uso e à complexidade da decisão. Produto pode ser denso; marketing respira. Ofereça densidades (compacta, padrão, confortável) quando houver tabelas.
- **Alvos de toque:** ideal de 44×44 (Apple) ou 48×48 (Material), mínimo WCAG de 24×24 CSS px.
- **Teste do olho semicerrado:** com o detalhe borrado, primário, secundário e grupos aparecem em ordem?

## 4. Forma e elevação

- **Escala de raio** com poucos degraus e papel claro: nenhum, pequeno, médio, grande e cheio (pílula). O Material 3 dá uma escala completa de referência. O raio interno é igual ao raio externo menos o padding.
- **Filosofia de profundidade:** declare se o sistema é plano, em camadas ou elevado. Se não há sombra, diga como a profundidade aparece (camadas tonais, como no Material 3).
- **Regra útil:** plano em repouso, sombra só como resposta a estado (hover, arrasto, overlay).
- **Sombra** tem offset e blur suave. Halo colorido sem offset é decoração. Sombra dura sem blur só num mundo de fato neobrutalista.
- **Vidro e blur** só como efeito com função, nunca como decoração.
- **Proibido:** barra colorida num só lado de caixa arredondada (use borda completa, tint ou ícone), card dentro de card, máscara geométrica imitando recorte orgânico de foto.
- **Ícones** de uma família só, com traço do mesmo peso do texto vizinho, centralização ótica e SVG. Nunca emoji nem glifo unicode.

## 5. Tema coerente (resumo de uma página)

Antes de expandir em tokens, o sistema cabe em:
- um nome evocativo e uma frase de clima;
- 4 a 6 cores com papel declarado (fundo, acento primário, acento secundário, escuro para texto);
- fonte de título e fonte de corpo, com o papel de cada uma;
- "melhor uso": os contextos em que o tema faz sentido.

Mostre ao usuário e só depois expanda.
