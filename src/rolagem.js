// Rolar é apertar. Um relógio só para a página inteira: ele suaviza a roda do mouse, leva os links até a cena certa
// e conta a cada cena quanto dela já passou. Quando nada muda, ele dorme.
import { useLayoutEffect, useRef } from 'react';

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const mix = (a, b, k) => a + (b - a) * k;
/** Quanto do trecho [a, b] já passou, de 0 a 1. */
export const fase = (t, a, b) => clamp((t - a) / (b - a));
export const suave = (k) => k * k * (3 - 2 * k);
/** Passa um pouco do ponto e volta, como tecla que sobe. */
export const mola = (k) => 1 + 2.3 * (k - 1) ** 3 + 1.3 * (k - 1) ** 2;
const freia = (k) => 1 - (1 - k) ** 3;

export const pouco = matchMedia('(prefers-reduced-motion: reduce)');
const cenas = new Set(); let regua = null;
let y = 0, vh = 1, svh = 1, max = 0, alvo = 0, posto = 0, andando = false, voo = null, pedido = 0, antes = 0, volta = 0;

const poe = () => { posto = y; scrollTo({ top: y, behavior: 'instant' }); };
function quadro(agora) {
  pedido = 0; const dt = Math.min(0.05, antes ? (agora - antes) / 1000 : 1 / 60); antes = agora;
  if (voo) { voo.t0 ??= agora; const k = clamp((agora - voo.t0) / voo.dura), e = k < 0.5 ? 4 * k ** 3 : 1 - (2 - 2 * k) ** 3 / 2; y = mix(voo.de, voo.ate, e); poe(); if (k === 1) voo = null; }
  else if (andando && Math.abs(scrollY - posto) < 4) { y += (alvo - y) * (1 - Math.exp(-dt * 7.5)); if (Math.abs(alvo - y) < 0.4) { y = alvo; andando = false; } poe(); }
  else { andando = false; y = scrollY; } // barra de rolagem, teclado ou dedo: manda quem rolou
  for (const c of cenas) c.passo();
  if (voo || andando) acorda(); else antes = 0;
}
const acorda = () => { pedido ||= requestAnimationFrame(quadro); };
const larga = () => { voo = null; andando = false; };

function mede() {
  vh = innerHeight; svh = regua?.offsetHeight || vh; max = document.documentElement.scrollHeight - vh; y = scrollY; volta++;
  for (const c of cenas) c.mede(); for (const c of cenas) c.passo(true);
}

/** Leva a página até um ponto. Qualquer toque ou giro da roda interrompe. */
export function voa(ate) {
  ate = clamp(ate, 0, max); if (pouco.matches) { scrollTo({ top: ate, behavior: 'instant' }); return; }
  andando = false; const de = scrollY; if (Math.abs(ate - de) < 1) return; voo = { de, ate, dura: clamp(620 + Math.abs(ate - de) * 0.16, 700, 1700) }; acorda();
}

export function ligaRolagem(raiz) {
  regua = Object.assign(document.createElement('i'), { ariaHidden: 'true' }); regua.style.cssText = 'position:fixed;top:0;left:0;width:0;height:100vh;height:100svh;visibility:hidden;pointer-events:none'; document.body.append(regua);
  const roda = (e) => {
    if (e.ctrlKey || e.metaKey || e.defaultPrevented || pouco.matches || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    e.preventDefault(); if (voo || !andando) { voo = null; y = alvo = posto = scrollY; }
    alvo = clamp(alvo + e.deltaY * (e.deltaMode === 1 ? 34 : e.deltaMode === 2 ? vh * 0.9 : 1), 0, max); andando = true; acorda();
  };
  const rolou = () => { if (!voo && !andando) acorda(); }, tecla = (e) => { if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' ', 'Tab'].includes(e.key)) larga(); };
  const vigia = new ResizeObserver(mede); vigia.observe(raiz); mede();
  addEventListener('wheel', roda, { passive: false }); addEventListener('scroll', rolou, { passive: true }); addEventListener('touchstart', larga, { passive: true }); addEventListener('keydown', tecla); addEventListener('resize', mede); pouco.addEventListener('change', mede);
  return () => { vigia.disconnect(); regua.remove(); regua = null; larga(); cancelAnimationFrame(pedido); pedido = 0; removeEventListener('wheel', roda); removeEventListener('scroll', rolou); removeEventListener('touchstart', larga); removeEventListener('keydown', tecla); removeEventListener('resize', mede); pouco.removeEventListener('change', mede); };
}

/**
 * Uma cena. Se ela for mais alta que a tela, o palco fica preso enquanto a rolagem conta a história.
 * f({ entra, p, sai, curso, em }) é chamada só quando algo mudou:
 *   entra  0 a 1 enquanto a cena sobe pela tela
 *   p      0 a 1 enquanto o palco está preso
 *   sai    0 a 1 enquanto a próxima cena passa por cima
 *   em(el) 0 a 1 enquanto um elemento atravessa a tela, de baixo para cima
 * `parado` é o momento mostrado com movimento reduzido, e `chega` é onde os links do menu param.
 */
function criaCena(el, f, { parado = 1, chega = 0 }) {
  const palco = el.querySelector(':scope > .palco') ?? el, letras = [...el.querySelectorAll('.sobe b')], sobem = [...el.querySelectorAll('[data-sobe]')], onde = new Map();
  let topo = 0, alto = 1, fixa = 0, curso = 0, medida = 0, antes = '', solto = parado;
  const lugar = (a) => { let t = 0, n = a; while (n && n !== el) { t += n.offsetTop; n = n.offsetParent; } return [t, a.offsetHeight]; };
  const em = (a) => { if (medida !== volta) { onde.clear(); medida = volta; } let l = onde.get(a); if (!l) onde.set(a, l = lugar(a)); return clamp((y + vh - topo - l[0]) / (vh + l[1])); };
  const c = {
    el,
    mede() { const h = palco === el ? 0 : palco.offsetHeight; topo = el.offsetTop; let n = el.offsetParent; while (n) { topo += n.offsetTop; n = n.offsetParent; } alto = el.offsetHeight; fixa = Math.min(0, svh - h); curso = h ? parseFloat(getComputedStyle(el).height) - parseFloat(getComputedStyle(el).paddingBottom) - h : 0; if (curso < 4 || pouco.matches) curso = 0; if (palco !== el) palco.style.setProperty('--fixa', `${fixa}px`); },
    passo(forca) {
      const calmo = pouco.matches, entra = calmo ? 1 : clamp((y + vh - topo) / vh), sai = calmo ? 0 : clamp((y + vh - topo - alto) / vh), p = curso ? clamp((y - topo - fixa) / curso) : calmo ? solto : entra === 1 ? 1 : 0;
      const nova = `${entra.toFixed(4)} ${p.toFixed(5)} ${sai.toFixed(4)} ${entra > 0 && sai < 1 && !calmo ? y.toFixed(1) : ''}`; if (nova === antes && !forca) return; antes = nova;
      const n = letras.length; letras.forEach((l, i) => { const k = fase(entra, 0.3 + (i / n) * 0.3, 0.62 + (i / n) * 0.3); l.style.transform = k < 1 ? `scale(1, ${Math.max(0, mola(k)).toFixed(3)})` : ''; });
      sobem.forEach((s, i) => { const k = freia(fase(entra, 0.42 + (i / sobem.length) * 0.26, 0.74 + (i / sobem.length) * 0.26)); s.style.transform = k < 1 ? `translateY(${((1 - k) * 90).toFixed(1)}px)` : ''; s.style.opacity = k < 1 ? k.toFixed(3) : ''; });
      // a cena de trás afunda, como tecla, enquanto a próxima passa por cima
      if (palco === el) el.style.transform = sai ? `translateY(${(sai * vh * 0.3).toFixed(1)}px)` : ''; else { palco.style.transform = sai ? `translateY(${(sai * vh * 0.26).toFixed(1)}px) scale(${(1 - sai * 0.07).toFixed(4)})` : ''; palco.style.opacity = sai ? (1 - sai * 0.55).toFixed(3) : ''; }
      f?.({ entra, p, sai, curso, em, calmo });
    },
    vai(q) { if (curso) voa(topo + fixa + curso * q); else if (pouco.matches) { solto = q; c.passo(true); } },
    chega: () => topo + (curso ? fixa + curso * chega : 0),
    fim() { cenas.delete(c); },
  };
  cenas.add(c); if (regua) { c.mede(); c.passo(true); } return c;
}

/** `const [ref, vai] = useCena(f)`: `vai(p)` leva a rolagem até aquele momento da cena, então clicar e rolar contam a mesma história. */
export function useCena(f, opcoes = {}) {
  const el = useRef(null), agora = useRef(f), cena = useRef(null); agora.current = f;
  useLayoutEffect(() => { cena.current = criaCena(el.current, (e) => agora.current?.(e), opcoes); return () => cena.current.fim(); }, []);
  return [el, (p) => cena.current?.vai(p)];
}

/** Onde um link interno deve parar. */
export const chegada = (el) => [...cenas].find((c) => c.el === el)?.chega() ?? el.getBoundingClientRect().top + scrollY;

/** Acende letras ou palavras uma a uma: apagadas no começo, todas acesas em 1. */
export const acende = (pedacos, k, apagado = 0.16) => { const n = pedacos.length, d = Math.max(3, n * 0.22); pedacos.forEach((s, i) => { s.style.opacity = mix(apagado, 1, clamp((k * (n + d) - i) / d)).toFixed(3); }); };
