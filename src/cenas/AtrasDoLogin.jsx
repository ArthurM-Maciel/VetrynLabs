import { useRef } from 'react';
import { casos } from '../dados';
import { fase, useCena } from '../rolagem';
import { Cartaz } from './pecas';
import './AtrasDoLogin.css';

/** O título começa como senha. Cada letra já ocupa o seu lugar, então nada se mexe quando ela aparece. */
function Segredo({ texto }) {
  return (
    <h3 className="frase segredo">
      <span className="sr">{texto}</span>
      <span aria-hidden="true">{texto.split(' ').map((p, i) => <span key={i}>{i > 0 && ' '}<span className="inteiro">{[...p].map((l, j) => <i key={j}>{l}</i>)}</span></span>)}</span>
    </h3>
  );
}

export default function AtrasDoLogin() {
  const lista = useRef(null), itens = useRef(null);
  const [cena] = useCena(({ em, calmo }) => {
    itens.current ??= [...lista.current.children].map((li) => ({ li, letras: [...li.querySelectorAll('.segredo i')] }));
    for (const { li, letras } of itens.current) {
      const abertas = Math.round((calmo ? 1 : fase(em(li), 0.16, 0.4)) * letras.length);
      letras.forEach((l, i) => l.classList.toggle('abriu', i < abertas));
    }
  });
  return (
    <section className="cena casos" id="casos" ref={cena} tabIndex={-1} data-barra="#8ff0bd" aria-labelledby="t-casos">
      <div className="palco">
        <div className="miolo">
          <h2><span className="sr" id="t-casos">Atrás do login</span><Cartaz sobe r={4.992} palavras={[{ t: 'ATRÁS', c: .469 }, { t: 'DO', c: .469 }, { t: 'LOGIN', c: .5147 }]} /></h2>
          <p className="sub casos-guia">Estes sistemas são fechados, só entra quem tem senha. Então a gente conta o que eles resolveram.</p>
          <ul className="casos-lista" ref={lista}>
            {casos.map((c) => (
              <li key={c.nome}>
                <p className="caso-setor">{c.setor}</p>
                <Segredo texto={c.nome} />
                <dl><div><dt>Antes</dt><dd>{c.antes}</dd></div><div><dt>Agora</dt><dd>{c.agora}</dd></div></dl>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
