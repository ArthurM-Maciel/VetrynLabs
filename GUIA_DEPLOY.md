# Deploy

O site está migrando da Netlify para a Cloudflare, porque o plano Free da Netlify bloqueia deploys
e pode tirar o site do ar quando os 300 créditos do mês acabam. Na Cloudflare, requisições a arquivos
estáticos são gratuitas e sem limite.

| | Endereço | Configuração |
|---|---|---|
| Cloudflare (destino) | https://vetrynlabs.vetryn.workers.dev | `wrangler.jsonc` |
| Netlify (até a troca do DNS) | https://vetrynlabs.com.br | `netlify.toml` |

Cache e cabeçalhos ficam em `public/_headers`, lido pelas duas.

## Publicar na Cloudflare

```bash
npm ci
npm run build
npx wrangler login    # só na primeira vez
npx wrangler deploy
```

## Voltar uma versão

```bash
npx wrangler rollback
```

## Falta para concluir

- [ ] Adicionar `vetrynlabs.com.br` à conta da Cloudflare (plano Free)
- [ ] Trocar os servidores DNS no registro.br
- [ ] Ligar `vetrynlabs.com.br` e `www` ao Worker
- [ ] Ligar o repositório ao Worker para publicar a cada push na `principal`
- [ ] Desligar a Netlify e apagar o `netlify.toml`
