import assert from 'node:assert/strict'
import { test } from 'node:test'
import video from '../servidor/video.js'
import www from '../servidor/www.js'

const DADOS = new Uint8Array(1000).map((_, i) => i % 251)
const env = {
  ASSETS: {
    async fetch(pedido) {
      assert.equal(pedido.headers.get('Range'), null)
      if (!pedido.url.endsWith('/v.mp4')) return new Response('nada', { status: 404 })
      return new Response(DADOS, { headers: { ETag: '"a"', 'Cache-Control': 'public, max-age=86400' } })
    },
  },
}
const pede = (headers = {}, caminho = '/v.mp4', method = 'GET') => video.fetch(new Request(`https://x.test${caminho}`, { headers, method }), env)

const casos = [
  ['começo', 'bytes=0-1', 0, 1],
  ['meio', 'bytes=500-599', 500, 599],
  ['até o fim', 'bytes=100-', 100, 999],
  ['últimos', 'bytes=-50', 950, 999],
  ['últimos, mais que o total', 'bytes=-5000', 0, 999],
  ['passa do fim', 'bytes=999-2000', 999, 999],
]
for (const [nome, range, de, ate] of casos) {
  test(`vídeo, pedaço: ${nome}`, async () => {
    const r = await pede({ Range: range })
    assert.equal(r.status, 206)
    assert.equal(r.headers.get('Content-Range'), `bytes ${de}-${ate}/1000`)
    assert.equal(r.headers.get('Cache-Control'), 'public, max-age=86400')
    assert.deepEqual(new Uint8Array(await r.arrayBuffer()), DADOS.slice(de, ate + 1))
  })
}

test('vídeo, pedaço impossível: 416', async () => {
  for (const range of ['bytes=1000-', 'bytes=9-3', 'bytes=-0']) {
    const r = await pede({ Range: range })
    assert.equal(r.status, 416, range)
    assert.equal(r.headers.get('Content-Range'), 'bytes */1000')
  }
})

test('vídeo inteiro quando não há pedaço válido', async () => {
  for (const h of [{}, { Range: 'bytes=abc' }, { Range: 'bytes=-' }, { Range: 'bytes=0-1,5-6' }, { Range: 'bytes=0-1', 'If-Range': '"velho"' }]) {
    const r = await pede(h)
    assert.equal(r.status, 200, JSON.stringify(h))
    assert.equal(r.headers.get('Accept-Ranges'), 'bytes')
    assert.equal((await r.arrayBuffer()).byteLength, 1000)
  }
})

test('If-Range atual ainda recebe o pedaço', async () => {
  assert.equal((await pede({ Range: 'bytes=0-1', 'If-Range': '"a"' })).status, 206)
})

test('vídeo inexistente continua 404', async () => {
  assert.equal((await pede({ Range: 'bytes=0-1' }, '/outro.mp4')).status, 404)
})

test('www leva ao endereço principal e guarda caminho e busca', () => {
  const r = www.fetch(new Request('http://www.vetrynlabs.com.br/a?b=1'))
  assert.equal(r.status, 301)
  assert.equal(r.headers.get('Location'), 'https://vetrynlabs.com.br/a?b=1')
})
