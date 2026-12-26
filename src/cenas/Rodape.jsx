import { contatos, servicos } from '../dados';
import { linkPara } from '../pagina';
import Logo from '../Logo';
import './Rodape.css';

const site = [['Serviços', 'servicos'], ['Portfólio', 'portfolio'], ['Como funciona', 'como-funciona'], ['Quem somos', 'quem-somos']];
const fora = (href) => (href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {});

export default function Rodape() {
  return (
    <footer className="rodape" data-barra="#0b3b25">
      <div className="rodape-dentro">
        <div className="rodape-marca"><Logo nome="Vetryn Labs" /><p>Tecnologia que cabe em um clique.</p></div>
        <nav aria-labelledby="r-servicos"><h2 id="r-servicos">Serviços</h2><ul>{servicos.map((s) => <li key={s.nome}><a {...linkPara('servicos')}><span className="linha">{s.nome}</span></a></li>)}</ul></nav>
        <nav aria-labelledby="r-site"><h2 id="r-site">Site</h2><ul>{site.map(([nome, id]) => <li key={id}><a {...linkPara(id)}><span className="linha">{nome}</span></a></li>)}</ul></nav>
        <nav aria-labelledby="r-contato"><h2 id="r-contato">Contato</h2><ul>{contatos.map((c) => <li key={c.nome}><a href={c.href} {...fora(c.href)}><span className="linha">{c.nome}</span></a></li>)}</ul></nav>
        <p className="rodape-ano">© 2026 Vetryn Labs</p>
        <a className="rodape-topo" {...linkPara('topo')}><span className="linha fixa">Voltar ao topo</span></a>
      </div>
    </footer>
  );
}
