/* Página de links · DADOS PUBLICADOS (Gustavo Cavalcante) · v3.1 (cada foto uma vez, nenhuma frase repetida, WhatsApp com motivo)
   Tudo o que aparece na página sai daqui. O painel edita uma cópia destes dados; publicar gera de novo o HTML.
   - Os blocos do meio aparecem na ordem da lista "blocos". Um bloco com visivel em false some da página, mas o
     texto dele continua neste arquivo: o que não pode ir ao ar sai daqui, não se esconde.
   - Nos títulos, a palavra entre asteriscos sai em destaque: "Quem se prepara, *vende.*".
   - Imagens: caminho relativo à página, com largura e altura reais.
   - Só o que é público e dele: a bio, as legendas e os destaques do Instagram @gustavocavalcantef, o ensaio de
     08/12/2026 e o WhatsApp do link da bio. Frases entre aspas são das legendas dele, conferidas palavra por palavra.
     Sem preço, sem número de resultado e sem promessa. */
window.LK_DADOS = {
  versao: 1,
  chaves: { modo: 'l07-modo', vinheta: 'l07-vinheta', rascunho: 'l07-rascunho', entrou: 'l07-painel' },
  conselho: {"sigla":"NENHUM","simbolo":"","aviso":"","rotuloRegistro":"","dicaRegistro":"","nomeCartao":"Cartão do espaço"},
  meta: { descricao: 'Gustavo Cavalcante, mentor de vendas e gestão comercial: mentoria para vendedores e líderes, o funil de vendas, conteúdo, eventos e WhatsApp.' },
  perfil: {
    nome: 'Gustavo Cavalcante',
    profissao: 'Vendas e liderança de times',
    chapeu: 'Mentor de vendas · gestão comercial',
    linha: '“Fé, família e liderança humana.”',
    tipo: 'pessoa',
    retrato: { src: 'assets/retrato.webp', largura: 900, altura: 1338, enquadramento: 'meio-corpo', alt: 'Gustavo Cavalcante de frente, sorrindo e olhando para a câmera, de braços cruzados, com camisa verde-sálvia.' }
  },
  principal: {
    visivel: true,
    texto: 'Quero conhecer a mentoria',
    numero: '5561981560099',
    mensagem: 'Olá, Gustavo! Vim pela sua página e quero saber como funciona a mentoria.'
  },
  blocos: [
    {
      id: 'numeros', tipo: 'numeros', visivel: true, indice: 'Números',
      etiqueta: 'Em números', titulo: 'O caminho até *aqui.*',
      itens: [
        { valor: '19', unidade: 'anos', rotulo: 'de carreira em vendas' },
        { valor: '24', unidade: 'livros', rotulo: 'lidos no 1º semestre: a meta de leitura foi batida' },
        { valor: '3,4', unidade: 'mil', rotulo: 'pessoas acompanham o meu Instagram' }
      ]
    },
    {
      id: 'mentoria-vendas', tipo: 'escritorio', visivel: true, indice: 'Mentoria',
      etiqueta: 'Mentoria · vendas', nome: 'Para vendedores', complemento: '',
      texto: 'Para quem está no atendimento todos os dias e quer chegar mais longe no próprio funil.',
      lista: ['Rotina e energia de quem vende', 'O “não” que vem logo cedo', 'Do primeiro contato à proposta'],
      foto: { src: 'assets/mentoria-vendedores.webp', largura: 1066, altura: 1066, alt: 'Gustavo Cavalcante sentado num sofá claro, sorrindo para a câmera, de camisa verde-sálvia.' },
      botao: '', link: ''
    },
    {
      id: 'mentoria-lideres', tipo: 'escritorio', visivel: true, indice: 'Líderes',
      etiqueta: 'Mentoria · liderança', nome: 'Para líderes comerciais', complemento: '',
      texto: 'Para quem lidera um time comercial: presença, indicadores e exemplo antes da cobrança.',
      lista: ['Escuta e feedback ao liderado', 'Indicadores acompanhados de perto', 'Corrigir a rota na hora certa'],
      foto: { src: 'assets/mentoria-lideres.webp', largura: 1066, altura: 1066, alt: 'Gustavo Cavalcante à mesa de trabalho, com o notebook aberto, sorrindo para a câmera.' },
      botao: '', link: ''
    },
    {
      id: 'abordagem', tipo: 'frentes', visivel: true, indice: 'Abordagem',
      etiqueta: 'Minha abordagem', titulo: 'Vender é *método.*',
      itens: ['Técnica', 'Energia', 'Resiliência'],
      citacao: '“Técnica sem energia não fecha, e energia sem resiliência não dura.”',
      citacaoFonte: 'No Instagram, 11/12/2026'
    },
    {
      id: 'funil', tipo: 'funil', visivel: true, indice: 'Funil',
      etiqueta: 'O funil', titulo: 'Onde a venda *escapa?*',
      citacao: '“Quem conhece o próprio funil sabe exatamente onde está perdendo venda.”',
      legenda: 'Toque na etapa do seu funil',
      etapas: [
        { nome: 'Atendimento', titulo: 'No atendimento',
          itens: ['Repertório e segurança em cada conversa'],
          frase: '“Eu respiro, ajusto a abordagem, escuto mais e volto para o jogo.”',
          botao: 'Falar do meu atendimento', mensagem: 'Olá, Gustavo! Vim pela sua página e quero melhorar a etapa de atendimento.' },
        { nome: 'Reunião', titulo: 'Do atendimento à reunião',
          itens: ['Quantos atendimentos viram reunião, semana a semana'],
          frase: '“Cliente que não aprovava ontem pode aprovar amanhã. Revisita sua carteira.”',
          botao: 'Falar das minhas reuniões', mensagem: 'Olá, Gustavo! Vim pela sua página e quero levar mais atendimentos para a reunião.' },
        { nome: 'Proposta', titulo: 'Na proposta',
          itens: ['Contorno das objeções mais recorrentes', 'Argumentação e capacidade de conversão'],
          frase: '“O objetivo vai além de apresentar técnicas de vendas.”',
          botao: 'Falar das minhas propostas', mensagem: 'Olá, Gustavo! Vim pela sua página e quero melhorar a etapa de proposta.' },
        { nome: 'Fechamento', titulo: 'No fechamento',
          itens: ['Presença até o último contato', 'Não desistir no primeiro obstáculo'],
          frase: '“Se hoje está difícil, continua. O próximo ‘sim’ pode estar na próxima conversa.”',
          botao: 'Falar do meu fechamento', mensagem: 'Olá, Gustavo! Vim pela sua página e quero melhorar a etapa de fechamento.' }
      ]
    },
    {
      id: 'conteudo', tipo: 'videos', visivel: true, indice: 'Conteúdo',
      etiqueta: 'Para assistir', titulo: 'O que eu *publico.*',
      itens: [
        { titulo: '“2027 vai ser o ano de quem vende bem.”', origem: 'Instagram · Carrossel', link: 'https://www.instagram.com/p/DhGczmOE8Wv/', mini: { src: 'assets/arte-2027.webp', largura: 720, altura: 900 } },
        { titulo: '“Equipe fraca nem sempre é problema de vendedor. Às vezes, é falta de liderança.”', origem: 'Instagram · Post', link: 'https://www.instagram.com/p/DgdW8tYsRx8/', mini: { src: 'assets/post-lideranca.webp', largura: 720, altura: 900 } },
        { titulo: '“Gestão não é cobrar meta no fim do mês. Gestão é olhar o funil.”', origem: 'Instagram · Reel', link: 'https://www.instagram.com/reel/DhGlZGMzlKO/', mini: { src: 'assets/reel-funil.webp', largura: 720, altura: 900 } }
      ]
    },
    {
      id: 'eventos', tipo: 'eventos', visivel: true, indice: 'Eventos',
      etiqueta: 'Com o time', titulo: 'Momentos de *2026.*',
      itens: [
        { quando: 'out/26', nome: 'Encontro de Líderes', texto: '“Dias que não deixaremos para trás.”' },
        { quando: 'out/26', nome: 'Clube dos Campeões', texto: 'Os campeões de vendas do trimestre numa manhã de reconhecimento, troca e aprendizado, no Estádio Mané Garrincha.' },
        { quando: 'nov/26', nome: 'Sextas de role play', texto: 'Toda semana, sessões com o time simulando situações reais de atendimento e negociação.' }
      ]
    },
    {
      id: 'galeria', tipo: 'galeria', visivel: true, indice: 'Galeria',
      etiqueta: 'Galeria', titulo: 'Fora do *escritório.*',
      itens: [
        { legenda: '“Posicionamento, propósito e resultado.”', foto: { src: 'assets/estudio-relogio.webp', largura: 800, altura: 1000, alt: 'Gustavo Cavalcante de camiseta branca, ajustando o relógio no pulso, num estúdio de madeira escura.' } },
        { legenda: 'Ensaio de estúdio', foto: { src: 'assets/estudio-banqueta.webp', largura: 600, altura: 750, alt: 'Gustavo Cavalcante de camiseta preta, sentado numa banqueta, olhando para o lado, com os braços cruzados.' } }
      ]
    },
    {
      id: 'sobre', tipo: 'sobre', visivel: true, indice: 'Trajetória',
      etiqueta: 'Quem sou eu', titulo: 'Cultura é o que você *tolera.*',
      abertura: 'Hoje lidero um time de vendas no mercado imobiliário.',
      paragrafos: [
        'Enquanto líder, minha missão maior não é só bater meta. É desenvolver pessoas: mostrar o caminho e acompanhar cada uma até ela se desenvolver.',
        'No time de vendas, cultura não está no quadro de valores. Quem você promove, quem você corrige e quem você não corrige ensina o time como as coisas funcionam.',
        'Sou movido por desafios, apaixonado por pessoas e comprometido com aquilo que me proponho a fazer.'
      ],
      destaque: '“Todo dia. Um pouco de cada vez. Com Deus à frente.”',
      fatos: { rotulo: 'Meu compromisso diário', itens: ['Treinar', 'Trabalhar', 'Liderar meu time', 'Voltar pra casa sabendo que fiz minha parte'] }
    },
    {
      id: 'redes', tipo: 'redes', visivel: true,
      etiqueta: 'Redes', titulo: 'O dia a dia *por lá.*',
      itens: [
        { rede: 'Instagram', endereco: '@gustavocavalcantef', seguidores: '', link: 'https://www.instagram.com/gustavocavalcantef/' }
      ]
    }
  ],
  chamada: {
    visivel: true,
    titulo: 'O seu próximo *passo.*',
    botao: 'Marcar uma conversa',
    mensagem: 'Olá, Gustavo! Li a sua página até o fim e quero marcar uma conversa.',
    mostrarNumero: true
  },
  rodape: { nota: 'Página de apresentação. Só vira oficial com a aprovação do Gustavo.' }
};
