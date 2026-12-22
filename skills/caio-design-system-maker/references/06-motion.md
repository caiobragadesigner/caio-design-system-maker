# 06 · Motion e interação

Motion é parte do sistema, não enfeite. Ele entra como tokens, regras de uso e uma tese por produto.

Fontes: Emil Kowalski (emil-design-eng, choreograph), impeccable/animate (Paul Bakaus) e Material 3. Tudo foi reescrito; os números são os das fontes.

## 1. Decidir se anima

Comece pela frequência de uso:

| Frequência | Exemplos | Decisão |
|---|---|---|
| 100+ vezes por dia | atalho de teclado, paleta de comandos | Não anima |
| Dezenas de vezes por dia | hover, navegar numa lista | Tira ou reduz muito |
| Ocasional | modal, drawer, toast | Animação padrão |
| Rara ou primeira vez | onboarding, celebração | Cabe encantar |

- **Teclado:** ação disparada pelo teclado nunca anima.
- **Motivo:** toda animação responde "por que isso se mexe?". Motivos válidos:
  - feedback de ação;
  - mudança de estado;
  - coerência espacial, como sair pelo lado por onde entrou;
  - explicar um recurso;
  - evitar aparição brusca;
  - guiar a atenção num momento importante;
  - dar corpo ao mundo visual.
- **Tese de motion:** escreva-a antes de codar, com quatro partes:
  - o momento focal, se houver;
  - o que precisa de continuidade;
  - quais controles precisam de feedback;
  - o orçamento de efeitos caros.
- **Modo da tela:** em telas de persuadir, motion pode carregar a voz da marca, com uma sequência focal ensaiada. Em telas de operar ou ler, serve só a feedback e continuidade.
- **Teste:** se tirar a animação não faz perder sentido nem caráter, ela sai.

## 2. Tokens

### Curvas

```css
--ease-out:    cubic-bezier(0.23, 1, 0.32, 1);    /* entrar, sair, interação de UI */
--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);   /* mover ou transformar na tela */
--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);    /* sheet e drawer, sensação de iOS */
--ease-arrive: cubic-bezier(0.16, 1, 0.3, 1);     /* chegada confiante, momento focal */
```

Qual usar:

| Situação | Curva |
|---|---|
| Entra ou sai | ease-out |
| Move na tela | ease-in-out |
| Hover e cor | `ease` |
| Movimento constante | `linear` |
| Na dúvida | ease-out |

**Nunca use ease-in em UI:** ele demora justo quando o olho está atento.

### Durações

| Token | Valor | Uso |
|---|---|---|
| `--dur-instant` | 0ms | Teclado, alta frequência, vizinhos de tooltip já aberto |
| `--dur-press` | 160ms | Press de botão (faixa 100–160ms) |
| `--dur-tooltip` | 125ms | Tooltip, popover pequeno (125–200ms) |
| `--dur-fast` | 200ms | Dropdown, select (150–250ms), troca de estado |
| `--dur-overlay-in` / `--dur-overlay-out` | 250ms / 200ms | Modal, overlay |
| `--dur-sheet` | 400–500ms | Drawer, sheet, toast |
| `--dur-hero` | 600ms | Entrada focal de marketing (500–800ms) |
| `--stagger-ui` | 30–80ms | Grupo termina em até ~300ms |
| `--stagger-hero` | 100–150ms | Sobre entradas de 0.5–0.6s |

- **Regra geral:** UI fica abaixo de 300ms. Exceções: modal, drawer, sheet e toast.
- **Saída e entrada:** a saída é mais rápida que a entrada.
- **Springs:** `{ type: "spring", duration: 0.5, bounce: 0.2 }`, com bounce entre 0.1 e 0.3. Use em drag, em gestos interrompíveis e em elementos vivos.
- **Um lugar só:** defina as curvas num lugar único (custom property ou `MotionConfig`), para tudo falar a mesma língua.

## 3. Microinterações

- **Press:** `:active { transform: scale(0.97) }` com `transition: transform 160ms var(--ease-out)`. A faixa é de 0.95 a 0.98 em tudo que é clicável.
- **Escala de entrada:** nunca entre de `scale(0)`. Parta de 0.9–0.95 com `opacity: 0`.
- **Hover:**
  - só dentro de `@media (hover: hover) and (pointer: fine)`;
  - o elemento não se desloca. Quem sobe é um filho (`.card:hover .card-surface { transform: translateY(-2px) }`), senão ele foge do cursor e pisca.
- **Focus:** o anel aparece na hora, sem transição, e é sempre visível.
- **Tooltip:**
  - atraso só na primeira aparição;
  - com um aberto, os vizinhos abrem instantâneos;
  - anima `transform` e `opacity` em 125ms ease-out, partindo de `scale(0.97)`.
- **Popover:** cresce do gatilho (`transform-origin` no ponto de âncora). O `center` está errado em quase todo popover; só o modal fica centrado.
- **Drag:**
  - velocidade = distância ÷ tempo; acima de ~0.11, dispensa mesmo sem passar do limite;
  - além do limite, atrito em vez de parada seca;
  - capture o ponteiro e ignore toques extras.
- **Transição ou keyframe:** transição pode ser interrompida, keyframe recomeça. O que dispara em sequência rápida (toast, toggle) usa transição. Para entrada sem JS, use `@starting-style`.
- **Assimetria:** lento onde o usuário decide, rápido onde o sistema responde. Exemplo, segurar para apagar: 2s linear enquanto pressiona, 200ms ease-out ao soltar.

## 4. Coreografia de grupos

**Regras fixas**
1. Uma entrada por container. Se o painel desliza, o conteúdo vem junto, sem stagger nos filhos.
2. Sem stagger em menu, dropdown, aba e paleta de comandos.
3. Stagger nunca uniforme: os intervalos encolhem ao longo do grupo (120ms, depois 80ms).
4. A coreografia não bloqueia: o que está visível já é clicável.
5. A sequência aguenta interrupção e redisparo.

**Papéis**

| Papel | Comportamento | Exemplo |
|---|---|---|
| Lead | Começa primeiro, anda mais | 12px em 600ms |
| Support | Segue com menos deslocamento | 8px e 6px em 500ms, aos 80ms e 140ms |
| Decoration | Só fade, ou nada | Fade de 400ms |
| Static | Não anima | Containers cujo conteúdo anima |

Se dois elementos querem ser lead, o problema é de hierarquia, e motion não resolve.

**Quatro relações entre dois elementos**
- **Juntos:** o padrão.
- **Sobreposição (stagger):** a ordem tem sentido.
- **Sequência:** só quando mostrar os dois juntos quebra. O segundo começa antes do primeiro terminar.
- **Carregar:** anima o pai e os filhos vêm junto.

**Outras regras**
- A ordem segue importância, não DOM.
- A direção segue a leitura, ou parte do ponto de interação.
- Lista longa: stagger só nos ~5 primeiros.
- Trocar de view no mesmo container é crossfade, não espera.
- Quem sai libera o espaço na hora: os vizinhos fecham o buraco durante a saída.
- Uma família de timing por componente.
- A duração é proporcional à distância: `clamp(0.15s, Δaltura/500, 0.27s)`.
- Avançar empurra para a esquerda e voltar empurra para a direita. A saída espelha a entrada, sem stagger reverso.

## 5. Acessibilidade e performance

- **Reduced motion** significa menos, não zero:
  - tira deslocamento e mantém opacidade e cor que explicam;
  - em grupos, todos aparecem juntos e sem delay;
  - o feedback de ação continua.
- **Loops:** os não essenciais param fora da tela.
- **O que animar:** só `transform` e `opacity`. Nunca `height`, `width`, `top`, `margin` nem `transition: all`.
- **Custos:** blur abaixo de 20px. `will-change` só durante a animação.
- **CSS ou JS:** CSS para o que é predefinido, porque roda no compositor. JS ou WAAPI para o que é dinâmico.
- **Conteúdo visível por padrão:** script que falha não pode esconder a página.

## 6. Acabamento

- **Crossfade:** se parece dois objetos, `filter: blur(2px)` durante a troca resolve.
- **Deslocar pela própria altura:** `translateY(100%)`.
- **`clip-path: inset()`:** serve para abas com troca de cor perfeita, reveal de imagem e slider de comparação.
- **Stagger em CSS:** `animation-fill-mode: both`, senão o item pisca no estado final.
- **Toasts:** pausar o timer com a aba oculta.
- **Spinner:** mais rápido parece carregar mais rápido.
- **Revisão:** no dia seguinte, em câmera lenta (2 a 5×), imaginando o 50º uso do dia.

## 7. Erros típicos de IA ao animar

- `delay: i * 0.1` em todos os filhos.
- Painel que entra e ainda faz stagger no conteúdo.
- `transition: all 300ms`.
- Entrar de `scale(0)`, ou usar ease-in.
- Popover crescendo do centro.
- Animar teclado e itens de alta frequência.
- Hover sem media query, ou card inteiro subindo.
- Keyframe em algo disparado repetidamente.
- Fade-and-rise em toda seção, parallax por reflexo, bounce sem motivo.
- Reduced motion inexistente, ou que corta tudo.
- Conteúdo escondido à espera de JS.
