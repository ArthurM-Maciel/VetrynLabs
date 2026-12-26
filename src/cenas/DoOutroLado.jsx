import { useEffect, useRef } from 'react';
import { enzo } from '../dados';
import { acende, fase, mola, useCena } from '../rolagem';
import { Cartaz } from './pecas';
import './DoOutroLado.css';

export default function DoOutroLado() {
  const pessoa = useRef(null), foto = useRef(null), texto = useRef(null), partes = useRef(null);
  // a pessoa sobe de trás da borda e acena. Depois a rolagem escreve quem ela é: nome, cargo, texto e links
  const [cena, vai] = useCena(({ entra, p, curso, em, calmo }) => {
    const $ = (s) => [...texto.current.querySelectorAll(s)]; partes.current ??= { nome: $('.cartaz b'), cargo: $('.cargo i'), frase: $('.lado-sobre i'), links: $('li') };
    const { nome, cargo, frase, links } = partes.current, t = calmo ? 1 : curso ? p : fase(em(texto.current), 0.03, 0.27), sobe = calmo ? 1 : curso ? fase(entra, 0.45, 1) * 0.7 + fase(p, 0, 0.12) * 0.3 : fase(em(pessoa.current), 0.02, 0.4);
    pessoa.current.style.transform = sobe < 1 ? `translateY(${((1 - mola(sobe)) * 85).toFixed(1)}%)` : ''; foto.current.classList.toggle('chegou', sobe > 0.96);
    nome.forEach((l, i) => { const k = fase(t, 0.1 + i * 0.016, 0.2 + i * 0.016); l.style.transform = k < 1 ? `scale(1, ${Math.max(0, mola(k)).toFixed(3)})` : ''; });
    acende(cargo, fase(t, 0.3, 0.42), 0); acende(frase, fase(t, 0.42, 0.74)); links.forEach((l, i) => { const k = fase(t, 0.74 + i * 0.05, 0.82 + i * 0.05); l.style.opacity = k.toFixed(3); l.style.transform = `translateY(${((1 - k) * 22).toFixed(1)}px)`; });
  }, { chega: 0.95 });
  // quem está do outro lado presta atenção em você: ele se inclina para onde o mouse vai
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    const el = foto.current.parentElement, mexe = (e) => { const x = e.clientX / innerWidth - 0.35, y = e.clientY / innerHeight - 0.5; el.style.transform = `translate(${(x * 26).toFixed(1)}px, ${(Math.max(0, y) * 14).toFixed(1)}px) rotate(${(x * 5).toFixed(2)}deg)`; };
    const alvo = cena.current; alvo.addEventListener('pointermove', mexe, { passive: true }); return () => alvo.removeEventListener('pointermove', mexe);
  }, []);
  return (
    <section className="cena longa lado" id="quem-somos" ref={cena} tabIndex={-1} data-barra="#8ff0bd" aria-labelledby="t-lado">
      <div className="palco">
        <div className="miolo">
          <h2><span className="sr" id="t-lado">Do outro lado do clique tem gente</span>
            <Cartaz sobe r={4.848} palavras={[{ t: 'DO', c: .3012 }, { t: 'OUTRO', c: .3012 }, { t: 'LADO', c: .3012 }]} />
            <span className="frase lado-frase" aria-hidden="true">do clique tem&nbsp;gente.</span>
          </h2>
          <div className="pessoa"><div className="pessoa-sobe" ref={pessoa}><div className="pessoa-olha"><img ref={foto} src={enzo.foto} width="898" height="1078" alt="Avatar de Enzo acenando, de óculos e moletom preto" loading="lazy" decoding="async" /></div></div></div>
          <div className="lado-texto" ref={texto}>
            <h3><span className="sr">{enzo.nome}</span><Cartaz r={4.067} palavras={enzo.nome.toUpperCase().split(' ').map((t) => ({ t, c: .165 }))} /></h3>
            <p className="sub cargo"><span className="sr">{enzo.cargo}</span><span aria-hidden="true">{[...enzo.cargo].map((l, i) => <i key={i}>{l}</i>)}</span></p>
            <p className="guia lado-sobre"><span className="sr">{enzo.texto}</span><span aria-hidden="true">{enzo.texto.split(' ').map((w, i) => <span key={i}>{i > 0 && ' '}<i>{w}</i></span>)}</span></p>
            {/* quem chega aqui pelo teclado vê a cena já escrita */}
            <ul onFocus={(e) => { if (e.target.matches(':focus-visible')) vai(0.95); }}>{enzo.links.map((l) => <li key={l.nome}><a href={l.href} target="_blank" rel="noopener noreferrer" aria-label={`${l.nome} de ${enzo.nome}`}><span className="linha fixa">{l.nome}</span></a></li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}
