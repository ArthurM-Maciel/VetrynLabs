// O "clac" da tecla, feito na hora com Web Audio. Nada toca antes do primeiro aperto.
import { useSyncExternalStore } from 'react';
let ctx, ruido, ligado = true;
// o botão existe na abertura e no menu: os dois mostram o mesmo estado
const ouvintes = new Set(), ouve = (f) => { ouvintes.add(f); return () => ouvintes.delete(f); };
const troca = () => { ligado = !ligado; ouvintes.forEach((f) => f()); };
export const useSom = () => [useSyncExternalStore(ouve, () => ligado), troca];
// ligar o áudio leva uns 100 ms, então isso acontece antes da abertura e não no meio do primeiro clique
export function preparaSom() {
  try {
    ctx ??= new (window.AudioContext || window.webkitAudioContext)();
    if (!ruido) { ruido = ctx.createBuffer(1, ctx.sampleRate * 0.05, ctx.sampleRate); const d = ruido.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3; }
  } catch { /* sem áudio, a página segue igual */ }
}
export function clac(desce, tom = 1) {
  if (!ligado) return;
  try {
    preparaSom(); if (ctx.state === 'suspended') ctx.resume();
    const t = ctx.currentTime + 0.002, sai = ctx.createGain(); sai.gain.value = desce ? 0.5 : 0.24; sai.connect(ctx.destination);
    const chia = ctx.createBufferSource(), filtro = ctx.createBiquadFilter(), gc = ctx.createGain(); chia.buffer = ruido; filtro.type = 'bandpass'; filtro.frequency.value = (desce ? 2100 : 3400) * tom; filtro.Q.value = 1.1; gc.gain.setValueAtTime(0.9, t); gc.gain.exponentialRampToValueAtTime(0.001, t + 0.045);
    chia.connect(filtro).connect(gc).connect(sai); chia.start(t);
    const corpo = ctx.createOscillator(), go = ctx.createGain(); corpo.frequency.setValueAtTime((desce ? 210 : 340) * tom, t); corpo.frequency.exponentialRampToValueAtTime((desce ? 88 : 190) * tom, t + 0.07); go.gain.setValueAtTime(desce ? 0.8 : 0.35, t); go.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
    corpo.connect(go).connect(sai); corpo.start(t); corpo.stop(t + 0.1); chia.stop(t + 0.06);
  } catch { /* sem áudio, a página segue igual */ }
}
