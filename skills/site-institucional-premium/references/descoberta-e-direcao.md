# Etapas 1 a 4: descoberta, conteúdo, pesquisa e direção

## 1. Investigar o que existe

Tratar o site atual como evidência. Usar a skill Playwright (Codex) ou webapp-testing (Claude Code) para inspeção real no navegador.

- Cruzar três fontes de páginas: sitemap, links internos e busca. Avisar que URLs sem link podem existir.
- Coletar HTML, textos, imagens, fontes, scripts, ícones e capturas em desktop e celular.
- Registrar URL original, dimensões, uso e hash de cada asset em `assets.json`.
- Identificar a plataforma por sinais técnicos (nomes de arquivo, assinaturas, DNS).
- Anotar defeitos sem exagerar. Exemplo: erro de JavaScript no formulário não prova que o envio falha, se nada foi enviado.
- Nunca enviar formulários de produção durante a investigação.
- Guardar em `docs/site-atual/` e `assets/site-atual/`. Essa pasta não muda mais; versões de produção vão para outro lugar.

Entregar ao usuário: páginas encontradas, plataforma, problemas e o que foi preservado.

## 2. Separar fato de alegação

Criar `docs/CONTEUDO-BASE.md` com três colunas de confiança: fato publicado, proposta editorial, alegação a comprovar.

O conteúdo do site antigo é fonte a revisar, nunca comprovação. Liderança de mercado, frota própria, abrangência, clientes e certificações ficam fora até o cliente comprovar. Fontes novas do cliente (Instagram, materiais) entram marcadas como publicadas por ele e a revisar.

Criar `PRODUCT.md` a partir de `assets/modelos/PRODUCT.md`, marcando hipóteses de público como hipóteses.

**Parada de decisão:** pedir, numa única rodada, a ação principal do visitante, a stack e se o visual começa em composição ou direto no código. Trazer recomendação.

## 3. Pesquisar referências

Pesquisar 5 a 7 sites publicados, cada um com um motivo diferente. No projeto-piloto: presença, fotografia, loading, clareza comercial, composição e arquitetura institucional. Se o usuário citar um trabalho anterior como referência, procurar no histórico o que foi feito e separar método de identidade visual.

Para cada site, abrir no navegador e registrar: o que foi observado, o que aproveitar, o que pertence à referência e não se transfere. Capturas ficam com a ressalva de que mostram um momento.

Entregar `docs/referencias/PESQUISA.md`, um painel visual (`painel.html`) e `MOTION-E-INTERACOES.md` com faixas de tempo por momento: primeiro acesso, troca de página, menu, seleção, botões, imagens e formulário.

Definir o que "premium" significa neste projeto numa lista curta. Evitar o adjetivo solto.

## 4. Escolher a direção

Usar a skill Impeccable. No Claude Code, ler `~/.codex/skills/impeccable/SKILL.md` e `reference/` se a pasta existir; caso contrário, usar design:design-critique e apple-design como apoio.

1. Derivar 5 a 7 alternativas a partir do repertório do setor, nomeando o clichê a evitar.
2. Reduzir a três, com tese, paleta, primeira tela e risco declarado de cada uma.
3. Apresentar com recomendação. **Parar e esperar a escolha.**
4. Respeitar a escolha mesmo quando contrariar a recomendação. No projeto-piloto, a escolha do usuário foi outra e deu certo.
5. Gravar o contrato em `docs/DIRECTION-CONTRACT.md` (modelo em `assets/modelos/`).

O contrato tem: tese, mundo próprio, história, primeira tela, forma, acabamento. Ele proíbe dados fictícios na ilustração: uma ilustração decorativa não pode sugerir alcance, clientes ou números que não existem.
