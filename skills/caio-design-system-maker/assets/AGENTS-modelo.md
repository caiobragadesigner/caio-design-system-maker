<!--
Modelo do caio-design-system-maker. Copie para a raiz do projeto como AGENTS.md,
ou acrescente como seção se o arquivo já existir. Troque os colchetes, apague o que
não se aplica e remova este comentário. Mantenha em uma tela.
-->

# Interface com o [Nome do sistema] [versão]

[Uma frase: o que é, para quem e com que caráter.]

## Antes de criar ou mudar uma tela

1. Leia `[DESIGN.md]` para a direção.
2. Leia `[docs/componentes/<nome>.md]` de cada componente que for usar.
3. Para uma tela inteira, comece por `[docs/padroes/]`.

## Regras que valem sempre

- Use só componentes, props, variantes, tamanhos e tokens que existem em `[src/components]` e `[tokens.css]`. Não invente nem deduza pelo nome.
- Cor, espaço, raio, tipo e motion só por token: `var(--…)`. Nenhum valor solto.
- Ícones só de `[biblioteca ou pasta]`. Se nenhum servir, use o mais próximo e avise.
- Se já existe um componente para a necessidade, use-o.
- Uma ação primária por tela.
- [Regra visual própria deste sistema, com valor verificável]
- [Regra de texto: idioma, tom, caixa]

## Quando faltar algo

Componha com o que existe. Se não der, use o mais próximo e diga o que faltou. Só acrescente algo ao sistema com aprovação.

## Escolha rápida

- [Situação] → [componente]
- [Situação] → [componente]

## Antes de entregar

- Rode `[comando de lint, testes e verificação de tokens]`.
- Confira em 390, 1024 e 1440px, no claro e no escuro, e só com o teclado.
- Relate o que verificou, o que não verificou e as lacunas encontradas.
