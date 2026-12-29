# Trabalho e deploy

```
sua-branch ──PR──> dev ──PR de promoção──> principal ──> vetrynlabs.com.br
          (squash)       (merge commit)            (automático)
```

1. Crie a branch a partir da `dev` e abra o PR contra a `dev`. Nada publica aqui.
2. Junte o que fizer sentido ir ao ar de uma vez.
3. Abra o PR `dev` → `principal` e mescle com **merge commit**. Squash faria a próxima promoção conflitar.

## Quando publica

Só quando a promoção muda algo do site: `src/`, `public/`, `index.html`, `servidor/video.js`,
`wrangler.jsonc`, dependências ou configuração do build. Documentação, `marca/`, testes e workflows
não publicam. Para publicar na mão: **Actions → Publicar → Run workflow**, na `principal`.

A publicação testa de novo, envia os mesmos arquivos testados, confere o site no ar e, se a
conferência falhar, volta sozinha à versão anterior.

## Portões de todo PR

| Portão | O que barra |
|---|---|
| Lint e testes | Erro de código e entrega de vídeo quebrada |
| Navegador | Página que não abre, imagem faltando ou erro de script, em computador e celular |
| Segredos | Chave ou senha em qualquer commit |
| Workflows | Automação inválida ou insegura |
| Dependências | Pacote novo com falha grave conhecida |
| Promoção | PR para a `principal` que não venha da `dev` |

Na sua máquina, antes do PR:

```bash
npx playwright install chromium webkit # só na primeira vez
npm run verificar
```

## Cloudflare

O site é o Worker `vetrynlabs` (`wrangler.jsonc`) e o `www` só redireciona (`wrangler.www.jsonc`,
publicado na mão). Cache e cabeçalhos ficam em `public/_headers`.

Os `.mp4` de `/portfolio` passam por `servidor/video.js`, que responde pedidos parciais (`206`); sem
isso o Safari pode não tocar os vídeos. São as únicas requisições do site que contam no limite diário
do plano Free, então vídeo novo deve ficar nessa pasta.

O segredo `CLOUDFLARE_API_TOKEN` fica no ambiente `producao` do GitHub, que só a `principal` acessa.

Voltar uma versão na mão: `npx wrangler rollback`.
