# Base reaproveitável

Código que já rodou em produção de prévia no projeto-piloto. Copiar e adaptar.

| Arquivo | Destino | Ajustar |
|---|---|---|
| `Lines.astro` | `src/components/` | Títulos em linhas, sem `<br>` |
| `Sentences.astro` | `src/components/` | Uma frase por `span`, para evitar viúvas; CSS `.sentence { display: block }` |
| `photos.ts` | `src/data/` | `src` e `srcset` das fotos |
| `middleware.ts` | raiz de `site/` | `matcher`: liberar só o que a tela de senha carrega |
| `acesso.astro`, `gate.ts` | `src/pages/`, `src/scripts/` | Nome e logo; `acesso.astro` foi feito para o layout do projeto-piloto e usa uma ilustração própria, adaptar os imports |
| `vercel.json` | raiz de `site/` | Remover `X-Robots-Tag` no lançamento |
| `site.yml` | `.github/workflows/` | CI de `check` e `build` |

Variável necessária na hospedagem e em `.env.local`: `PREVIEW_PASSWORD`. Sem ela, ninguém entra.
