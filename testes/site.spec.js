import { expect, test } from '@playwright/test'

test('a página abre, percorre todas as cenas e não quebra nada', async ({ page, baseURL }) => {
  const problemas = []
  page.on('pageerror', (e) => problemas.push(`erro de script: ${e.message}`))
  page.on('response', (r) => { if (r.status() >= 400 && r.url().startsWith(baseURL)) problemas.push(`${r.status()} ${r.url()}`) })

  await page.goto('/')
  await expect(page).toHaveTitle('Vetryn Labs')
  await expect(page.locator('#carga')).toHaveCount(0, { timeout: 20_000 })

  for (const cena of ['servicos', 'portfolio', 'casos', 'quem-somos', 'contato']) {
    await page.locator(`#${cena}`).evaluate((el) => el.scrollIntoView({ behavior: 'instant' }))
    await expect(page.locator(`#${cena}`)).toBeInViewport()
  }
  const fotos = page.locator('#portfolio img')
  expect(await fotos.count()).toBeGreaterThan(0)
  for (const foto of await fotos.all()) {
    await foto.scrollIntoViewIfNeeded()
    await expect.poll(() => foto.evaluate((i) => i.complete && i.naturalWidth > 0)).toBe(true)
  }
  expect(problemas).toEqual([])
})

test('a palavra gigante da abertura é pintada em todos os apertos', async ({ page }) => {
  test.setTimeout(90_000) // sem placa de vídeo, como no GitHub, a tecla 3D deixa cada foto lenta
  await page.goto('/')
  await expect(page.locator('.abertura.aberta')).toBeAttached({ timeout: 20_000 })
  for (const mundo of ['inicio', 'contrata', 'entrega', 'compra', 'inicio']) {
    await expect(page.locator('.abertura')).toHaveAttribute('data-mundo', mundo)
    const palavra = page.locator('.camada.viva .palavra')
    await expect(palavra).toHaveCount(1)
    const letra = palavra.locator('b').first()
    await expect.poll(() => letra.evaluate((l) => l.getAnimations().length)).toBe(0)
    // a mesma foto, com e sem a palavra: se saírem iguais, ela não estava na tela
    const { x, y, width, height } = await letra.boundingBox(), clip = { x, y: y + height * 0.2, width, height: height * 0.3 }
    const com = await page.screenshot({ clip })
    await palavra.evaluate((p) => { p.style.visibility = 'hidden' })
    const sem = await page.screenshot({ clip })
    await palavra.evaluate((p) => { p.style.visibility = '' })
    expect(com.equals(sem), `a palavra de "${mundo}" sumiu`).toBe(false)
    await page.locator('.aperta').click({ delay: 60 })
  }
})

test('os casos se revelam com a rolagem', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('#carga')).toHaveCount(0, { timeout: 20_000 })
  const casos = page.locator('#casos li')
  await expect(casos).toHaveCount(4)
  for (const caso of await casos.all()) {
    await caso.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }))
    await expect(caso.locator('.segredo i:not(.abriu)')).toHaveCount(0)
  }
})

test('o WhatsApp está ao alcance e já abre com mensagem', async ({ page, request }) => {
  const antesDeAbrir = (await (await request.get('/')).text()).match(/https:\/\/wa\.me\/[^"]*/g)
  await page.goto('/')
  const links = page.locator('#root a[href^="https://wa.me/"]')
  await expect(links.first()).toBeAttached()
  const naPagina = await links.evaluateAll((as) => as.map((a) => a.href))
  for (const link of [...antesDeAbrir, ...naPagina]) expect(new URL(link).searchParams.get('text')).toContain('Oi, Vetryn!')
})

test('cabeçalhos, 404 e vídeo saem como em produção', async ({ request }) => {
  const inicio = await request.get('/')
  expect(inicio.headers()['x-content-type-options']).toBe('nosniff')
  expect(inicio.headers()['cache-control']).toContain('max-age=0')

  const script = (await inicio.text()).match(/\/assets\/[^"]+\.js/)[0]
  expect((await request.get(script)).headers()['cache-control']).toContain('immutable')

  const perdida = await request.get('/nao-existe')
  expect(perdida.status()).toBe(404)
  expect(await perdida.text()).toContain('Página não encontrada')

  const video = await request.get('/portfolio/audi.mp4', { headers: { Range: 'bytes=0-1' } })
  expect(video.status()).toBe(206)
  expect((await video.body()).length).toBe(2)
})
