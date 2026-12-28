// Os arquivos estáticos da Cloudflare ignoram o cabeçalho Range e devolvem o vídeo
// inteiro com 200. O Safari exige 206 para tocar. Só os .mp4 passam por aqui
// (run_worker_first no wrangler.jsonc).
export default {
  async fetch(pedido, env) {
    const pedacoPedido = pedido.headers.get('Range');
    const cabecalhos = new Headers(pedido.headers);
    cabecalhos.delete('Range');
    const inteiro = await env.ASSETS.fetch(new Request(pedido, { headers: cabecalhos }));
    if (inteiro.status !== 200) return inteiro;

    const resposta = new Headers(inteiro.headers);
    resposta.set('Accept-Ranges', 'bytes');
    const faixa = /^bytes=(\d*)-(\d*)$/.exec(pedacoPedido ?? '');
    const condicao = pedido.headers.get('If-Range');
    const mudou = condicao !== null && condicao !== inteiro.headers.get('ETag');
    if (pedido.method !== 'GET' || !faixa || (!faixa[1] && !faixa[2]) || mudou) {
      return new Response(inteiro.body, { status: 200, headers: resposta });
    }

    const dados = await inteiro.arrayBuffer();
    const total = dados.byteLength;
    // "bytes=-500" são os últimos 500; "bytes=500-" vai até o fim.
    const inicio = faixa[1] ? Number(faixa[1]) : Math.max(0, total - Number(faixa[2]));
    const fim = faixa[1] && faixa[2] ? Math.min(Number(faixa[2]), total - 1) : total - 1;
    resposta.delete('Content-Length');
    if (inicio >= total || inicio > fim) {
      resposta.set('Content-Range', `bytes */${total}`);
      return new Response(null, { status: 416, headers: resposta });
    }
    resposta.set('Content-Range', `bytes ${inicio}-${fim}/${total}`);
    return new Response(dados.slice(inicio, fim + 1), { status: 206, headers: resposta });
  },
};
