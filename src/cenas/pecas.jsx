import { Children, useEffect, useRef, useState } from 'react';
import { clac } from '../abertura/som';

/** Palavra gigante. `r` é a soma das letras da linha em "emes", `esp` o espaço entre palavras e `c` o tamanho de cada pedaço no celular, em fração da largura. */
export function Cartaz({ palavras, r = 1, esp = .12, className = '', sobe }) {
  let i = 0; const espacos = palavras.filter((p, k) => k && !p.junto).length;
  return (
    <span className={`cartaz ${sobe ? 'sobe ' : ''}${className}`} style={{ '--r': +(r + esp * espacos).toFixed(3), '--esp': `${esp}em` }} aria-hidden="true">
      {palavras.map((p) => (
        <span className={`pal ${p.junto ? 'junto' : ''} ${p.classe ?? ''}`} style={{ '--c': p.c }} key={p.t}>
          {[...p.t].map((l, j) => <b className={l === ',' ? 'so-pc' : undefined} style={{ '--i': i++ }} key={j}>{l}</b>)}
        </span>
      ))}
    </span>
  );
}

/** Mostra só um dos filhos. Todos ocupam o mesmo lugar, então a página não pula. */
export function Troca({ qual, children, className = '', as: Tag = 'div', filho: Filho = 'div' }) {
  const inicio = useRef(qual), mudou = useRef(false); if (inicio.current !== qual) mudou.current = true;
  return (
    <Tag className={`troca ${mudou.current ? 'mudou ' : ''}${className}`}>
      {Children.map(children, (c, i) => <Filho className={i === qual ? 'viva' : undefined} aria-hidden={i !== qual}>{c}</Filho>)}
    </Tag>
  );
}

/** Aperto de tecla: som, tecla no fundo por um instante e a ação. Vale para mouse, toque e teclado. */
export function useAperto(acao) {
  const [fundo, setFundo] = useState(false), relogio = useRef(0);
  useEffect(() => () => clearTimeout(relogio.current), []);
  return [fundo, () => { clac(true); setFundo(true); acao?.(); clearTimeout(relogio.current); relogio.current = setTimeout(() => { setFundo(false); clac(false); }, 120); }];
}

/** Avisa o leitor de tela quando a cena muda por um aperto. Quem só rola não é interrompido. */
export function Aviso({ texto, apertou }) {
  const primeiro = useRef(texto), falou = useRef(false); if (texto !== primeiro.current && apertou) falou.current = true;
  return <p className="sr" role="status">{falou.current ? texto : ''}</p>;
}
