import { useRef, useState } from 'react';
import { servicos } from '../dados';
import { linkPara } from '../pagina';
import { clamp, fase, mix, suave, useCena } from '../rolagem';
import { clac } from '../abertura/som';
import './Servicos.css';

// Seis teclas que escrevem VETRYN. A rolagem abre uma por vez e as outras ficam à vista, com a letra e o nome.
const N = servicos.length, SOBRA = 0.05, momento = (i) => mix(SOBRA, 1 - SOBRA, i / (N - 1));

export default function Servicos({ pede }) {
  const [aberta, setAberta] = useState(0), cartas = useRef([]);
  const [cena, vai] = useCena(({ entra, p }) => {
    const t = clamp((p - SOBRA) / (1 - 2 * SOBRA)) * (N - 1), i = Math.min(N - 2, Math.floor(t)), g = i + suave(fase(t - i, 0.22, 0.78));
    cartas.current.forEach((c, k) => {
      const perto = clamp(1 - Math.abs(g - k)), chega = fase(entra, 0.4 + k * 0.05, 0.72 + k * 0.05);
      c.style.setProperty('--f', clamp(k - g).toFixed(4)); c.style.setProperty('--v', fase(perto, 0.45, 0.95).toFixed(3)); c.style.setProperty('--n', fase(perto, 0.55, 0.1).toFixed(3)); c.style.setProperty('--a', perto.toFixed(3)); c.style.setProperty('--s', (1 - (1 - chega) ** 3).toFixed(3));
    });
    setAberta(Math.round(g));
  }, { parado: momento(0) });
  return (
    <section className="cena longa servicos" id="servicos" ref={cena} tabIndex={-1} data-barra="#e4ebe1" aria-labelledby="t-servicos">
      <div className="palco">
        <div className="miolo">
          <div className="servicos-topo">
            <h2 className="frase" id="t-servicos">O que a gente faz</h2>
            <p>Para quem quer ser visto e para quem já tem uma equipe grande para cuidar.</p>
          </div>
          <div className="cartas">
            {servicos.map((s, i) => (
              <article className={`carta carta-${i} ${i === aberta ? 'aberta' : ''}`} key={s.letra} ref={(el) => { cartas.current[i] = el; }} style={{ '--k': i }}>
                <h3><button type="button" className="carta-aba" aria-expanded={i === aberta} aria-controls={`carta-${i}`} onClick={() => { clac(true, 1 + i * 0.04); vai(momento(i)); }}>
                  <b aria-hidden="true">{s.letra}</b><span>{s.nome}</span>
                </button></h3>
                <div className="carta-dentro" id={`carta-${i}`} inert={i === aberta ? undefined : ''}>
                  <p className="carta-de" aria-hidden="true">{s.de}</p>
                  <p className="carta-nome" aria-hidden="true">{s.nome}</p>
                  <p className={s.itens ? 'guia' : 'frase carta-frase'}>{s.texto}</p>
                  {s.itens && <ul>{s.itens.map((x) => <li key={x}>{x}</li>)}</ul>}
                  <a {...linkPara('contato', () => pede(s.pedido))}><span className="linha fixa">{s.chama}</span></a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
