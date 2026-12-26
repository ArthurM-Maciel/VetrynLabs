import { useRef } from 'react';
import { passos } from '../dados';
import { fase, useCena } from '../rolagem';
import { Cartaz } from './pecas';
import './AntesDoClique.css';

// A mesma tecla em quatro fases, no mesmo ângulo da tecla 3D da abertura.
const CORPO = 'M 518 198 C 516 198 504 202 489 206 C 420 227 372 237 304 244 C 254 250 242 260 238 297 C 233 341 227 366 213 400 C 208 412 208 414 208 418 C 209 423 291 660 297 674 C 302 686 317 694 333 693 C 341 692 682 610 688 607 C 706 600 708 591 699 562 C 683 507 677 476 671 422 C 668 395 669 398 650 364 C 636 341 610 289 599 262 C 577 214 576 212 561 204 C 549 198 529 195 518 198 Z';
const LETRA = 'M 498 282 C 494 283 486 285 480 287 C 464 291 464 291 464 304 C 463 316 462 333 460 357 C 459 366 458 373 458 373 C 457 375 447 366 416 335 L 388 308 L 375 310 C 368 311 359 312 356 313 C 351 313 348 314 348 316 C 348 321 442 411 450 413 C 452 413 496 404 498 402 C 498 401 499 396 500 386 C 501 377 502 365 502 358 C 507 298 507 283 506 282 C 504 280 505 280 498 282 Z';
const QUINA = 'M 240 282 C 258 350 287 422 312 476 C 325 499 353 502 386 498 C 491 486 576 460 648 426 C 662 419 668 409 668 396 M 333 499 C 335 569 324 635 307 684';
const TOPO = 'M 240 282 C 244 260 258 248 282 246 C 368 238 444 222 515 198 C 543 191 567 203 580 232 C 605 289 638 341 662 379 C 668 388 670 398 668 405 C 664 419 657 422 648 426 C 576 460 491 486 386 498 C 353 502 325 499 312 476 C 287 422 258 350 240 282 Z';

function Tecla({ i }) {
  return (
    <div className={`fase fase-${i}`} data-fase={i} aria-hidden="true">
      <svg viewBox="203 190 510 510">
        <path className="rascunho" d={CORPO} />
        {i > 0 && <g className="desenho"><path d={CORPO} /><path d={QUINA} /><path d={LETRA} /></g>}
        {i > 1 && <g className="cor"><path fill="#0b3b25" d={CORPO} /><path fill="#0c8f4c" d={TOPO} /><path fill="#e4ebe1" d={LETRA} /></g>}
      </svg>
      {i === 1 && <i className="selecao"><i /><i /><i /><i /></i>}
      {i === 3 && <img src="/abertura/tecla-inicio.webp" width="900" height="900" alt="" loading="lazy" decoding="async" />}
    </div>
  );
}

export default function AntesDoClique() {
  const lista = useRef(null), itens = useRef(null);
  // no computador a cena fica presa e as teclas se completam uma depois da outra. No celular, cada uma passa pelas fases conforme sobe na tela
  const [cena] = useCena(({ p, curso, em, calmo }) => {
    itens.current ??= [...lista.current.children].map((li) => ({ li, tecla: li.querySelector('.fase') }));
    itens.current.forEach(({ li, tecla }, i) => {
      // a última etapa termina de acender antes de a próxima cena começar a cobrir a tela
      const [de, ate] = i === 3 ? [0.02, 0.19] : [0.08, 0.36];
      const q = calmo ? 1 : curso ? fase(p, 0.03 + i * 0.22, 0.2 + i * 0.22) : fase(em(li), de, ate), f = String(Math.min(i, Math.floor(q * (i + 1))));
      if (tecla.dataset.fase !== f) tecla.dataset.fase = f; li.style.setProperty('--luz', (calmo ? 1 : curso ? 0.2 + 0.8 * fase(p, i * 0.22 - 0.04, 0.06 + i * 0.22) : 0.2 + 0.8 * fase(em(li), de, de + 0.12)).toFixed(3)); li.style.setProperty('--fio', (calmo ? 1 : fase(p, 0.02 + i * 0.22, 0.24 + i * 0.22)).toFixed(4));
    });
  });
  return (
    <section className="cena longa antes" id="como-funciona" ref={cena} tabIndex={-1} data-barra="#ffffff" aria-labelledby="t-antes">
      <div className="palco">
        <div className="miolo">
          <h2><span className="sr" id="t-antes">Antes do clique</span><Cartaz sobe r={5.321} palavras={[{ t: 'ANTES', c: .3127 }, { t: 'DO', c: .3127, lado: true }, { t: 'CLIQUE', c: .431 }]} /></h2>
          <ol className="passos" ref={lista}>
            {passos.map((p, i) => <li key={p.nome}><Tecla i={i} /><div><h3 className="sub">{p.nome}</h3><p className="guia">{p.texto}</p></div></li>)}
          </ol>
        </div>
      </div>
    </section>
  );
}
