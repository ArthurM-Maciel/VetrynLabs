# Deploy na Netlify

O site `vetrynlabs.com.br` é o projeto `dazzling-longma-14ebe4`, no time VetrynLabs (plano Free).
Todo push na `principal` publica em produção. A configuração fica no `netlify.toml`, que vale
mais do que o painel.

## Créditos

O plano Free tem 300 créditos por mês, sem recarga avulsa. Quando acabam, a Netlify **tira o site
do ar** até o próximo ciclo ou até a troca de plano.

| Uso | Custo |
|---|---|
| Deploy de produção | 15 créditos |
| Tráfego | 20 créditos por GB |
| Requisições | 2 créditos a cada 10 mil |
| Deploy de preview (PR) e deploy que falha | sem custo de deploy |

Para economizar:

- Junte as mudanças em um PR, confira no preview e mescle uma vez, em vez de vários pushes na `principal`.
- Commit só de documentação, `docs/` ou `marca/` não gera build.
- Não ligue um segundo projeto da Netlify a este repositório: cada push publicaria duas vezes.

## Testar antes

```bash
npm ci
npm run build
npm run preview
```

## Quando o site não atualiza

Veja o motivo na aba **Deploys** do projeto. `Skipped due to account credit usage exceeded` é limite
de créditos: confira o consumo em **Usage & billing**. Com créditos disponíveis, use **Trigger deploy**.

Fonte dos valores: [preços da Netlify](https://www.netlify.com/pricing/), consultado em 28/12/2026.
