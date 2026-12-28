// Cada aperto leva ao mundo seguinte. A frase se completa: "Um clique" contrata, entrega, compra.
// `silabas` é a quebra do cartaz no celular: toda palavra cabe em duas ou três linhas.
export const mundos = [
  {
    nome: 'inicio', palavra: 'UM CLIQUE', silabas: ['UM', 'CLI', 'QUE'], frase: 'Um clique',
    fundo: '#e4ebe1', tinta: '#07170e', logo: ['#0c8f4c', '#07170e'], tecla: { corpo: '#10a35a', letra: '#f2f7ef' },
    esquerda: 'IA, automação e segurança para a sua empresa.',
    direita: 'Aperte e veja o que cabe em um clique.',
  },
  {
    nome: 'contrata', palavra: 'CONTRATA', silabas: ['CON', 'TRA', 'TA'], frase: 'Um clique contrata',
    fundo: '#0b3b25', tinta: '#8ff0bd', logo: ['#8ff0bd', '#e4ebe1'], tecla: { corpo: '#dde5d8', letra: '#0b3b25' },
    esquerda: 'Cria o e-mail, os sistemas e as permissões de quem chega.',
    direita: 'Outro clique fecha todos os acessos de quem sai.',
  },
  {
    nome: 'entrega', palavra: 'ENTREGA', silabas: ['EN', 'TRE', 'GA'], frase: 'Um clique entrega',
    fundo: '#ffc21f', tinta: '#171003', logo: ['#171003', '#171003'], tecla: { corpo: '#1d1a14', letra: '#ffc21f' },
    esquerda: 'O clique errado entrega a senha da empresa.',
    direita: 'Ele vem em 21 segundos. A gente prepara a sua equipe.',
    fonte: { texto: 'Mediana em testes, Verizon 2024', href: 'https://www.verizon.com/business/resources/reports/dbir/2024/incident-classification-patterns-intro/social-engineering/' },
  },
  {
    nome: 'compra', palavra: 'COMPRA', silabas: ['COM', 'PRA'], frase: 'Um clique compra',
    fundo: '#14b566', tinta: '#04190e', logo: ['#04190e', '#04190e'], tecla: { corpo: '#0a3421', letra: '#8ff0bd' },
    esquerda: 'O cliente entende a oferta em uma página só.',
    direita: 'Um botão leva direto ao seu WhatsApp.',
  },
];
