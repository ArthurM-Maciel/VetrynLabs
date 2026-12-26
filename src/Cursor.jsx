import { useEffect, useRef } from 'react';
import './Cursor.css';

// A ponta é o V da tecla, desenhada pelo próprio sistema (`cursor: url()`), então nunca atrasa.
// O que vem atrás dela é uma tecla: acompanha de longe, abre sobre o que dá para clicar e afunda no aperto.
export default function Cursor() {
  const tecla = useRef(null);
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const el = tecla.current, rotulo = el.querySelector('span'), raiz = document.documentElement, calmo = matchMedia('(prefers-reduced-motion: reduce)');
    let x = 0, y = 0, mx = 0, my = 0, pedido = 0, antes = 0, viu = false;
    const olha = (alvo) => {
      const toca = alvo?.closest?.('a, button, label, [data-cursor]'), fala = toca?.closest('[data-cursor]')?.dataset.cursor ?? '', cena = alvo?.closest?.('.cena, .abertura, .rodape, .menu-painel');
      const modo = fala === 'some' ? 'some' : fala ? 'fala' : toca ? 'toca' : 'anda'; if (el.dataset.modo !== modo) el.dataset.modo = modo; if (fala && fala !== 'some') rotulo.textContent = fala; if (cena) el.style.color = getComputedStyle(cena).color;
    };
    const quadro = (t) => { pedido = 0; const dt = Math.min(0.05, antes ? (t - antes) / 1000 : 1 / 60), k = calmo.matches ? 1 : 1 - Math.exp(-dt * 13); antes = t; x += (mx - x) * k; y += (my - y) * k; el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`; if (Math.abs(mx - x) + Math.abs(my - y) > 0.2) pedido = requestAnimationFrame(quadro); else antes = 0; };
    const mexe = (e) => { if (e.pointerType !== 'mouse') return; mx = e.clientX; my = e.clientY; if (!viu) { viu = true; x = mx; y = my; raiz.classList.add('com-cursor'); } olha(e.target); pedido ||= requestAnimationFrame(quadro); };
    let relogio = 0; const rolou = () => { if (!viu) return; clearTimeout(relogio); relogio = setTimeout(() => olha(document.elementFromPoint(mx, my)), 90); };
    const desce = () => el.classList.add('fundo'), sobe = () => el.classList.remove('fundo'), saiu = () => { viu = false; raiz.classList.remove('com-cursor'); };
    addEventListener('pointermove', mexe, { passive: true }); addEventListener('scroll', rolou, { passive: true }); addEventListener('pointerdown', desce); addEventListener('pointerup', sobe); addEventListener('pointercancel', sobe); raiz.addEventListener('mouseleave', saiu);
    return () => { cancelAnimationFrame(pedido); clearTimeout(relogio); saiu(); removeEventListener('pointermove', mexe); removeEventListener('scroll', rolou); removeEventListener('pointerdown', desce); removeEventListener('pointerup', sobe); removeEventListener('pointercancel', sobe); raiz.removeEventListener('mouseleave', saiu); };
  }, []);
  return <div className="cursor" ref={tecla} data-modo="anda" aria-hidden="true"><i /><span /></div>;
}
