import { useRef, useState } from 'react';
import { fase, mola, useCena } from '../rolagem';
import { Aviso, Cartaz, Troca, useAperto } from './pecas';
import './AquiSim.css';

// O clique bom. A rolagem aperta o botão no meio do caminho e o pedido chega.
const PEDE = 0.42;

export default function AquiSim() {
  const [veio, setVeio] = useState(false), [toque, setToque] = useState(false), [apertou, setApertou] = useState(false), pagina = useRef(null), pao = useRef(null);
  const [cena, vai] = useCena(({ entra, p }) => {
    const k = fase(entra, 0.4, 1); pagina.current.style.transform = k < 1 ? `translateY(${((1 - mola(k)) * 60).toFixed(1)}%) rotate(${((1 - k) * -11).toFixed(2)}deg)` : '';
    pao.current.style.transform = `rotate(${(-28 * (1 - entra) + p * 14).toFixed(2)}deg) translateY(${(Math.sin(p * Math.PI) * -6).toFixed(2)}%)`;
    setToque(p > PEDE - 0.05 && p < PEDE + 0.02); setVeio(p >= PEDE);
  }, { parado: 0 });
  const [fundo, aperta] = useAperto(() => { setApertou(true); vai(veio ? 0.05 : 0.85); }), n = veio ? 1 : 0;
  return (
    <section className="cena longa aqui" ref={cena} data-barra="#14b566" data-veio={veio} aria-labelledby="t-aqui">
      <h2 className="sr" id="t-aqui">Aqui, sim</h2>
      <div className="palco">
        <div className="miolo">
          <Troca qual={n} className="letras aqui-palavra">
            <Cartaz sobe r={3.002} palavras={[{ t: 'AQUI,', c: .63 }, { t: 'SIM', c: .63 }]} />
            <Cartaz r={2.688} palavras={[{ t: 'CHE', c: .722 }, { t: 'GOU', c: .722, junto: true }]} />
          </Troca>

          <div className="exemplo-chega" ref={pagina}>
            <div className="exemplo">
              <i className="pao-gira" ref={pao} aria-hidden="true"><i className="pao"><i /><i /><i /></i></i>
              <p className="exemplo-titulo">Pão quente<br />às 17h</p>
              <p className="exemplo-texto">Sai do forno todo dia.<span className="so-pc"><br />Peça o seu antes que acabe.</span></p>
              <button type="button" className={fundo || toque ? 'fundo' : ''} onClick={aperta}>{veio ? 'Pedido enviado' : 'Quero pão'}</button>
            </div>
          </div>

          <Troca qual={n} className="aqui-esquerda">
            <><p className="sub">Uma página, um&nbsp;botão.</p>{' '}<p>O cliente chega, entende e&nbsp;chama você.</p></>
            <><p className="sub">O cliente já chega falando com você.</p><p className="so-pc">Sem formulário e sem procurar telefone.</p></>
          </Troca>
          <div className="aqui-direita">
            <p className="frase">Este pode clicar.</p>
            <div className="mensagem"><p>Oi! Vi a página e quero pão pras 17h.</p><p>WhatsApp, agora</p></div>
          </div>
        </div>
      </div>
      <Aviso apertou={apertou} texto={veio ? 'Chegou. O pedido foi enviado e a mensagem apareceu no WhatsApp: Oi! Vi a página e quero pão pras 17h.' : 'A página de exemplo voltou ao começo.'} />
    </section>
  );
}
