# 07 · Conteúdo e escrita de interface

Texto faz parte do design. Um design system sem regras de conteúdo produz telas bonitas que falam como template.

Fontes: Atlassian (voz e tom, conteúdo), Polaris (fundamentos, erros, estados vazios), apple-design, frontend-design e impeccable (clarify). Tudo foi reescrito.

## 1. Voz e tom

- **Voz fixa, tom que se ajusta ao momento.** Defina a voz em 3 adjetivos e um "mas não" para cada um. Exemplo: direta, mas não seca.
- **O tom acompanha o estado da pessoa:**
  - mais direto e prescritivo com quem é novo, está confuso ou travado;
  - mais solto com quem domina o produto.
- **Humor** só em sucesso e progresso, nunca em erro, aviso, pagamento, privacidade ou exclusão.
- **Repetição cansa:** pense em quantas vezes a mensagem será vista. Uma graça que funciona uma vez cansa na décima.
- **Glossário curto:** uma palavra por conceito no produto inteiro. Não varie palavras por efeito literário.

## 2. Princípios

1. **Enxuto:** o mínimo de palavras para a pessoa agir, sem perder significado nem caminho de recuperação.
2. **A língua de quem usa:** nomeie como o usuário entende, não como o sistema foi construído. A pessoa gerencia notificações; ela não configura webhooks.
3. **Específico vale mais que espirituoso.**
4. **Leva à ação:** comece pelo verbo e use revelação progressiva.
5. **Conteúdo real:** nada de lorem ipsum. Conteúdo de exemplo genérico também denuncia template.

## 3. Regras práticas

| Item | Regra |
|---|---|
| Caixa | Sentence case em tudo |
| Botão | Verbo + objeto, descrevendo o resultado ("Salvar alterações", não "Enviar" ou "OK"), sem artigo |
| Consistência de ação | A mesma palavra do começo ao fim: clicou "Publicar", vê "Publicado" |
| Reticências | Só quando a ação pede mais informação ou abre um diálogo |
| Links | Fazem sentido fora do contexto; nunca "clique aqui" |
| Listas | No máximo 6 itens |
| Exclamação | No máximo 1 por página, nunca em erro |
| Números | Em dígitos, com separador de milhar do locale |
| Datas | Tempo relativo até 7 dias; depois, data absoluta |
| Pronomes | "Você" e "seu"; "nós" só quando a responsabilidade é da empresa |
| Formulário | Rótulo persistente; placeholder é exemplo, não rótulo; formato e requisitos antes do envio |
| Ícone sozinho | Tem nome acessível |
| Ajuda | Responde à pergunta implícita sem repetir o controle |

## 4. Mensagens de erro

- **Conteúdo:** o que falhou, por que (quando se sabe e ajuda) e como resolver. Exemplo: "Falta @ no e-mail", não "Entrada inválida".
- **Dados reais:** use os números, as datas e os nomes do próprio usuário.
- **Tom:** sem jargão, sem código interno como mensagem principal, sem desculpas excessivas e sem culpar o usuário.
- **Estrutura:**
  - título opcional com o impacto;
  - corpo com a correção;
  - ação que leva direto ao lugar do conserto.
- **Posição:**
  - junto do problema;
  - erro de campo logo abaixo do campo, depois que a pessoa sai dele;
  - erro de seção no topo do bloco;
  - nunca em modal, a menos que o próprio modal tenha falhado.
- **Vários erros:** liste o que corrigir ("Adicione um título", "Informe o peso"), não "2 erros".
- **Cor sempre com ícone:**
  - vermelho para o crítico;
  - amarelo para risco ou aviso comum.
- **Toast** é para confirmação curta, de até 3 palavras. Não é para erro, salvo um erro persistente, como queda de conexão.

## 5. Ações destrutivas

- **No rótulo e na confirmação:** nomeie o objeto e a consequência ("Excluir 3 projetos").
- **Desfazer antes de confirmar:** prefira desfazer a pedir confirmação quando a recuperação é segura.
- **Na confirmação,** o botão repete a ação. Nada de Sim, Não ou OK.
- **Confirmação dupla** para o que é difícil de desfazer.

## 6. Estados vazios, carregando e sucesso

- **Vazio:**
  - explique por que está vazio e qual é a próxima ação; nunca "Nada aqui";
  - estrutura: título com a causa ou orientado à ação, no máximo uma imagem (decorativa, com `alt` vazio), uma explicação curta, uma ação primária e no máximo uma secundária;
  - tom: encorajador no primeiro uso, comemorativo depois de concluir uma tarefa, neutro numa busca sem resultado.
- **Carregando:** nomeie a operação real ("Carregando seus projetos…") e nunca invente progresso.
- **Sucesso de rotina:** breve.

## 7. Inclusão e acessibilidade no texto

- **Linguagem:** simples e acolhedora, com termos técnicos explicados e sem gíria.
- **Gênero:** sem gênero desnecessário. Ao falar de deficiência, primeiro a pessoa.
- **Idioma:** reserve 30–40% de espaço para tradução e monte frases inteiras, sem concatenar fragmentos.
- **Links no meio do texto** se distinguem por algo além da cor.
