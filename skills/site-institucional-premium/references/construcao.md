# Etapa 5: construção

## Stack padrão

Propor esta base para sites institucionais, salvo motivo do projeto:

| Camada | Padrão |
|---|---|
| Framework | Astro estático com `ClientRouter` |
| Tipos | TypeScript e `astro check` |
| Estilo | CSS puro com `@layer reset, base, components, responsive` e tokens |
| Movimento | GSAP com ScrollTrigger |
| 3D, se a direção pedir | Three.js com carga tardia e fallback |
| Fontes | Fontsource, servidas pelo site |
| Imagens | WebP 480, 960, 1600 e 2400 com `srcset` e `sizes` |
| Hospedagem | Vercel, com CI de `check` e `build` no GitHub |

Manter poucas dependências de produção. Evitar biblioteca de UI em site institucional.

## Arquitetura

```
site/src/
  pages/      rotas finas, só escolhem idioma
  views/      páginas compartilhadas entre idiomas
  components/ peças reutilizáveis
  layouts/    documento, metadados, cabeçalho, rodapé
  i18n/       locales.ts (rotas) e ui.ts (textos)
  data/       contatos, serviços, photos.ts
  lib/        lógica pura, como montar mensagens
  scripts/    app, navegação, formulário, cena 3D
  styles/     global.css
```

- Preservar as URLs atuais e registrar rota nova ou redirecionamento.
- Manter o dicionário de textos no build. Scripts do navegador leem atributos `data-`.
- Limpar eventos e cenas a cada troca de página, com `AbortController`.
- Ao usar `srcset`, qualquer troca de imagem por script precisa mudar `srcset` e `src` juntos.

## Formulário

Sem serviço real, o formulário valida e prepara a mensagem para WhatsApp ou e-mail. A interface diz que o envio termina no canal escolhido. Só mostrar "recebemos" após confirmação real do serviço.

Estados obrigatórios: inicial, inválido com erro por campo, foco no primeiro erro, dados preservados, pronto para revisar. Com backend: enviando, sucesso confirmado, falha com alternativa, proteção contra spam.

Levar o contexto: um link de modalidade já abre o formulário com ela selecionada.

## Movimento

- Animar só `transform` e `opacity`.
- Loading curto e só na primeira visita. Trocas de página com cortina de cerca de 0,4 s.
- Sair do loading mesmo se um recurso falhar. Nunca esperar 3D ou vídeo decorativo.
- Sem percentual falso.
- Item focado por teclado aparece na hora, e o conteúdo fica acessível a leitores de tela.
- Com `prefers-reduced-motion`, sem loading, sem cortina e sem animações, com cena parada.
- Sem JavaScript ou sem WebGL, entregar alternativa estática.

## Tipografia e texto

- Títulos como listas de linhas, com espaço entre elas. Nunca `<br>`.
- Parágrafos com `text-wrap: balance`; duas frases em `span` separados, para a quebra cair entre elas.
- Texto mínimo de 12 px, corrido de 14 a 15 px no celular, área de toque de 44 px.

## Idiomas

Pedir antes de assumir. Quando houver: URLs originais no idioma padrão, prefixos para os demais, `hreflang`, `x-default`, sitemap com os pares, mensagens do formulário no idioma da página e seletor visível. Usar bandeiras em SVG, porque emoji de bandeira não aparece no Windows. Marcar traduções como pendentes de revisão humana.

## Hábitos de segurança da entrega

- Commitar ao fim de cada etapa. Trabalho sem commit se perde quando a sessão bate no limite de uso.
- Não anunciar envio ao GitHub antes de confirmar o push.
- Encerrar servidores iniciados pela sessão. Antes de testar, conferir com `lsof` quem ocupa a porta, porque um servidor antigo pode responder no lugar do build.
