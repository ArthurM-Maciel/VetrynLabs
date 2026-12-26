// A tela de carregamento. O desenho dela está no index.html, para aparecer antes de qualquer script.
// A peça de cima flutua enquanto carrega. Quando tudo está pronto ela encaixa, e o símbolo voa até o lugar do logo no topo.
import { LARGURA, SIMBOLO } from './Logo';
import { pouco } from './rolagem';

const MINIMO = 700; // ms desde o início da visita: menos que isso, a tela só piscaria
const el = document.getElementById('carga'), simbolo = el?.querySelector('div'), peca = el?.querySelector('.peca'), linha = el?.querySelector('i');
let quanto = 0.2; linha?.style.setProperty('--k', quanto);

/** Avança a linha: cada parte que chega soma um pedaço. */
export const soma = (k) => { quanto = Math.min(0.92, quanto + k); linha?.style.setProperty('--k', quanto); };
export const tira = () => { el?.remove(); document.documentElement.classList.remove('pousando'); document.documentElement.classList.add('pronto'); };

/** O clique: a peça de cima desce até as laterais e o símbolo inteiro cede um pouco. */
export async function encaixa() {
  if (!el?.isConnected) return;
  const falta = MINIMO - performance.now(); if (falta > 0 && !pouco.matches) await new Promise((r) => setTimeout(r, falta));
  linha.style.setProperty('--k', 1); if (pouco.matches) return;
  const de = getComputedStyle(peca).transform; peca.style.animation = 'none'; peca.style.transform = 'none';
  peca.animate([{ transform: de, easing: 'cubic-bezier(.3, 0, .5, 1)' }, { transform: 'translateY(-19px)', offset: 0.45, easing: 'cubic-bezier(.6, 0, .9, .5)' }, { transform: 'none' }], { duration: 300 });
  await simbolo.animate([{ transform: 'none', offset: 0.6, easing: 'cubic-bezier(.2, .8, .4, 1)' }, { transform: 'translateY(7px)', offset: 0.75, easing: 'ease-in-out' }, { transform: 'none' }], { duration: 420 }).finished;
}

/** O símbolo vai até o logo do topo. A espera termina quando ele já saiu do centro, para não cruzar com as letras. Quem já desceu a página só vê a tela sumir. */
export async function pousa(marca) {
  if (!el?.isConnected) return; const raiz = document.documentElement; raiz.classList.add('pronto'); el.style.pointerEvents = 'none'; el.removeAttribute('role'); el.querySelector('a').remove(); linha.style.opacity = 0;
  if (pouco.matches || scrollY > 8) { el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: pouco.matches ? 1 : 260, fill: 'forwards' }).finished.then(tira); return; }
  // o fundo da abertura tem a mesma cor, então ele pode sair sem ninguém notar
  el.style.background = 'none'; raiz.classList.add('pousando');
  const a = simbolo.getBoundingClientRect(), b = marca.querySelector('svg').getBoundingClientRect(), escala = (b.width * SIMBOLO) / LARGURA / a.width;
  simbolo.animate([{ transform: 'none' }, { transform: `translate(${b.left - a.left}px, ${b.top - a.top}px) scale(${escala})` }], { duration: 640, easing: 'cubic-bezier(.6, 0, .1, 1)', fill: 'forwards' }).finished.then(tira);
  await new Promise((r) => setTimeout(r, 330));
}
