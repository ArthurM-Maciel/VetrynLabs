// Tudo o que é texto, link ou lista e pode mudar com o tempo mora aqui.
// A mesma mensagem está escrita nos dois links do index.html, que aparecem antes de o site abrir.
export const whatsapp = (texto = 'Oi, Vetryn! Vim pelo site e quero saber mais.') => `https://wa.me/5554984364122?text=${encodeURIComponent(texto)}`;

export const contatos = [
  { nome: 'WhatsApp', href: whatsapp() },
  { nome: 'contato@vetrynlabs.com.br', href: 'mailto:contato@vetrynlabs.com.br' },
  { nome: 'Instagram', href: 'https://instagram.com/vetrynlabs' },
  { nome: 'LinkedIn', href: 'https://www.linkedin.com/company/vetrynlabs/' },
  { nome: 'GitHub', href: 'https://github.com/Vetryn-Labs' },
];

// As iniciais formam VETRYN, nesta ordem. `pedido` é a tecla que já vem escolhida na última cena.
export const servicos = [
  {
    letra: 'V', de: 'de venda', nome: 'Sites e páginas', pedido: 'landing', chama: 'Quero um site',
    texto: 'A sua empresa mostra o valor que tem, e o cliente chama você.',
    itens: ['Texto e desenho feitos para o seu negócio', 'Abre rápido, também no celular', 'Botão direto para o WhatsApp'],
  },
  {
    letra: 'E', de: 'de eficiência', nome: 'Automação com IA', pedido: 'automacao', chama: 'Quero automatizar',
    texto: 'O trabalho repetido anda sozinho, e a equipe cuida do que importa.',
    itens: ['Inteligência artificial para ler e organizar', 'Entrada e saída de funcionários', 'Avisos, planilhas e relatórios'],
  },
  {
    letra: 'T', de: 'de treinamento', nome: 'Segurança para equipes', pedido: 'seguranca', chama: 'Quero proteger a equipe',
    texto: 'A sua equipe aprende a reconhecer um golpe antes que chegue um de verdade.',
    itens: ['Simulação segura, combinada com você', 'Treinamento com exemplos do dia a dia', 'Relatório do que melhorar, sem expor ninguém'],
  },
  { letra: 'R', de: 'de rotina', nome: 'Sistemas web', pedido: 'sistema', chama: 'Quero um sistema', texto: 'Cadastro, agenda, painel e relatório no mesmo lugar, do jeito que a sua empresa trabalha.' },
  { letra: 'Y', de: 'de layout', nome: 'Design de telas', pedido: 'ui', chama: 'Quero um projeto', texto: 'Telas claras e fáceis de usar. Você testa antes de a gente construir.' },
  { letra: 'N', de: 'de nome', nome: 'Marca', pedido: 'branding', chama: 'Quero uma marca', texto: 'Logo, cores e letra, com um motivo para cada escolha.' },
];

export const pedidos = [
  { id: 'landing', tecla: 'Site', quero: 'um site' },
  { id: 'automacao', tecla: 'Automação com IA', quero: 'automatizar com IA' },
  { id: 'seguranca', tecla: 'Segurança', quero: 'proteger a minha equipe' },
  { id: 'sistema', tecla: 'Sistema web', quero: 'um sistema web' },
  { id: 'ui', tecla: 'Design de telas', quero: 'um design de telas' },
  { id: 'branding', tecla: 'Marca', quero: 'uma marca nova' },
];

export const projetos = {
  audi: { nome: 'Audi R26', texto: 'Um carro em 3D que mostra o que tem por dentro quando você arrasta', href: 'https://audi-page.vercel.app/', foto: '/portfolio/audi', video: true },
  ferrari: { nome: 'Ferrari 458 Spider', texto: 'O carro em 3D se apresenta conforme você rola', href: 'https://enzoxavierrr.github.io/ferrari-page/', foto: '/portfolio/ferrari', video: true },
  aljoale: { nome: 'Aljoale', texto: 'Site que apresenta uma transportadora de químicos e o que ela faz', href: 'https://aljoale-page.vercel.app/', foto: '/portfolio/aljoale', video: true },
  gume: { nome: 'Gume', texto: 'Site de barbearia com agendamento e a agenda do dono', href: 'https://gume-page.vercel.app/', foto: '/portfolio/gume', video: true },
  geada: { nome: 'Pousada Geada', texto: 'Site de pousada com as fotos de cada quarto e a escolha das datas', href: 'https://geada-page.vercel.app/', foto: '/portfolio/geada', video: true },
  beira: { nome: 'Beira Piscinas', texto: 'Site de piscinas em que você desenha a sua e vê quantos litros cabem', href: 'https://beira-page.vercel.app/', foto: '/portfolio/beira', video: true },
  pagbank: { nome: 'PagBank', texto: 'A nossa versão do site de um banco digital', href: 'https://enzoxavierrr.com.br/pagbank', foto: '/portfolio/pagbank' },
  ohpe: { nome: 'Ohpe', texto: 'Quadro de tarefas que sincroniza na nuvem', href: 'https://ohpe.vercel.app/', foto: '/portfolio/ohpe' },
};

// sistemas fechados: a gente conta o que resolveu, sem nome de cliente, tela nem dado
export const casos = [
  { setor: 'Segurança pública', nome: 'Da planilha ao painel', antes: 'Tudo morava em planilhas de Excel. Muitas planilhas de Excel.', agora: 'Viaturas, apreensões e ocorrências num lugar só. Dá para ver até do celular.' },
  { setor: 'Ragro, entrega de alimentos', nome: 'Da horta até a porta', antes: 'Quem planta dependia da feira. Quem queria comida fresca tinha que ir até lá.', agora: 'Você pede direto para quem planta, e chega fresquinho na sua porta.' },
  { setor: 'Mercado varejista', nome: 'Acesso em um comando', antes: 'Era gente entrando e saindo toda hora, e uma fila de acessos para criar e cortar.', agora: 'O RH dá um comando e pronto: acesso criado ou cortado, do sistema à porta.' },
  { setor: 'Equipe de TI', nome: 'Cada coisa com seu dono', antes: 'Fone, monitor, computador... e a eterna pergunta: com quem está?', agora: 'A TI sabe na hora quem está com o quê. Até o termo de responsabilidade fica em dia.' },
];

export const passos = [
  { nome: 'Conversa', texto: 'Você fala direto com quem faz. A gente pergunta antes de propor.' },
  { nome: 'Desenho', texto: 'Você vê, testa e aprova antes de a gente construir.' },
  { nome: 'Construção', texto: 'A gente constrói o que você aprovou.' },
  { nome: 'No ar', texto: 'O projeto começa a funcionar, e a gente acompanha.' },
];

// na ordem da tela: o Arthur à esquerda e o Enzo à direita. `meio` é onde a pessoa fica na largura da tela
export const pessoas = [{
  id: 'arthur', nome: 'Arthur Maciel', cargo: 'Segurança e nuvem', foto: '/equipe/arthur.webp', w: 922, h: 956, meio: 0.4,
  alt: 'Avatar de Arthur fazendo um hang loose, de óculos escuros e camisa preta',
  texto: 'Cuido da base que ninguém vê: a proteção dos dados e a estrutura que mantém tudo no ar.',
  links: [
    { nome: 'LinkedIn', href: 'https://www.linkedin.com/in/arthurmmaciel/' },
    { nome: 'GitHub', href: 'https://github.com/ArthurM-Maciel' },
  ],
}, {
  id: 'enzo', nome: 'Enzo Xavier', cargo: 'Design e desenvolvimento', foto: '/equipe/enzo.webp', w: 898, h: 1078, meio: 0.6,
  alt: 'Avatar de Enzo acenando, de óculos e moletom preto',
  texto: 'Cuido do que você vê e usa. Transformo a sua ideia em um site ou sistema rápido e fácil de usar.',
  links: [
    { nome: 'LinkedIn', href: 'https://linkedin.com/in/enzoxavierrr' },
    { nome: 'GitHub', href: 'https://github.com/Enzoxavierrr' },
  ],
}];
