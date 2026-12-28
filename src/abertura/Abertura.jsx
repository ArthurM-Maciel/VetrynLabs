import { useEffect, useRef } from 'react';
import { whatsapp } from '../dados';
import { linkPara } from '../pagina';
import { clamp, useCena } from '../rolagem';
import Logo from '../Logo';
import { mundos } from './mundos';
import { ligaAbertura } from './motor';
import { useSom } from './som';
import './abertura.css';

export default function Abertura() {
  const motor = useRef(null);
  // rolar também aperta: a tecla desce junto com os primeiros centímetros da página
  const [palco] = useCena(({ sai }) => motor.current?.afunda(clamp(sai / 0.22)));
  const [som, trocaSom] = useSom();
  useEffect(() => { const c = motor.current = ligaAbertura(palco.current); return () => { motor.current = null; c.fim(); }; }, []);

  return (
    <header className="abertura" ref={palco} id="topo" tabIndex={-1} data-mundo="inicio" data-barra={mundos[0].fundo}>
      <h1 className="sr">Vetryn Labs: sites, automação com IA e segurança para empresas, a um clique</h1>
      <div className="camadas" aria-hidden="true">
        {mundos.map((m) => (
          <div className="camada" key={m.nome}>
            <div className="onda" style={{ background: m.fundo }} />
            <div className="palavra" style={{ color: m.tinta }}>
              {m.silabas.map((s, i) => (
                <span className={m.palavra.startsWith(`${s} `) ? 'silaba com-espaco' : 'silaba'} key={i}>{[...s].map((l, j) => <b key={j}>{l}</b>)}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="topo">
        <a className="marca" {...linkPara('topo')} aria-label="Vetryn Labs, início"><Logo /></a>
        <div className="topo-lado">
          <button type="button" className="som" aria-pressed={som} onClick={trocaSom}><span className="linha">{som ? 'Som ligado' : 'Sem som'}</span></button>
          <a className="fala" href={whatsapp()} target="_blank" rel="noopener noreferrer"><span className="linha fixa"><span>Falar no&nbsp;</span>WhatsApp</span></a>
        </div>
      </div>

      <div className="tecla">
        <canvas aria-hidden="true" />
        <img alt="" aria-hidden="true" hidden />
        <button type="button" className="aperta" data-cursor="some" aria-label="Apertar a tecla V" aria-describedby="dica" />
      </div>

      <p className="dica" id="dica"><span /></p>
      {mundos.map((m) => (
        <div className="legenda" key={m.nome} style={{ color: m.tinta }}>
          <p>{m.esquerda}</p>
          <p>{m.direita}{m.fonte && <> <a href={m.fonte.href} target="_blank" rel="noopener noreferrer">{m.fonte.texto}</a></>}</p>
        </div>
      ))}
      <p className="sr" role="status" />
    </header>
  );
}
