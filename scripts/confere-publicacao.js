// Confere se o endereço publicado serve exatamente o dist/ local.
// Uso: node scripts/confere-publicacao.js https://vetrynlabs.com.br
import { readFile } from 'node:fs/promises'

const base = process.argv[2]
if (!base) { console.error('Falta o endereço.'); process.exit(2) }
const script = (await readFile('dist/index.html', 'utf8')).match(/\/assets\/[^"]+\.js/)[0]
const TENTATIVAS = 12, ESPERA = 5000
const pega = (caminho, headers) => fetch(new URL(caminho, base), { headers, redirect: 'manual', signal: AbortSignal.timeout(10_000) })

async function confere() {
  const inicio = await pega('/')
  if (inicio.status !== 200) return `/ respondeu ${inicio.status}`
  if (!(await inicio.text()).includes(script)) return `a página ainda não aponta para ${script}`
  const js = await pega(script)
  if (js.status !== 200 || !js.headers.get('content-type')?.includes('javascript')) return `${script} respondeu ${js.status}`
  const perdida = await pega('/nao-existe')
  if (perdida.status !== 404) return `/nao-existe respondeu ${perdida.status}`
  const video = await pega('/portfolio/audi.mp4', { Range: 'bytes=0-1' })
  if (video.status !== 206) return `o vídeo respondeu ${video.status} a um pedido parcial`
}

for (let i = 1; i <= TENTATIVAS; i++) {
  const falha = await confere().catch((e) => e.message)
  if (!falha) { console.log(`ok: ${base} serve esta versão`); process.exit(0) }
  console.log(`tentativa ${i}/${TENTATIVAS}: ${falha}`)
  if (i < TENTATIVAS) await new Promise((r) => setTimeout(r, ESPERA))
}
process.exit(1)
