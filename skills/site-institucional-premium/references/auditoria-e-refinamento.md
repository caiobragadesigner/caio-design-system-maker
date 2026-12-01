# Etapas 6 e 7: auditoria e refinamento

## Como testar

Conferir a página renderizada. CSS correto não prova resultado.

- Rodar `scripts/testar-paginas.cjs` em Chromium e WebKit, com rolagem real.
- Painéis de navegador embutidos, quando ocultos, param o `requestAnimationFrame`: o GSAP não avança e o site parece quebrado. Medir `fps` antes de concluir. Preferir navegador headless.
- Capturas de painéis embutidos podem vir atrasadas. Conferir o estado por script antes de chamar algo de defeito.
- Conferir que o preview serve o build atual comparando o hash do HTML com `dist/index.html`.
- WebKit headless aproxima o Safari sem substituí-lo. Declarar Safari real, Firefox e aparelhos como não testados até serem.

## Lista de auditoria

Larguras: 320, 375, 414, 768, 820, 1024, 1280 e 1440, em todas as páginas e idiomas.

| Área | Conferir |
|---|---|
| Layout | Sem rolagem lateral, palavras coladas ou sobreposição do botão flutuante |
| Tipografia | Sem viúvas, nada abaixo de 12 px |
| Toque | Áreas de 44 px |
| Acessibilidade | Um H1, `lang`, alt, nomes acessíveis, IDs únicos, foco visível, Esc no menu |
| Teclado | Menu, seletor de idioma, formulário e explorações |
| Motion | Movimento reduzido, nada preso invisível depois de rolar, âncora abre visível |
| Falhas | Sem WebGL, sem JavaScript, recurso que não carrega |
| Formulário | Erros, foco, contexto, mensagem nos idiomas, nenhum "enviado" falso |
| Navegação | Links, CTAs, 404, botão voltar, troca de idioma |
| Console | Sem erros e sem 404 |
| SEO | Título, descrição, canônica, `hreflang`, sitemap, imagem de compartilhamento |

Skills de apoio: Impeccable (`audit`, `critique`, `harden`), better-accessibility, better-typography, better-ui, interface-review, better-writing. No Claude Code: design:accessibility-review, design:design-critique, design:ux-copy e code-review.

Procurar também o erro discreto: uma regra CSS ampla demais empilhou o nome do rodapé letra por letra e sobreviveu a um PR. Automatizar a verificação depois de corrigir.

## Fotos

1. Preferir fotos próprias do cliente. Sem elas, usar banco com licença comercial e conferir a licença na página de cada foto, depois de ela renderizar.
2. Escolher pela imagem: montar folha de contato com miniaturas.
3. Testar os recortes reais do layout, com o assunto perto do centro.
4. **Procurar marcas de terceiros.** Rodar `scripts/inspecionar-foto.cjs`, que amplia em blocos e força o contraste. Miniaturas escondem logos em cascos, contêineres, caminhões, guindastes e fuselagens. Silhuetas escondem logos na sombra.
5. Preferir recortar a retocar. Se retocar, registrar a operação.
6. Registrar autor, URL, licença, hash e operações em `docs/ASSETS-DO-SITE.json`.
7. Gerar 480, 960, 1600 e 2400 px, reduzindo a qualidade quando a textura pesar, como água.
8. Fotos continuam ilustrativas e não comprovam estrutura do cliente.

## Textos

- Sem travessão.
- Sem a fórmula "não é X, é Y", inclusive variações como "mais do que destinos".
- Sem repetir a mesma palavra-tema em vários títulos.
- Nada inventado: alterar texto não pode criar número ou alegação.
- Traduções ficam marcadas para revisão.

## Refinamento com o usuário

O refinamento acontece em ciclos curtos, um assunto por PR, com prévia. Reagir ao que o usuário vê: se ele rejeitar uma imagem ou um texto, trocar e entender o critério ("algo de contêiner" diz mais do que "não gostei"). Registrar critérios novos em `DESIGN.md`.

Fechar cada rodada com o veredito de acabamento em `DESIGN.md`: o que foi corrigido e as ressalvas que dependem do cliente.
