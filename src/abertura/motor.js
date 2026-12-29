// O aperto manda em tudo: a tecla desce, a cor nova sai dela pelo chão e as letras saltam quando a onda chega.
import { encaixa, pousa, soma } from '../carga';
import { pintaTopo } from '../pagina';
import { mundos } from './mundos';
import { clac, preparaSom } from './som';

const VISTA = 2.15, GIRO = 0.3, DEITA = Math.sin(0.82), PE_DA_TECLA = 0.116; // a mesma câmera de tecla3d.js, em conta de tela
const limita = (v, a, b) => Math.min(b, Math.max(a, v)), espera = (ms) => new Promise((r) => setTimeout(r, ms));

export function ligaAbertura(palco) {
  const $ = (s) => palco.querySelector(s), $$ = (s) => [...palco.querySelectorAll(s)];
  const camadas = $$('.camada').map((el) => ({ el, onda: el.querySelector('.onda'), palavra: el.querySelector('.palavra'), letras: [...el.querySelectorAll('b')], pontos: [], anima: [], z: 0 }));
  const legendas = $$('.legenda'), quadroDaTecla = $('.tecla'), canvas = $('canvas'), foto = $('.tecla img'), botao = $('.aperta'), dica = $('.dica'), dicaTexto = $('.dica span'), aviso = $('[role=status]');
  const logo = $('.marca'), pintados = [logo, ...$$('.topo-lado > *'), dica];
  const pintaUm = (el, m) => { if (el === logo) { el.style.color = m.logo[1]; el.style.setProperty('--logo-v', m.logo[0]); } else el.style.color = m.tinta; };
  const pouco = matchMedia('(prefers-reduced-motion: reduce)'), emPe = matchMedia('(max-aspect-ratio: 4/5)'), dedo = matchMedia('(hover: none)');
  let W = 0, H = 0, K = 1, cx = 0, cy = 0, tecla3d = null, atual = 0, z = 1, aberta = false, naTela = true, morto = false, mexeu = false, ultima = 0;
  const relogios = new Set(), depois = (ms, f) => { const id = setTimeout(() => { relogios.delete(id); f(); }, ms); relogios.add(id); return id; };

  /* ---------- medidas ---------- */
  const regua = document.createElement('canvas').getContext('2d');
  function mede() {
    W = palco.clientWidth; H = palco.clientHeight; const caixa = quadroDaTecla.getBoundingClientRect(), fora = palco.getBoundingClientRect();
    K = quadroDaTecla.offsetWidth / VISTA; cx = caixa.left - fora.left + caixa.width / 2; cy = caixa.top - fora.top + caixa.height / 2 + PE_DA_TECLA * K;
    const sonda = document.createElement('i'); sonda.style.cssText = 'position:absolute;visibility:hidden;width:var(--m);height:var(--pe)'; palco.append(sonda); const m = sonda.offsetWidth, pe = sonda.offsetHeight; sonda.remove();
    regua.font = "900 100px 'Sofia Cartaz'"; const f = regua.measureText('H'), cap = f.actualBoundingBoxAscent, linha = emPe.matches ? 76.5 : 100, quantas = (c) => (emPe.matches ? c.el.querySelectorAll('.silaba').length : 1), base = linha / 2 + (f.fontBoundingBoxAscent - f.fontBoundingBoxDescent) / 2, teto = palco.querySelector('.topo').offsetHeight;
    for (const c of camadas) {
      c.anima.forEach((a) => a.finish()); const p = c.palavra; p.style.transform = 'none'; p.style.fontSize = '100px';
      const largo = p.offsetWidth, linhas = quantas(c), livre = pe - teto - (emPe.matches ? 4 : H * 0.03), px = Math.min((W - 2 * m) / largo, livre / (cap + (linhas - 1) * linha)) * 100;
      p.style.fontSize = px.toFixed(2) + 'px'; p.style.setProperty('--base', ((base / linha) * 100).toFixed(2) + '%');
      const x = emPe.matches ? m - px * 0.02 : (W - (largo * px) / 100) / 2, sobra = emPe.matches && linhas < 3 ? livre - ((cap + (linhas - 1) * linha) * px) / 100 : 0, y = pe - sobra - (((linhas - 1) * linha + base) * px) / 100; p.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      c.pontos = c.letras.map((l) => { const r = l.getBoundingClientRect(); return [r.left - fora.left + r.width / 2, r.top - fora.top + r.height * (base / linha) - (cap * px) / 300]; });
    }
    tecla3d?.tamanho(quadroDaTecla.offsetWidth, Math.min(devicePixelRatio || 1, 2)); acorda(true);
  }

  /* ---------- onda ---------- */
  // tamanho da onda, em bases de tecla, para alcançar um ponto da tela
  const alcance = (x, y) => { const dx = x - cx, dz = (y - cy) / DEITA, c = Math.cos(GIRO), s = Math.sin(GIRO); return Math.max(Math.abs(dx * c - dz * s), Math.abs(dx * s + dz * c)) / (K / 2); };
  const fim = () => 1.12 * Math.max(alcance(0, 0), alcance(W, 0), alcance(0, H), alcance(W, H));
  const chega = (x, y, dura, max) => { const e = limita((alcance(x, y) - 0.9) / (max - 0.9), 0, 1); return ATRASO + dura * (1 - Math.sqrt(1 - e)); };
  const ATRASO = 90;
  // o salto parte de quase zero, nunca de zero: o Safari pode não pintar de volta uma camada que nasceu sem altura
  const salto = [
    { transform: 'scale(1, .001)', easing: 'cubic-bezier(.2,.7,.3,1)' }, { transform: 'scale(.97, 1.13)', offset: 0.42, easing: 'cubic-bezier(.4,0,.5,1)' },
    { transform: 'scale(1.012, .965)', offset: 0.7, easing: 'ease-in-out' }, { transform: 'none' },
  ];
  // no fim do salto, e na volta para a aba, a palavra é pintada de novo do zero. É no mesmo quadro, então ninguém vê
  const repinta = (c) => { if (morto || !c.el.classList.contains('viva')) return; c.palavra.style.display = 'none'; void c.palavra.offsetHeight; c.palavra.style.display = ''; };
  const entraLetra = (c, i, quando) => {
    const a = c.letras[i].animate(salto, { duration: 560, delay: quando, fill: 'backwards' });
    a.onfinish = () => { if (c.letras.every((l) => l.getAnimations().every((x) => x.playState === 'finished'))) repinta(c); };
    return a;
  };

  function vaiPara(n) {
    const m = mundos[n], c = camadas[n], agora = performance.now(), dura = agora - ultima < 420 ? 430 : 920; ultima = agora; atual = n;
    palco.dataset.mundo = m.nome; legendas.forEach((l, i) => l.classList.toggle('viva', i === n)); legendas.forEach((l, i) => { l.inert = i !== n; });
    aviso.textContent = `${m.frase}. ${m.esquerda} ${m.direita}`; foto.src = `/abertura/tecla-${m.nome}.webp`;
    c.anima.forEach((a) => a.cancel()); c.anima = []; c.el.style.zIndex = c.z = ++z; c.el.classList.add('viva');
    const assenta = () => { if (c.z !== z && camadas[atual] !== c) return; palco.style.setProperty('--fundo', m.fundo); c.onda.style.visibility = 'hidden'; for (const o of camadas) if (o.z < c.z) { o.el.classList.remove('viva'); o.onda.style.visibility = 'hidden'; } };
    const max = fim(), pinta = (el, t) => depois(t, () => pintaUm(el, m)), pintaBarra = () => { palco.dataset.barra = m.fundo; if (naTela) pintaTopo(m.fundo, m.tinta); };
    if (pouco.matches) { tecla3d?.cor(m.tecla); ondaTecla = 3; tecla3d?.onda(3); pintados.forEach((el) => pintaUm(el, m)); pintaBarra(); assenta(); acorda(); return; }
    tecla3d?.cor(m.tecla); ondaTecla = 0;
    c.onda.style.visibility = 'visible';
    const base = `translateY(${(PE_DA_TECLA * K).toFixed(1)}px) scale(1, ${DEITA.toFixed(4)}) rotate(${-GIRO}rad)`, passos = Array.from({ length: 25 }, (_, i) => { const t = i / 24, e = 1 - (1 - t) ** 2; return { transform: `${base} scale(${(((0.9 + (max - 0.9) * e) * K) / 600).toFixed(4)})` }; });
    const a = c.onda.animate(passos, { duration: dura, delay: ATRASO, fill: 'both' }); a.onfinish = assenta; c.anima.push(a);
    c.letras.forEach((_, i) => c.anima.push(entraLetra(c, i, chega(...c.pontos[i], dura, max))));
    const fora = palco.getBoundingClientRect(); for (const el of pintados) { const r = el.getBoundingClientRect(); pinta(el, chega(r.left - fora.left + r.width / 2, r.top - fora.top + r.height / 2, dura, max)); }
    depois(chega(W / 2, 0, dura, max), pintaBarra);
    acorda();
  }

  /* ---------- tecla ---------- */
  let fundo = 1.75, vel = 0, meta = 0, ondaTecla = 3, pedido = 0, antes = 0; const inc = { x: 0, z: 0, mx: 0, mz: 0 }, olho = { x: 0, y: 0, mx: 0, my: 0 };
  function quadro(agora) {
    pedido = 0; const dt = Math.min(0.034, antes ? (agora - antes) / 1000 : 1 / 60); antes = agora; let vivo = false;
    if (pouco.matches) { fundo = meta; vel = 0; } else {
      const passos = Math.ceil(dt / 0.004), h = dt / passos, [rigida, freio] = meta > 0.5 ? [2600, 78] : [820, 30];
      for (let i = 0; i < passos; i++) { vel += ((meta - fundo) * rigida - vel * freio) * h; fundo += vel * h; if (fundo > 1 && meta <= 1 && vel > 0) { fundo = Math.min(fundo, 1.03); vel *= -0.12; } }
      if (Math.abs(meta - fundo) > 0.0008 || Math.abs(vel) > 0.004) vivo = true; else { fundo = meta; vel = 0; }
    }
    const k = 1 - Math.exp(-dt * 16), k2 = 1 - Math.exp(-dt * 6); inc.x += (inc.mx - inc.x) * k; inc.z += (inc.mz - inc.z) * k; olho.x += (olho.mx - olho.x) * k2; olho.y += (olho.my - olho.y) * k2;
    if (Math.abs(inc.mx - inc.x) + Math.abs(inc.mz - inc.z) + Math.abs(olho.mx - olho.x) + Math.abs(olho.my - olho.y) > 0.0006) vivo = true;
    if (ondaTecla < 3) { ondaTecla += dt * 11; tecla3d?.onda(ondaTecla); vivo = true; }
    tecla3d?.desenha({ fundo, inclinaX: inc.x, inclinaZ: inc.z, olharX: olho.x, olharY: olho.y });
    if (!tecla3d) foto.style.transform = `translateY(${(fundo * 5).toFixed(2)}%)`;
    if (vivo && !morto) pedido = requestAnimationFrame(quadro); else antes = 0;
  }
  const acorda = (ja) => { if (morto || (!aberta && !ja)) return; if (ja) tecla3d?.desenha({ fundo, inclinaX: inc.x, inclinaZ: inc.z, olharX: olho.x, olharY: olho.y }); if (aberta) pedido ||= requestAnimationFrame(quadro); };

  /* ---------- aperto ---------- */
  let apertou = 0, voltaDica = 0, rolado = 0;
  const diz = (t) => { if (dicaTexto.textContent === t) return; if (!dicaTexto.textContent || pouco.matches) { dicaTexto.textContent = t; return; } dica.classList.add('troca'); depois(200, () => { dicaTexto.textContent = t; dica.classList.remove('troca'); }); };
  const convite = () => (dedo.matches ? 'Aperte\na tecla' : 'Aperte a tecla\nou o V do teclado');
  function aperta(e) {
    if (!aberta || apertou) return; apertou = performance.now(); mexeu = true; meta = 1; clearTimeout(voltaDica);
    if (e?.clientX !== undefined && !pouco.matches) { const r = botao.getBoundingClientRect(); inc.mz = -limita((e.clientX - r.left) / r.width - 0.5, -0.5, 0.5) * 0.13; inc.mx = limita((e.clientY - r.top) / r.height - 0.5, -0.5, 0.5) * 0.13; }
    clac(true, 1 + (atual % 4) * 0.05); vaiPara((atual + 1) % mundos.length);
  }
  function solta() {
    if (!apertou) return; const ms = Math.max(1, Math.round(performance.now() - apertou)); apertou = 0; inc.mx = inc.mz = 0; clac(false, 1 + (atual % 4) * 0.05);
    // toque curtíssimo ainda precisa mostrar a tecla no fundo
    depois(Math.max(0, 85 - ms), () => { if (!apertou) { meta = rolado; acorda(); } });
    diz(`Seu clique\ndurou\u00a0${ms < 1000 ? `${ms}\u00a0ms` : `${(ms / 1000).toFixed(1).replace('.', ',')}\u00a0s`}`); clearTimeout(voltaDica); voltaDica = depois(2600, () => diz('Aperte\nde novo'));
  }
  let teclado = false; const ouve = [], em = (alvo, tipo, f, o) => { alvo.addEventListener(tipo, f, o); ouve.push(() => alvo.removeEventListener(tipo, f, o)); };
  em(botao, 'pointerdown', (e) => { if (e.button) return; botao.setPointerCapture?.(e.pointerId); aperta(e); }); for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) em(botao, t, solta);
  em(botao, 'contextmenu', (e) => e.preventDefault());
  em(botao, 'click', (e) => { if (e.detail === 0 && !teclado) { aperta(); depois(90, solta); } }); // leitor de tela e controle por voz
  const serve = (e) => naTela && !e.target.closest?.('input, textarea, select') && ((e.key?.toLowerCase() === 'v' && !e.metaKey && !e.ctrlKey && !e.altKey) || (document.activeElement === botao && (e.key === ' ' || e.key === 'Enter')));
  em(window, 'keydown', (e) => { if (!serve(e)) return; e.preventDefault(); if (e.repeat) return; teclado = true; aperta(); }); em(window, 'keyup', (e) => { if (teclado) { teclado = false; if (e.key === ' ') e.preventDefault(); solta(); } }); em(window, 'blur', () => { teclado = false; solta(); });
  em(palco, 'pointermove', (e) => { if (e.pointerType !== 'mouse' || pouco.matches) return; olho.mx = (0.5 - e.clientX / innerWidth) * 0.16; olho.my = (e.clientY / innerHeight - 0.5) * -0.08; acorda(); });
  em(botao, 'pointerenter', (e) => { if (e.pointerType === 'mouse' && !apertou && !pouco.matches) { meta = Math.max(rolado, 0.07); acorda(); } }); em(botao, 'pointerleave', () => { if (!apertou) { meta = rolado; acorda(); } });

  const voltou = () => { if (aberta && !document.hidden) repinta(camadas[atual]); };
  em(document, 'visibilitychange', voltou); em(window, 'pageshow', voltou);

  // fora da tela a tecla descansa: nem o V do teclado nem a cutucada valem
  const olheiro = new IntersectionObserver(([v]) => { naTela = v.isIntersecting; }, { threshold: 0.35 }); olheiro.observe(palco);

  /* ---------- abertura ---------- */
  // só abre depois de quatro quadros seguidos no ritmo certo, ou de meio segundo
  const calmaria = () => new Promise((pronto) => { let antes = 0, bons = 0; const inicio = performance.now(); requestAnimationFrame(function olha(t) { bons = antes && t - antes < 24 ? bons + 1 : 0; antes = t; if (bons >= 4 || performance.now() - inicio > 500 || morto) pronto(); else requestAnimationFrame(olha); }); });
  let largura = 0, altura = 0; const vigia = new ResizeObserver(() => { if (aberta && (palco.clientWidth !== largura || palco.clientHeight !== altura)) { largura = palco.clientWidth; altura = palco.clientHeight; mede(); } });
  (async () => {
    const fonte = Promise.race([document.fonts.load("900 100px 'Sofia Cartaz'", 'UM CLIQUE'), espera(3000)]).then(() => { if (!morto) soma(0.25); });
    const modelo = Promise.race([import('./tecla3d').then((m) => { if (morto) throw new Error('saiu'); soma(0.3); return m.criaTecla(canvas, mundos[0].tecla); }), espera(6000).then(() => { throw new Error('demorou'); })]);
    const [, r] = await Promise.allSettled([fonte, modelo]); if (morto) return;
    if (r.status === 'fulfilled') { tecla3d = r.value; em(canvas, 'webglcontextlost', () => { tecla3d = null; canvas.hidden = true; foto.hidden = false; }); }
    else { canvas.hidden = true; foto.src = `/abertura/tecla-${mundos[0].nome}.webp`; foto.hidden = false; await foto.decode?.().catch(() => {}); }
    preparaSom(); mede(); largura = W; altura = H; vigia.observe(palco); camadas[0].el.classList.add('viva'); legendas.forEach((l, i) => { l.inert = i !== 0; }); dicaTexto.textContent = convite();
    if (pouco.matches) fundo = 0; tecla3d?.desenha({ fundo: 0 }); tecla3d?.desenha({ fundo }); tecla3d?.termina(); await calmaria(); if (morto) return;
    await encaixa(); if (morto) return;
    // um gesto só: o símbolo encaixa, voa para o canto, e a tecla sobe de dentro da página empurrando as letras
    await pousa(logo); if (morto) return; aberta = true; palco.classList.add('aberta'); const max = fim(); if (!pouco.matches) camadas[0].letras.forEach((_, i) => camadas[0].anima.push(entraLetra(camadas[0], i, Math.max(0, chega(...camadas[0].pontos[i], 760, max) - 70))));
    meta = 0; acorda(); depois(380, () => legendas[atual].classList.add('viva'));
    // enquanto ninguém aperta, a tecla dá uma cutucada de vez em quando
    const cutuca = () => { if (mexeu || pouco.matches) return; if (!document.hidden && naTela && !rolado) { meta = 0.26; acorda(); depois(120, () => { if (!apertou) { meta = rolado; acorda(); } }); } depois(4600, cutuca); }; depois(3600, cutuca);
  })();

  return { afunda(k) { if (k === rolado) return; rolado = k; if (aberta && !apertou) { meta = k; acorda(); } }, fim() { morto = true; cancelAnimationFrame(pedido); relogios.forEach(clearTimeout); ouve.forEach((f) => f()); vigia.disconnect(); olheiro.disconnect(); camadas.forEach((c) => c.anima.forEach((a) => a.cancel())); tecla3d?.fim(); } };
}
