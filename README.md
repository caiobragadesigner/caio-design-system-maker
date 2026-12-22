# caio-design-system-maker

Skills, referências e método para fazer design com IA sem cair no "design by Claude".

A IA não substitui o critério, ela acelera a execução. A diferença está em três coisas:

- **Bagagem de UX**, para contextualizar e enquadrar as decisões além de uma UI bonita.
- **Referências e repertório**, porque o modelo executa melhor a sua direção do que inventa a dele.
- **Skills refinadas**, que você melhora a cada projeto.

No fim, o polimento continua dependendo de um designer crítico.

---

## Skills

### Feitas aqui

| Skill | O que faz |
|---|---|
| **[caio-design-system-maker](skills/caio-design-system-maker/)** | A principal. Um método em 7 etapas para criar, auditar e documentar design systems: descoberta, direção, fundações, tokens, componentes (com gráficos, tabelas e motion), crítica e documentação para pessoas e para IA (`DESIGN.md`, `AGENTS.md` e um arquivo por componente). Inclui um script que mede contraste e acha cor solta no código. Junta as boas práticas de Apple HIG, Material 3, Carbon, Atlassian, Polaris, impeccable e Emil Kowalski numa skill só, com uma lista explícita dos vícios do "design feito por IA". Créditos em [NOTICE.md](NOTICE.md). |
| [site-institucional-premium](skills/site-institucional-premium/) | Método completo para criar ou refazer sites institucionais premium: investigação do site atual, pesquisa de referências, direções, construção, auditoria e publicação. Inclui modelos de documento (`PRODUCT`, `DESIGN`, `DIRECTION-CONTRACT`, `HANDOFF`) e código base em Astro. |

### De terceiros (recomendadas)

Serviram de base para a skill principal e valem por si. Ficam só com o link, sem cópia: cada uma tem dono, licença e atualizações próprias.

| Skill | Autor | Para quê | Link |
|---|---|---|---|
| **impeccable** | Paul Bakaus | Design, crítica, auditoria e polimento de frontend, com comandos como `critique`, `audit`, `polish`, `typeset`, `layout` e `bolder`. É a mais completa para sair do visual genérico. | [github.com/pbakaus/impeccable](https://github.com/pbakaus/impeccable) · [impeccable.style](https://impeccable.style) |
| **emil-design-eng** | Emil Kowalski | Filosofia de design engineering: microinterações, estados de hover e press, timing e animação. | [github.com/emilkowalski/skills](https://github.com/emilkowalski/skills) |
| **apple-design** | Emil Kowalski | Human Interface Guidelines da Apple traduzidas para CSS, com todos os números. | [github.com/emilkowalski/skills](https://github.com/emilkowalski/skills) |
| **choreograph** | Emil Kowalski | Coordenação de várias animações juntas: stagger, sequência e entradas. | [github.com/emilkowalski/skills](https://github.com/emilkowalski/skills) |
| **canvas-design**, **theme-factory**, **frontend-design** | Anthropic | Peças visuais estáticas, temas e frontends com direção. | [github.com/anthropics/skills](https://github.com/anthropics/skills) |
| **figma-use**, **figma-generate-library** e outras | Figma | Criar e editar no Figma via MCP, incluindo um design system completo com variáveis. | Plugin oficial do Figma para Claude Code |

### Como instalar

Skills ficam em `~/.claude/skills/<nome>/SKILL.md`:

```bash
git clone https://github.com/caiobragadesigner/caio-design-system-maker.git
cp -R caio-design-system-maker/skills/* ~/.claude/skills/
```

Depois é só pedir, por exemplo: "cria um design system pra esse produto", "monta os tokens", "faz um dashboard com essas métricas" ou "critica essa tela". Há prompts prontos em [11-prompts.md](skills/caio-design-system-maker/references/11-prompts.md).

Para as de terceiros, siga o README de cada repositório.

---

## Referências

### Design systems bem documentados

- [IBM Carbon](https://carbondesignsystem.com): o melhor para dados, com guideline completo de gráficos e tabelas
- [Atlassian Design System](https://atlassian.design)
- [Shopify Polaris](https://polaris.shopify.com)
- [GitHub Primer](https://primer.style)
- [Vercel Geist](https://vercel.com/geist): enxuto e com personalidade
- [Material 3](https://m3.material.io)
- [Lume](https://lumeui.dev): referência de documentação feita também para IA, com `llms.txt`, `AGENTS.md` e regras contra invenção
- [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines)

### Gráficos e tabelas

- [Carbon: data visualization](https://carbondesignsystem.com/data-visualization/getting-started/)
- [FT Visual Vocabulary](https://github.com/Financial-Times/chart-doctor/tree/main/visual-vocabulary): qual gráfico usar para cada relação nos dados
- [Blog do Datawrapper](https://www.datawrapper.de/blog): cor, legenda e tabela
- [Our World in Data](https://ourworldindata.org): gráfico denso que continua legível

### Repertório de padrões

- [Mobbin](https://mobbin.com): telas e fluxos reais de apps
- [Component Gallery](https://component.gallery): o mesmo componente comparado entre dezenas de design systems

---

## Como fugir do "design by Claude"

O visual padrão é fácil de reconhecer:

- Inter ou fonte de sistema, com gradiente roxo ou azul
- Cards arredondados com sombra suave, tudo com o mesmo peso
- Hero centralizado e um ícone genérico em cada bloco
- Cara de shadcn sem customização
- Hierarquia plana, em que tudo parece importante

O que tira desse padrão:

1. Decidir tipografia e escala antes de qualquer tela.
2. Dar de 3 a 5 referências concretas, dizendo o motivo de cada uma.
3. Definir a densidade: produto de dados é denso, landing page respira.
4. Iterar com crítica específica ("esse título compete com o número principal") em vez de "melhora".

---

## Licença

O conteúdo próprio deste repositório está sob [MIT](LICENSE). Adaptações de obras de terceiros estão creditadas em [NOTICE.md](NOTICE.md), e as obras originais seguem as licenças dos respectivos repositórios.
