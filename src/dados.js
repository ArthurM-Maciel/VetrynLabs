// Tudo o que é texto, link ou lista e pode mudar com o tempo mora aqui.
export const whatsapp = (texto) => `https://wa.me/5554984364122${texto ? `?text=${encodeURIComponent(texto)}` : ''}`;

export const contatos = [
  { nome: 'WhatsApp', href: whatsapp() },
  { nome: 'vetrynlabs@gmail.com', href: 'mailto:vetrynlabs@gmail.com' },
  { nome: 'Instagram', href: 'https://instagram.com/vetrynlabs' },
  { nome: 'LinkedIn', href: 'https://www.linkedin.com/in/vetryn-labs-944a52395/' },
  { nome: 'GitHub', href: 'https://github.com/Vetryn-Labs' },
];

// As iniciais formam VETRYN, nesta ordem. `pedido` é a tecla que já vem escolhida na última cena.
export const servicos = [
  {
    letra: 'V', de: 'de venda', nome: 'Landing pages', pedido: 'landing', chama: 'Quero uma landing page',
    texto: 'Uma página com um objetivo só: fazer o cliente chamar você.',
    itens: ['Texto e desenho feitos para o seu negócio', 'Abre rápido, também no celular', 'Botão direto para o WhatsApp'],
  },
  {
    letra: 'E', de: 'de equipe', nome: 'Automação de processos', pedido: 'automacao', chama: 'Quero automatizar',
    texto: 'O trabalho repetido passa a acontecer sozinho.',
    itens: ['Entrada e saída de funcionários', 'Avisos, planilhas e relatórios', 'Inteligência artificial para ler e organizar'],
  },
  {
    letra: 'T', de: 'de teste', nome: 'Teste de phishing', pedido: 'phishing', chama: 'Quero testar a equipe',
    texto: 'Um golpe de mentira, combinado com você, mostra quem clicaria.',
    itens: ['E-mail falso, combinado e controlado', 'Relatório de quem clicou e quem avisou', 'Treinamento para a equipe'],
  },
  { letra: 'R', de: 'de rotina', nome: 'Sistemas web', pedido: 'sistema', chama: 'Quero um sistema', texto: 'Cadastro, agenda, painel e relatório no mesmo lugar, do jeito que a sua empresa trabalha.' },
  { letra: 'Y', de: 'de layout', nome: 'UI e UX', pedido: 'ui', chama: 'Quero um projeto', texto: 'Telas claras e fáceis de usar. Você clica no protótipo antes de existir código.' },
  { letra: 'N', de: 'de nome', nome: 'Branding', pedido: 'branding', chama: 'Quero uma marca', texto: 'Logo, cores e letra, com um motivo para cada escolha.' },
];

export const pedidos = [
  { id: 'landing', tecla: 'Landing page', quero: 'uma landing page' },
  { id: 'automacao', tecla: 'Automação', quero: 'uma automação' },
  { id: 'phishing', tecla: 'Phishing', quero: 'um teste de phishing' },
  { id: 'sistema', tecla: 'Sistema web', quero: 'um sistema web' },
  { id: 'ui', tecla: 'UI e UX', quero: 'um projeto de UI e UX' },
  { id: 'branding', tecla: 'Branding', quero: 'uma marca nova' },
];

export const projetos = {
  audi: { nome: 'Audi R26', texto: 'Página 3D dividida ao meio por uma linha que você arrasta', href: 'https://audi-page.vercel.app/', foto: '/portfolio/audi', video: true },
  ferrari: { nome: 'Ferrari 458 Spider', texto: 'Página 3D guiada pela rolagem', href: 'https://enzoxavierrr.github.io/ferrari-page/', foto: '/portfolio/ferrari', video: true },
  aljoale: { nome: 'Aljoale', texto: 'Site de transportadora de químicos, com um caminhão que se desenha na abertura', href: 'https://aljoale-page.vercel.app/', foto: '/portfolio/aljoale', video: true },
  gume: { nome: 'Gume', texto: 'Site de barbearia fictícia, com agendamento e a agenda do dono', href: 'https://gume-page.vercel.app/', foto: '/portfolio/gume', video: true },
  pagbank: { nome: 'PagBank', texto: 'Redesenho do site de um banco digital', href: 'https://enzoxavierrr.com.br/pagbank', foto: '/portfolio/pagbank' },
  ohpe: { nome: 'Ohpe', texto: 'Quadro de tarefas que sincroniza na nuvem', href: 'https://ohpe.vercel.app/', foto: '/portfolio/ohpe' },
};

export const passos = [
  { nome: 'Conversa', texto: 'Você conta o problema. A gente pergunta antes de propor.' },
  { nome: 'Desenho', texto: 'Você clica no protótipo e aprova antes de existir código.' },
  { nome: 'Código', texto: 'A gente constrói o que você aprovou.' },
  { nome: 'No ar', texto: 'O site ou sistema entra no ar, e a gente acompanha.' },
];

// na ordem da tela: o Arthur à esquerda e o Enzo à direita. `meio` é onde a pessoa fica na largura da tela
export const pessoas = [{
  id: 'arthur', nome: 'Arthur Maciel', cargo: 'SecOps', foto: '/equipe/arthur.webp', w: 922, h: 956, meio: 0.4,
  alt: 'Avatar de Arthur fazendo um hang loose, de óculos escuros e camisa preta',
  texto: 'Mais de 2 anos de experiência em segurança da informação. Vim do desenvolvimento full stack e também trabalho com inteligência artificial, agentes e web design.',
  links: [
    { nome: 'LinkedIn', href: 'https://www.linkedin.com/in/arthurmmaciel/' },
  ],
}, {
  id: 'enzo', nome: 'Enzo Xavier', cargo: 'Software Engineer', foto: '/equipe/enzo.webp', w: 898, h: 1078, meio: 0.6,
  alt: 'Avatar de Enzo acenando, de óculos e moletom preto',
  texto: 'Mais de 4 anos de experiência. Trabalho com inteligência artificial, automação de processos e web design.',
  links: [
    { nome: 'LinkedIn', href: 'https://linkedin.com/in/enzoxavierrr' },
    { nome: 'GitHub', href: 'https://github.com/Enzoxavierrr' },
    { nome: 'Portfólio', href: 'https://enzoxavierrr.com.br' },
  ],
}];
