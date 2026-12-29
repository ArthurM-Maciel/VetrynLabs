import { useEffect, useRef, useState } from 'react';
import { pintaBarra } from './pagina';
import { ligaRolagem } from './rolagem';
import Abertura from './abertura/Abertura';
import EntrouSaiu from './cenas/EntrouSaiu';
import NaoClique from './cenas/NaoClique';
import AquiSim from './cenas/AquiSim';
import Servicos from './cenas/Servicos';
import Portfolio from './cenas/Portfolio';
import AtrasDoLogin from './cenas/AtrasDoLogin';
import AntesDoClique from './cenas/AntesDoClique';
import DoOutroLado from './cenas/DoOutroLado';
import SuaVez from './cenas/SuaVez';
import Rodape from './cenas/Rodape';

export default function App() {
  const site = useRef(null), [pedido, pede] = useState('landing');
  useEffect(() => { if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView(); const barra = pintaBarra(site.current), rolagem = ligaRolagem(site.current); return () => { barra(); rolagem(); }; }, []);
  return (
    <div className="site" ref={site}>
      <Abertura />
      <main>
        <EntrouSaiu />
        <NaoClique />
        <AquiSim />
        <Servicos pede={pede} />
        <Portfolio />
        <AtrasDoLogin />
        <AntesDoClique />
        <DoOutroLado />
        <SuaVez pedido={pedido} pede={pede} />
      </main>
      <Rodape />
    </div>
  );
}
