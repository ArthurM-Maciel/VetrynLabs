import { useRef, useState } from 'react';
import { fase, mix, mola, suave, useCena } from '../rolagem';
import { Aviso, Cartaz, Troca, useAperto } from './pecas';
import './NaoClique.css';

const FONTE = 'https://www.verizon.com/business/resources/reports/dbir/2024/incident-classification-patterns-intro/social-engineering/';
// O relógio corre com a rolagem e um cursor vai chegando no botão. Aos 21 segundos ele clica, e os sinais do golpe aparecem um a um.
const CONTA = 0.07, CLICA = 0.44, SINAIS = [0.54, 0.66, 0.78];
const sinais = [['Um S a mais', 'Não é o endereço da empresa.'], ['Pressa', 'Golpe sempre tem relógio.'], ['Pede a senha', 'A TI de verdade não pede.']];

export default function NaoClique() {
  const [passo, setPasso] = useState(0), [apertou, setApertou] = useState(false), relogio = useRef(null), carta = useRef(null), isca = useRef(null);
  const [cena, vai] = useCena(({ entra, p }) => {
    const chega = fase(entra, 0.45, 1); carta.current.style.transform = chega < 1 ? `translateY(${((1 - mola(chega)) * 70).toFixed(1)}%) rotate(${((1 - chega) * 9).toFixed(2)}deg)` : '';
    const s = Math.floor(mix(0, 21, fase(p, CONTA + 0.02, CLICA - 0.02))), [a, b] = relogio.current.querySelectorAll('.conta b'), d = Math.floor(s / 10), u = s % 10; if (a.textContent !== `${d}`) a.textContent = d; if (b.textContent !== `${u}`) b.textContent = u;
    const k = fase(p, CONTA, CLICA - 0.03), some = fase(p, CLICA + 0.03, CLICA + 0.09), el = isca.current;
    el.style.opacity = (fase(p, CONTA - 0.03, CONTA + 0.03) * (1 - some)).toFixed(3); el.style.transform = `translate(${((1 - suave(k)) * 9.5).toFixed(3)}em, ${((1 - k ** 1.6) * -4.6 + Math.sin(k * 9) * 0.35 * (1 - k)).toFixed(3)}em) scale(${p > CLICA - 0.02 && p < CLICA + 0.02 ? 0.84 : 1})`;
    setPasso(p < CONTA ? 0 : p < CLICA ? 1 : 2 + SINAIS.filter((x) => p >= x).length);
  }, { parado: 0 });
  const caiu = passo > 1, n = caiu ? 1 : 0, [fundo, aperta] = useAperto(() => { setApertou(true); vai(caiu ? 0 : 0.9); });
  return (
    <section className="cena longa nao" ref={cena} data-barra="#ffc21f" data-caiu={caiu} data-sinais={passo - 2} aria-labelledby="t-nao">
      <h2 className="sr" id="t-nao">Não clique</h2>
      <div className="palco">
        <div className="miolo">
          <div ref={relogio} className="nao-palavra">
            <Troca qual={passo ? 1 : 0} className="letras">
              <Cartaz sobe r={3.693} palavras={[{ t: 'NÃO', c: .423 }, { t: 'CLIQUE', c: .431 }]} />
              <Cartaz r={4.24} palavras={[{ t: '21', c: .423, classe: 'conta' }, { t: 'SEGUNDOS', c: .286 }]} />
            </Troca>
          </div>

          <div className="email-chega" ref={carta}>
            <div className="email">
              <p className="email-de"><b>TI da empresa</b><span className="email-hora">agora</span></p>
              <p className="email-endereco"><span className="risco">ti@suaempressa.com</span></p>
              <p className="email-assunto">Sua senha vence em <span className="risco">1 hora</span></p>
              <p className="email-corpo">Para não perder o acesso, confirme agora.</p>
              <span className="risco email-acao">
                <button type="button" className={fundo ? 'fundo' : ''} onClick={aperta} aria-describedby="nao-aviso">{caiu ? 'Era golpe' : 'Confirmar minha senha'}</button>
                <img className="isca" ref={isca} src="/cursor/v@2x.png" width="80" height="80" alt="" />
              </span>
            </div>
          </div>

          <Troca qual={n} className="nao-esquerda">
            <div id="nao-aviso"><p className="frase">Este <span className="inteiro">e-mail</span> é&nbsp;falso.</p><p className="guia">Foi escrito para você&nbsp;clicar.</p></div>
            <div><p className="sub">É o tempo mediano até&nbsp;o&nbsp;clique.</p><p className="so-pc">Contado desde que a pessoa abre o <span className="inteiro">e-mail</span>.</p><a className="fonte" href={FONTE} target="_blank" rel="noopener noreferrer"><span className="linha fixa"><span className="so-pc">Testes de phishing,</span> Verizon 2024</span></a></div>
          </Troca>

          <Troca qual={n} className="nao-direita">
            <p className="frase">Duvido você não&nbsp;clicar.</p>
            <ul>{sinais.map(([nome, texto], i) => <li key={nome} style={{ '--i': i }}><p className="sub">{nome}</p><p>{texto}</p></li>)}</ul>
          </Troca>

          <Troca qual={n} className="sub nao-fecho"><p>O clique errado entrega a senha da empresa.</p><p>A Vetryn simula o golpe, mostra quem clicou e treina a equipe.</p></Troca>
        </div>
      </div>
      <Aviso apertou={apertou} texto={caiu ? 'Era golpe. Em testes, o tempo mediano até o clique é de 21 segundos. Os sinais: um S a mais no endereço, pressa e pedido de senha.' : 'O e-mail falso voltou.'} />
    </section>
  );
}
