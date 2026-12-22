# 11 · Prompts prontos

Modelos para colar. Troque o que está entre colchetes e apague o que não souber: o método pergunta o que faltar.

Um pedido bom traz cinco coisas: o que é, quem usa e em que situação, o que já existe e não pode mudar, referências com motivo e o que você quer receber.

## Criar um design system

```text
Use a skill caio-design-system-maker para criar o design system de [produto].
Quem usa: [perfil], em [situação: onde, com que frequência, sob que pressão].
Já existe e fica: [logo, fonte, cor, biblioteca, nada].
Referências: [link], pelo [motivo]; [link], pelo [motivo].
Não pode parecer: [exemplo].
Stack: [React, HTML, Figma].
Pare para eu escolher a direção antes de escrever código.
```

## Só tema e tokens

```text
Use a skill caio-design-system-maker. Quero só o tema e o tokens.css de [produto].
Marca: [cores e fontes]. Uso: [cena, luz, dispositivo].
Rode o verificador de contraste e me mostre o tema em uma página.
```

## Tela com um sistema que já existe

```text
Use a skill caio-design-system-maker. Monte [tela] com o design system de [pasta ou link].
Objetivo da pessoa nessa tela: [tarefa].
Dados: [campos reais, com mínimo e máximo].
Use só o que o sistema já tem. Se faltar algo, me diga antes de criar.
```

## Criticar sem alterar

```text
Use a skill caio-design-system-maker, etapa 6, em [link, pasta ou imagem].
Quem usa: [perfil]. Tarefa principal: [tarefa].
Traga a nota e os problemas por gravidade, com a correção de cada um. Não altere nada ainda.
```

## Documentar e preparar para IA

```text
Use a skill caio-design-system-maker, etapa 7, no sistema em [pasta].
Extraia do código, sem inventar o que não estiver lá.
Entregue DESIGN.md, AGENTS.md e um arquivo por componente-base.
Faça o teste do agente novo e me conte onde ele errou.
```

## Retomar

```text
Use a skill caio-design-system-maker. Continue o sistema em [pasta].
Leia os documentos e os tokens, me diga em poucas linhas em que etapa está
e quais decisões estão provisórias. Agora quero: [pedido].
```

## Refinar com crítica específica

"Melhora" devolve a média do modelo. Diga o alvo, o problema e o que preservar:

```text
Em [elemento], [problema observado: "o título compete com o número principal"].
A pessoa precisa [ver ou fazer primeiro].
Mantenha [o que já funciona]. Mude só isso e me mostre antes e depois.
```
