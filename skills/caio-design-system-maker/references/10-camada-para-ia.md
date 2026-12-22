# 10 · Camada para IA

Quem mais vai consumir o sistema depois de pronto é outro agente. Sem instrução, ele preenche cada lacuna com algo plausível: uma variante que não existe, um hex parecido, um ícone inventado. Esta etapa fecha essas portas.

Fontes: documentação para IAs do Lume Design System (Jonathan Navarro) e a prática do Caio. Texto próprio.

## 1. Usar um sistema que já existe

Quando o pedido é uma tela ou um componente dentro de um sistema pronto, não crie identidade. Siga esta ordem:

1. **Ache a fonte.** `AGENTS.md`, `llms.txt`, `DESIGN.md`, tokens, pasta de componentes, Storybook ou Figma. Se código e documentação divergem, vale o código, e a divergência entra no relato.
2. **Faça o inventário** do que a tela precisa: para cada parte, o componente, a variante e o arquivo onde ela está definida. Parte sem arquivo é lacuna.
3. **Comece pelo padrão de tela**, se houver (listagem, formulário, configurações), e só depois desça aos componentes.
4. **Trate o catálogo como fechado.** Classe, prop, variante, tamanho, ícone e token só valem se você os viu no código ou na documentação desta versão. Lembrar de uma versão antiga da biblioteca não conta.
5. **Resolva cada lacuna nesta ordem:**
   - compor com o que existe;
   - usar o mais próximo e avisar;
   - propor uma extensão, com nome e motivo, e esperar o ok antes de colocá-la no sistema.
6. **Confira** com `scripts/verificar-sistema.mjs` e com as seções de uso e acessibilidade de cada componente usado.

No relato, liste as lacunas e a escolha feita em cada uma. Lacuna escondida vira dívida no sistema.

## 2. O que entregar

| Arquivo | Papel | Quando |
|---|---|---|
| `AGENTS.md` | Regras curtas, sempre no contexto do agente. Modelo em `assets/AGENTS-modelo.md` | Sempre |
| `docs/componentes/<nome>.md` | Contrato de cada componente. Modelo em `assets/COMPONENTE.md` | Sempre, para os componentes-base |
| `DESIGN.md` | Direção e porquês | Sempre |
| `docs/padroes/<nome>.md` | Telas recorrentes: quais componentes, em que ordem, com que estados | Quando um tipo de tela se repete |
| `llms.txt` | Índice com link e uma frase por arquivo | Quando a documentação é publicada na web |

- **`AGENTS.md` cabe em uma tela.** Ele é lido em toda tarefa, então guarda só o que vale sempre e aponta para o resto.
- **Já existe um `AGENTS.md` ou `CLAUDE.md`?** Acrescente uma seção e preserve o que está lá. No Claude Code, o `CLAUDE.md` pode importar o outro com uma linha `@AGENTS.md`.
- **Um arquivo por componente**, para o agente carregar só o que usa.

## 3. Como escrever para um agente

- **Regra verificável.** "Uma ação primária por tela" dá para conferir; "use com moderação" não dá.
- **Proibição com saída.** Junto do que não pode, diga o que fazer: "sem cor solta; use `var(--color-…)`; se faltar um papel, avise".
- **Código que roda.** O exemplo é copiado do sistema real, com import, e não um pseudocódigo.
- **Lista fechada e completa.** Escreva todas as variantes e tamanhos. Um "etc." é um convite a inventar.
- **Escolha rápida.** O erro mais comum é usar o componente certo no lugar errado. Resolva os pares que se confundem:

| Situação | Use | Em vez de |
|---|---|---|
| Efeito imediato, liga e desliga | Switch | Checkbox |
| Marcar agora e enviar depois | Checkbox | Switch |
| Poucas opções, sempre visíveis | Controle segmentado ou radio | Select |
| Confirmação que some sozinha | Toast | Alerta |
| Problema que a pessoa precisa resolver | Alerta junto do problema | Toast |
| Decisão que interrompe o fluxo | Modal | Drawer |
| Detalhe sem perder a página | Drawer | Modal |
| Espera com formato conhecido | Skeleton | Spinner |
| Ir para outro lugar | Link | Botão |

Inclua só as linhas dos componentes que o sistema tem.

## 4. Manter a verdade

- **Gere o que puder ser gerado.** Listas de tokens, ícones, props e contagens saem do código por script. Número digitado à mão em dois arquivos diverge na versão seguinte.
- **Mesma mudança, mesmo commit:** componente e o arquivo dele mudam juntos.
- **Diga a versão** no `AGENTS.md`. Se o sistema é publicado, aponte para o endereço com versão fixa.
- **Renomear quebra agentes.** Registre o nome antigo e o novo no changelog.

## 5. Teste do agente novo

Documentação para IA só está pronta depois de testada com uma IA sem contexto.

1. Abra uma sessão ou um subagente novo, só com o repositório. Não explique o sistema.
2. Faça três pedidos:
   - uma tela comum, coberta pela documentação;
   - um caso que pede escolha entre dois componentes parecidos;
   - algo que o sistema **não** tem.
3. Confira: algum token, variante, prop ou ícone inventado? A escolha foi a certa? No terceiro pedido, ele avisou da lacuna ou improvisou calado?
4. Para cada falha, corrija a documentação e repita com outra sessão nova. Corrigir só o resultado não ensina o próximo agente.

Se não der para rodar o teste, diga no relato que ele ficou pendente.
