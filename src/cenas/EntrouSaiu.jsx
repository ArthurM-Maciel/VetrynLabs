import { useRef, useState } from 'react';
import Logo from '../Logo';
import { fase, mola, suave, useCena } from '../rolagem';
import { Aviso, Cartaz, Troca, useAperto } from './pecas';
import './EntrouSaiu.css';

const portas = ['E-mail', 'Sistemas', 'Ferramentas', 'Permissões'];
// A rolagem aperta a tecla e segura. Enquanto ela está no fundo, os acessos acendem um por um. Depois a Ana sai e eles se apagam.
const ABERTO = 0.5, VIRA = 0.6;

export default function EntrouSaiu() {
  const [dentro, setDentro] = useState(true), [apertou, setApertou] = useState(false), luzes = useRef([]), foto = useRef(null), pendura = useRef(null);
  const [cena, vai] = useCena(({ entra, p }) => {
    const desce = fase(entra, 0.35, 1);
    pendura.current.style.transform = desce < 1 ? `translateY(${((mola(desce) - 1) * 135).toFixed(2)}%) rotate(${((1 - desce) * 9).toFixed(2)}deg)` : '';
    luzes.current.forEach((l, i) => l.style.setProperty('--q', (suave(fase(p, 0.05 + i * 0.09, 0.15 + i * 0.09)) - suave(fase(p, VIRA + 0.04 + (3 - i) * 0.07, VIRA + 0.12 + (3 - i) * 0.07))).toFixed(3)));
    const funda = Math.max(fase(p, 0.01, 0.05) - fase(p, 0.42, 0.46), fase(p, VIRA - 0.03, VIRA) - fase(p, 0.93, 0.97));
    foto.current.style.transform = `translateX(${(-Math.round(funda * 6) * 100) / 7}%)`;
    setDentro(p < VIRA);
  }, { parado: ABERTO });
  const [fundo, aperta] = useAperto(() => { setApertou(true); vai(dentro ? 1 : ABERTO); }), n = dentro ? 0 : 1;
  return (
    <section className="cena longa entrou" ref={cena} data-barra="#0b3b25" data-dentro={dentro} aria-labelledby="t-entrou">
      <div className="palco">
        <div className="miolo">
          <div className="pendura" ref={pendura} aria-hidden="true">
            <i className="cordao" />
            <div className="cracha">
              <Logo className="cracha-logo" />
              <Cartaz palavras={[{ t: 'ANA' }]} />
              <p>Financeiro</p>
              <Troca qual={n}>Começou hoje<>Saiu hoje</></Troca>
            </div>
          </div>
          <button type="button" className={`tecla-branca ${fundo ? 'fundo' : ''}`} onClick={aperta} data-cursor="some" aria-label={dentro ? 'Apertar: a Ana saiu' : 'Apertar: a Ana entrou'}>
            <span><img ref={foto} src="/abertura/tecla-aperto.webp" width="4480" height="640" alt="" loading="lazy" decoding="async" /></span>
          </button>
          <Troca qual={n} as="h2" filho="span" className="frase entrou-frase">
            <span id="t-entrou"><i>Entrou gente nova? </i><i>Um clique abre tudo.</i></span>
            <><i>Saiu alguém? </i><i>Outro clique fecha tudo.</i></>
          </Troca>
          <ul className="portas">{portas.map((p, i) => <li key={p}><span className="porta">{p}<span className="luz" ref={(el) => { luzes.current[i] = el; }} aria-hidden="true"><span>{p}</span></span></span></li>)}</ul>
          <div className="entrou-pe">
            <Troca qual={n} className="sub entrou-dica"><p onClick={aperta}>Aperte: <span>a Ana saiu</span></p><p onClick={aperta}>Aperte: <span>a Ana entrou</span></p></Troca>
            <Troca qual={n} className="entrou-apoio"><p><span className="so-pc">E-mail, sistemas e permissões no primeiro dia.</span><span className="so-cel">Acesso certo já no primeiro dia.</span></p><p>Nenhum acesso esquecido aberto.</p></Troca>
          </div>
        </div>
      </div>
      <Aviso apertou={apertou} texto={dentro ? 'A Ana entrou. Todos os acessos foram abertos.' : 'A Ana saiu. Todos os acessos foram fechados.'} />
    </section>
  );
}
