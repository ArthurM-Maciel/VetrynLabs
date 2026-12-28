import { Fragment, useEffect, useRef } from 'react';
import { pessoas } from '../dados';
import { acende, fase, mola, useCena } from '../rolagem';
import { Cartaz } from './pecas';
import './DoOutroLado.css';

export default function DoOutroLado() {
  const pessoa = useRef([]), foto = useRef([]), texto = useRef([]), partes = useRef([]);
  // cada um sobe de trás da borda e cumprimenta. Depois a rolagem escreve quem ele é: nome, cargo, texto e links. O Arthur vai um pouco na frente
  const [cena, vai] = useCena(({ entra, p, curso, em, calmo }) => pessoas.forEach((_, n) => {
    const $ = (s) => [...texto.current[n].querySelectorAll(s)]; partes.current[n] ??= { nome: $('.cartaz b'), cargo: $('.cargo i'), frase: $('.lado-sobre i'), links: $('li') };
    const { nome, cargo, frase, links } = partes.current[n], t = calmo ? 1 : curso ? fase(p, n * 0.1, 0.9 + n * 0.1) : fase(em(texto.current[n]), 0.03, 0.27), sobe = calmo ? 1 : curso ? fase(entra, 0.4 + n * 0.12, 0.94 + n * 0.06) * 0.7 + fase(p, n * 0.04, 0.1 + n * 0.04) * 0.3 : fase(em(pessoa.current[n]), 0.02, 0.4);
    pessoa.current[n].style.transform = sobe < 1 ? `translateY(${((1 - mola(sobe)) * 85).toFixed(1)}%)` : ''; foto.current[n].classList.toggle('chegou', sobe > 0.96);
    nome.forEach((l, i) => { const k = fase(t, 0.1 + i * 0.016, 0.2 + i * 0.016); l.style.transform = k < 1 ? `scale(1, ${Math.max(0, mola(k)).toFixed(3)})` : ''; });
    acende(cargo, fase(t, 0.3, 0.42), 0); acende(frase, fase(t, 0.42, 0.74)); links.forEach((l, i) => { const k = fase(t, 0.74 + i * 0.05, 0.82 + i * 0.05); l.style.opacity = k.toFixed(3); l.style.transform = `translateY(${((1 - k) * 22).toFixed(1)}px)`; });
  }), { chega: 0.95 });
  // quem está do outro lado presta atenção em você: os dois se inclinam para onde o mouse vai
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    const mexe = (e) => pessoas.forEach(({ meio }, n) => { const x = e.clientX / innerWidth - meio, y = e.clientY / innerHeight - 0.5; foto.current[n].parentElement.style.transform = `translate(${(x * 26).toFixed(1)}px, ${(Math.max(0, y) * 14).toFixed(1)}px) rotate(${(x * 5).toFixed(2)}deg)`; });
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
          {pessoas.map((q, n) => (
            <Fragment key={q.id}>
              <div className={`pessoa ${q.id}`}><div className="pessoa-sobe" ref={(e) => { pessoa.current[n] = e; }}><div className="pessoa-olha"><img ref={(e) => { foto.current[n] = e; }} src={q.foto} width={q.w} height={q.h} alt={q.alt} loading="lazy" decoding="async" /></div></div></div>
              <div className={`lado-texto texto-${q.id}`} ref={(e) => { texto.current[n] = e; }}>
                <h3><span className="sr">{q.nome}</span><Cartaz r={5.065} palavras={q.nome.toUpperCase().split(' ').map((t) => ({ t, c: .165 }))} /></h3>
                <p className="sub cargo"><span className="sr">{q.cargo}</span><span aria-hidden="true">{[...q.cargo].map((l, i) => <i key={i}>{l}</i>)}</span></p>
                <p className="guia lado-sobre"><span className="sr">{q.texto}</span><span aria-hidden="true">{q.texto.split(' ').map((w, i) => <span key={i}>{i > 0 && ' '}<i>{w}</i></span>)}</span></p>
                {/* quem chega aqui pelo teclado vê a cena já escrita */}
                <ul onFocus={(e) => { if (e.target.matches(':focus-visible')) vai(0.95); }}>{q.links.map((l) => <li key={l.nome}><a href={l.href} target="_blank" rel="noopener noreferrer" aria-label={`${l.nome} de ${q.nome}`}><span className="linha fixa">{l.nome}</span></a></li>)}</ul>
              </div>
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
