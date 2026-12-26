// O que vale para a página inteira: ir até uma cena e manter a barra do navegador na cor da cena.
import { chegada, voa } from './rolagem';

export function vaiPara(id) {
  const alvo = document.getElementById(id); if (!alvo) return;
  voa(chegada(alvo)); alvo.focus({ preventScroll: true });
}

/** Link interno: rola sem mexer no endereço, para recarregar sempre voltar ao topo. */
export const linkPara = (id, antes) => ({ href: `#${id}`, onClick: (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); antes?.(); vaiPara(id); } });

/** A cor que está no topo da janela pinta a barra do navegador e, ao contrário, o menu: ele contrasta com qualquer cena. */
export function pintaTopo(fundo, tinta) {
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', fundo); document.documentElement.style.background = fundo;
  const menu = document.querySelector('.menu'); menu?.style.setProperty('--capa', tinta); menu?.style.setProperty('--risco', fundo);
}

/** Cada cena diz sua cor em `data-barra`. Vale a que está encostada no topo da janela. */
export function pintaBarra(site) {
  const olho = new IntersectionObserver((vistos) => { for (const v of vistos) if (v.isIntersecting) pintaTopo(v.target.dataset.barra, getComputedStyle(v.target).color); }, { rootMargin: '0px 0px -100% 0px' });
  site.querySelectorAll('[data-barra]').forEach((el) => olho.observe(el)); return () => olho.disconnect();
}
