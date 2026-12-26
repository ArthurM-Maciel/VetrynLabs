import { useEffect, useRef, useState } from 'react';
import { useSom } from './abertura/som';
import { whatsapp } from './dados';
import { linkPara } from './pagina';
import './Menu.css';

const lugares = [['Início', 'topo'], ['Serviços', 'servicos'], ['Portfólio', 'portfolio'], ['Como funciona', 'como-funciona'], ['Quem somos', 'quem-somos'], ['Contato', 'contato']];
// a última cena com nome que já passou do meio da tela
const ondeEstou = () => Math.max(0, lugares.findLastIndex(([, id]) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < innerHeight * 0.5));

/** Três listras em uma tecla. Fica sempre no canto e troca de cor com a cena, para nunca sumir nem atropelar o texto. */
export default function Menu() {
  const [aberto, abre] = useState(false), [aqui, setAqui] = useState(0), [mira, setMira] = useState(null), [som, trocaSom] = useSom();
  const raiz = useRef(null), botao = useRef(null), fecha = () => abre(false);
  const alterna = () => { setAqui(ondeEstou()); setMira(null); abre(!aberto); };
  useEffect(() => {
    if (!aberto) return; const y = scrollY;
    const tecla = (e) => { if (e.key === 'Escape') { fecha(); botao.current.focus(); } }, fora = (e) => { if (!raiz.current.contains(e.target)) fecha(); }, rolou = () => { if (Math.abs(scrollY - y) > innerHeight * 0.35) fecha(); };
    addEventListener('keydown', tecla); addEventListener('pointerdown', fora); addEventListener('focusin', fora); addEventListener('scroll', rolou, { passive: true });
    return () => { removeEventListener('keydown', tecla); removeEventListener('pointerdown', fora); removeEventListener('focusin', fora); removeEventListener('scroll', rolou); };
  }, [aberto]);
  return (
    <nav className="menu" ref={raiz} data-aberto={aberto} aria-label="Principal">
      <button type="button" className="menu-tecla" ref={botao} onClick={alterna} aria-expanded={aberto} aria-controls="menu-painel" aria-label={aberto ? 'Fechar o menu' : 'Abrir o menu'} data-cursor="some"><span><i /><i /><i /></span></button>
      <div className="menu-painel" id="menu-painel" inert={aberto ? undefined : ''}>
        <ul style={{ '--onde': mira ?? aqui }} onPointerLeave={() => setMira(null)}>
          {lugares.map(([nome, id], i) => <li key={id}><a {...linkPara(id, fecha)} aria-current={i === aqui ? 'location' : undefined} onPointerEnter={() => setMira(i)} onFocus={() => setMira(i)}>{nome}</a></li>)}
        </ul>
        <div className="menu-pe">
          <a href={whatsapp()} target="_blank" rel="noopener noreferrer" onClick={fecha}><span className="linha fixa">Falar no WhatsApp</span></a>
          <button type="button" aria-pressed={som} onClick={trocaSom}><span className="linha">{som ? 'Som ligado' : 'Sem som'}</span></button>
        </div>
      </div>
    </nav>
  );
}
