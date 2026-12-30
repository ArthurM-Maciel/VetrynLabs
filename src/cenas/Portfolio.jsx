import { useEffect, useRef } from 'react';
import { projetos } from '../dados';
import { linkPara } from '../pagina';
import { fase, mola, useCena } from '../rolagem';
import { Cartaz } from './pecas';
import './Portfolio.css';

/** A foto mostra a tela inteira do projeto. Nos que se transformam com a rolagem, um vídeo curto e mudo toca só enquanto está à vista. */
function Projeto({ p, className }) {
  const video = useRef(null);
  useEffect(() => {
    const v = video.current; if (!v || matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData) return;
    const toca = () => v.classList.add('toca'); v.addEventListener('playing', toca);
    const olho = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.45 }); olho.observe(v);
    return () => { olho.disconnect(); v.removeEventListener('playing', toca); };
  }, []);
  return (
    <a className={`projeto ${className}`} href={p.href} target="_blank" rel="noopener noreferrer">
      <span className="projeto-foto" data-cursor="Abrir">
        <span className="projeto-anda">
          <img src={`${p.foto}.webp`} srcSet={`${p.foto}-m.webp 1000w, ${p.foto}.webp 2000w`} sizes="(max-width: 700px) 94vw, 46vw" width="2000" height="1250" alt="" loading="lazy" decoding="async" />
          {p.video && <video ref={video} src={`${p.foto}.mp4`} width="1280" height="800" muted loop playsInline preload="none" tabIndex={-1} aria-hidden="true" />}
        </span>
      </span>
      <b><span className="linha">{p.nome}</span></b><span className="projeto-texto">{p.texto}</span>
    </a>
  );
}

export default function Portfolio() {
  const lista = useRef(null), pecas = useRef(null);
  const [cena] = useCena(({ em, calmo }) => {
    pecas.current ??= [...lista.current.querySelectorAll('.projeto, .vaga')].map((el) => ({ el, foto: el.querySelector('.projeto-foto'), anda: el.querySelector('.projeto-anda'), dir: innerWidth > 700 && !!el.closest('.coluna-b') }));
    for (const { el, foto, anda, dir } of pecas.current) {
      const q = em(el), k = calmo ? 1 : fase(q, 0, 0.34);
      el.style.transform = calmo ? '' : `translateY(${((1 - k) * 70 + (dir ? (0.5 - q) * 70 : 0)).toFixed(1)}px)`;
      if (foto) { foto.style.transform = k < 1 ? `scale(${(0.86 + 0.14 * mola(k)).toFixed(4)})` : ''; anda.style.transform = `translateY(${(-7.4 * (calmo ? 0 : q)).toFixed(2)}%)`; }
    }
  });
  return (
    <section className="cena portfolio" id="portfolio" ref={cena} tabIndex={-1} data-barra="#04190e" aria-labelledby="t-portfolio">
      <div className="palco">
        <div className="miolo">
          <div className="portfolio-topo">
            <h2><span className="sr" id="t-portfolio">Portfólio</span><Cartaz sobe r={3.551} palavras={[{ t: 'PORTFÓLIO', c: .2816 }]} /></h2>
            <p className="ressalva">Algumas das coisas que já fizemos. As marcas citadas pertencem aos seus donos.</p>
          </div>
          <div className="projetos" ref={lista}>
            <div className="coluna-a"><Projeto p={projetos.audi} className="audi" /><Projeto p={projetos.aljoale} className="aljoale" /><Projeto p={projetos.geada} className="geada" /><Projeto p={projetos.pagbank} className="pagbank" /></div>
            <div className="coluna-b"><Projeto p={projetos.ferrari} className="ferrari" /><Projeto p={projetos.gume} className="gume" /><Projeto p={projetos.beira} className="beira" /><Projeto p={projetos.ohpe} className="ohpe" /></div>
            {/* com as duas colunas cheias, a vaga do próximo projeto fecha a lista na largura toda */}
            <a className="vaga" {...linkPara('contato')}><span className="frase">O próximo é&nbsp;o&nbsp;seu.</span><b><span className="linha fixa">Começar um projeto</span></b></a>
          </div>
        </div>
      </div>
    </section>
  );
}
