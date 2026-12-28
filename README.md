<picture>
  <source media="(prefers-color-scheme: dark)" srcset="marca/1-logo/horizontal/vetryn-horizontal-cor-fundo-escuro.svg">
  <img src="marca/1-logo/horizontal/vetryn-horizontal-cor.svg" alt="Vetryn Labs" width="240">
</picture>

# Vetryn Labs

Tecnologia que cabe em um clique. A Vetryn Labs é uma software house que cria sites, automatiza processos com inteligência artificial e prepara equipes contra golpes. Atende do pequeno negócio que quer ser visto à empresa grande que precisa organizar processos e treinar gente.

Este repositório guarda o site da empresa e os arquivos da marca.

**[Falar no WhatsApp](https://wa.me/5554984364122)** · [contato@vetrynlabs.com.br](mailto:contato@vetrynlabs.com.br) · [Instagram](https://instagram.com/vetrynlabs) · [LinkedIn](https://www.linkedin.com/company/vetrynlabs/)

![Primeira tela do site: uma tecla verde com a letra V na frente das palavras Um clique](docs/abertura.webp)

## Por que a Vetryn existe

Quase tudo em uma empresa passa por um clique. Ele pode contratar, vender e poupar horas de trabalho. Também pode entregar a senha da empresa para um golpista.

A Vetryn cuida dos dois lados:

- **O clique certo** precisa ser fácil. É a página que leva o cliente até o WhatsApp e a automação que resolve sozinha o trabalho repetido.
- **O clique errado** precisa ser reconhecido a tempo. É o treinamento de segurança, que prepara a equipe antes que um golpe de verdade apareça.

## O que a gente faz

Três serviços são o nosso foco:

| Serviço | O que entrega |
| --- | --- |
| **Sites e páginas** | A empresa mostra o valor que tem, e o cliente chama. Texto e desenho feitos para o negócio, abertura rápida e botão direto para o WhatsApp. |
| **Automação com IA** | O trabalho repetido passa a acontecer sozinho: entrada e saída de funcionários, avisos, planilhas, relatórios e inteligência artificial para ler e organizar. |
| **Segurança para equipes** | Simulação de golpe combinada com a empresa, treinamento com exemplos do dia a dia e relatório do que melhorar, sem expor ninguém. |

Outros três completam o projeto:

| Serviço | O que entrega |
| --- | --- |
| **Sistemas web** | Cadastro, agenda, painel e relatório no mesmo lugar, do jeito que a empresa trabalha. |
| **Design de telas** | Telas claras e fáceis de usar, com protótipo para clicar antes de existir código. |
| **Marca** | Logo, cores e letra, com um motivo para cada escolha. |

## O que a gente não faz

- **Sistema pronto de locação ou de agendamento.** O que a gente constrói é feito para a empresa que pediu.
- **Simulação de golpe sem combinar.** A empresa sabe e autoriza antes. O objetivo é treinar, não expor ninguém.
- **Código antes da aprovação.** Primeiro a pessoa vê, clica e aprova o desenho.
- **Enfeite sem motivo.** Cor, letra e movimento precisam ajudar alguém a entender ou a agir.

## Como a gente trabalha

1. **Conversa.** Você fala direto com quem faz, e a gente pergunta antes de propor.
2. **Desenho.** Você vê, testa e aprova antes de a gente construir.
3. **Construção.** A gente constrói o que você aprovou.
4. **No ar.** O projeto começa a funcionar, e a gente acompanha.

## Tecnologias

| Área | Com o que a gente trabalha |
| --- | --- |
| **Sites e interfaces** | React, Next.js, TypeScript, JavaScript, Tailwind CSS e Vite |
| **3D e movimento** | three.js, WebGL e animação guiada pela rolagem |
| **Sistemas** | Node.js, C# com .NET, Java, PostgreSQL, Supabase e Docker |
| **Automação** | Integração entre sistemas e inteligência artificial |
| **Design** | Figma, do primeiro rascunho ao protótipo |

## O site

A ideia do site é a mesma da empresa: um clique. Tudo nasce de uma tecla, e a pessoa aperta em vez de só ler. Cada parte mostra um serviço funcionando:

- a **automação** aparece quando alguém entra na empresa e os acessos se abrem um por um;
- o **phishing** é um e-mail falso, com os sinais do golpe marcados na tela;
- a **landing page** é um anúncio que termina em um pedido no WhatsApp;
- o **contato** é um teclado que escreve a mensagem para você.

<p align="center">
  <img src="docs/automacao.webp" width="49%" alt="Crachá da Ana ao lado dos acessos que acendem em verde: e-mail, sistemas, ferramentas e permissões">
  <img src="docs/phishing.webp" width="49%" alt="E-mail falso com os sinais do golpe circulados e o título 21 segundos">
  <img src="docs/servicos.webp" width="49%" alt="Seis teclas que formam a palavra Vetryn, uma para cada serviço">
  <img src="docs/portfolio.webp" width="49%" alt="Projetos do portfólio em duas colunas sobre fundo escuro">
</p>

### Por que esse desenho

- **O logo** é uma tecla vista de canto. As laterais formam o V, e a peça de cima é a parte que se aperta.
- **As letras gigantes** fazem a mensagem chegar antes de qualquer parágrafo.
- **Uma cor por assunto** ajuda a perceber onde um termina e o outro começa.
- **A rolagem conta a história**, no ritmo de quem lê.

O site respeita a opção de reduzir movimento do sistema, funciona pelo teclado e troca a tecla 3D por uma imagem quando o aparelho não tem WebGL.

### Feito com

- **React** e **Vite**.
- **three.js** para a tecla em 3D, carregada só na abertura.
- **Web Audio** para o som da tecla, criado na hora, sem arquivo de áudio.
- **CSS puro** e rolagem suave escrita para este projeto.

## Como rodar

Precisa do Node.js 22.12 ou mais novo.

```bash
git clone https://github.com/ArthurM-Maciel/VetrynLabs.git
cd VetrynLabs
npm ci
npm run dev
```

| Comando | Para que serve |
| --- | --- |
| `npm run dev` | Abre o site em `http://localhost:5173` e atualiza a cada mudança. |
| `npm run build` | Gera a versão final na pasta `dist/`. |
| `npm run preview` | Mostra a versão final no computador. |
| `npm run verificar` | Roda os mesmos testes do CI. |

Como o trabalho vira publicação: [GUIA_DEPLOY.md](GUIA_DEPLOY.md).

Textos, links, serviços e projetos ficam em `src/dados.js`. Os logos, em `marca/`.

## Créditos

- Fonte: [Sofia Sans](https://github.com/lettersoup/Sofia-Sans), sob a [SIL Open Font License](src/fontes/LICENCA-OFL.txt).
- O tempo de 21 segundos é a mediana até o clique em testes de phishing, segundo o [relatório da Verizon de 2024](https://www.verizon.com/business/resources/reports/dbir/2024/incident-classification-patterns-intro/social-engineering/).
- Os projetos do portfólio são próprios e de estudo. As marcas citadas pertencem aos seus donos.

## Quem faz

- **Arthur Maciel**, segurança e nuvem. [GitHub](https://github.com/ArthurM-Maciel) · [LinkedIn](https://www.linkedin.com/in/arthurmmaciel/)
- **Enzo Xavier**, design e desenvolvimento. [GitHub](https://github.com/Enzoxavierrr) · [LinkedIn](https://linkedin.com/in/enzoxavierrr)
