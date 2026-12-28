import { Component } from 'react';
import { tira } from './carga';
import { whatsapp } from './dados';

// Se algo quebrar, quem visita ainda vê o que é a empresa e como falar com ela.
export default class Reserva extends Component {
  state = { quebrou: false };
  static getDerivedStateFromError() { return { quebrou: true }; }
  componentDidCatch(erro) { console.error(erro); tira(); }
  render() {
    if (!this.state.quebrou) return this.props.children;
    return <main style={{ padding: 'var(--m)', font: "1.25rem/1.4 'Sofia', system-ui, sans-serif" }}><h1><b>Vetryn Labs</b></h1><p>Sites, automação com IA e segurança para empresas.</p><p><a href={whatsapp()}>Falar no WhatsApp</a></p></main>;
  }
}
