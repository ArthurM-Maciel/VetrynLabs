import { useRef } from 'react';
import { pedidos, whatsapp } from '../dados';
import { clac } from '../abertura/som';
import { useCena } from '../rolagem';
import { Cartaz } from './pecas';
import './SuaVez.css';

export default function SuaVez({ pedido, pede }) {
  const [cena] = useCena();
  const enter = useRef(null), p = pedidos.find((x) => x.id === pedido), frase = `${p.quero}.`;
  const teclado = (e) => { if (e.key === 'Enter') { e.preventDefault(); enter.current.click(); } };
  return (
    <section className="cena vez" id="contato" ref={cena} tabIndex={-1} data-barra="#0b3b25" aria-labelledby="t-vez">
      <div className="palco"><div className="miolo">
        <h2><span className="sr" id="t-vez">Sua vez</span><Cartaz sobe r={2.534} esp={.07} palavras={[{ t: 'SUA', c: .7645 }, { t: 'VEZ', c: .7645 }]} /></h2>
        <div className="vez-guia"><p className="sub" id="vez-como">Escolha uma tecla e a mensagem se escreve.</p><p className="so-pc">Aperte Enter e ela vai para o nosso WhatsApp.</p></div>
        <fieldset className="teclado" aria-describedby="vez-como">
          <legend className="sr">O que você quer?</legend>
          {pedidos.map((x) => (
            <label className="tecla-plana" key={x.id} data-sobe>
              <input type="radio" name="pedido" value={x.id} checked={x.id === pedido} onChange={() => { clac(true); pede(x.id); }} onKeyDown={teclado} />
              <span>{x.tecla}</span>
            </label>
          ))}
        </fieldset>
        <div className="envio">
          <p className="barra" data-sobe><span><span aria-live="polite">Oi, Vetryn! Quero <span className="sr">{frase}</span><span key={p.id} className="digita" aria-hidden="true">{frase.split(' ').map((w, i, t) => { const antes = t.slice(0, i).join(' ').length; return <span key={i}>{[...w].map((l, j) => <i key={j} style={{ '--i': antes + j }}>{l}</i>)}{i < t.length - 1 && ' '}</span>; })}</span></span></span></p>
          <a className="enter" data-sobe ref={enter} href={whatsapp(`Oi, Vetryn! Quero ${frase}`)} target="_blank" rel="noopener noreferrer" onClick={() => clac(true, .8)} aria-label="Enter: enviar pelo WhatsApp">
            <span>Enter<svg viewBox="0 0 28 26" aria-hidden="true"><path d="M26 1v11a4 4 0 0 1-4 4H3m7-8-8 8 8 8" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
          </a>
        </div>
      </div></div>
    </section>
  );
}
