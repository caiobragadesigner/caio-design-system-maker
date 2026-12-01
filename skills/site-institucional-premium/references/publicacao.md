# Etapas 8 e 9: prévia e colocar no ar

A etapa 8 foi percorrida no projeto-piloto. A etapa 9 ainda não: seu roteiro é um plano a validar no primeiro lançamento real.

## 8. Prévia privada

Pedir confirmação antes de cada ação abaixo, porque são externas.

1. Criar repositório privado. Conferir que `.env.local`, `dist` e `node_modules` estão ignorados.
2. Adicionar CI com `npm ci`, `check` e `build` em push e PR.
3. Criar o projeto na conta certa do usuário. Com vários times na Vercel, perguntar qual. Definir Root Directory `site`.
4. Portão de senha, quando a prévia não puder ser pública: `middleware.ts` confere a senha e grava cookie `HttpOnly`; sem variável configurada, ninguém entra. Manter `noindex` em todas as respostas.
5. Senha só em variável de ambiente e em `.env.local`. Nunca mostrar, copiar ou commitar.
6. Liberar no `matcher` apenas o que a tela de senha precisa carregar.
7. Testar no ar: senha errada, cookie falso, páginas e imagens fechadas, `next` externo ignorado.
8. Não mexer na proteção da Vercel sem pedido. Se um comando for bloqueado, parar e informar.

## Fluxo de entrega

1. Branch nova a partir da `main` atualizada.
2. Docs no mesmo commit do código.
3. PR com deploy de prévia. Passar o link ao usuário.
4. Merge só quando o usuário pedir. Um pedido de envio direto vale para aquela entrega.
5. Depois do merge, conferir o deploy pelo status do commit, porque push não garante publicação.
6. Sincronizar a `main` local e apagar a branch.

## 9. Colocar no ar

**Antes de começar, confirmar com o cliente:**

- Textos, fotos, traduções e logo vetorial aprovados.
- Contatos confirmados: telefone, WhatsApp e e-mail.
- Envio real do formulário decidido, com destino, responsável e texto de privacidade (LGPD). Sem inventar texto de conformidade.
- Hospedagem definitiva.
- Analytics e consentimento, se houver.

**Roteiro:**

1. Rodar a lista de auditoria no build final, incluindo Safari, Firefox e aparelhos reais. Skill de apoio: engineering:deploy-checklist.
2. Inventariar o DNS atual e salvar uma cópia. Identificar MX, SPF, DKIM e DMARC, porque os e-mails do cliente dependem deles.
3. Mapear redirecionamentos de toda URL antiga que mudar.
4. Reduzir o TTL com antecedência, se o provedor permitir.
5. Remover o portão: middleware, página de acesso, script, CSS e cabeçalho `noindex`. Conferir `robots.txt`.
6. Adicionar o domínio na hospedagem e ajustar só os registros do site, sem tocar nos de e-mail. **Parada obrigatória: o usuário autoriza a mudança de DNS.**
7. Conferir HTTPS, `www` e sem `www`, redirecionamentos, formulário de ponta a ponta e envio de um e-mail de teste.
8. Enviar o sitemap às ferramentas de busca.
9. Manter o plano de volta: registros antigos salvos e site antigo ativo por alguns dias.
10. Atualizar docs com o que aconteceu e acrescentar aqui o que este roteiro não previu.
