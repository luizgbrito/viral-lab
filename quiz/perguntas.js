/* Conteúdo do quiz que prepara o lead para a aula do Viral LAB. */
window.QUIZ = {
  destino: "../vsl/",
  abertura: {
    titulo: "Descubra o formato de Reels que pode {viralizar seu perfil}",
    texto: "Saia das mesmas views, descubra o que faz gente nova parar no seu vídeo e saiba qual formato vale repetir. Responda o quiz pra montar seu primeiro teste.",
    cta: "Começar o quiz",
  },
  perguntas: [
    {
      id: "tempo",
      titulo: "Em que ponto você está com os Reels?",
      opcoes: [
        { id: "agora", rotulo: "Ainda não comecei a postar", icone: "semente" },
        { id: "ocasional", rotulo: "Já postei alguns, sem frequência", icone: "video" },
        { id: "regular", rotulo: "Posto com frequência, mas o alcance é baixo", icone: "queda" },
        { id: "picos", rotulo: "Já tive vídeos que deram certo, mas não sei repetir", icone: "repetir" },
      ],
    },
    {
      id: "nicho",
      titulo: "Sobre o que é o seu perfil?",
      opcoes: [
        { id: "negocio", rotulo: "Negócio local ou serviços", icone: "loja" },
        { id: "saude", rotulo: "Saúde, beleza ou bem-estar", icone: "saude" },
        { id: "educacao", rotulo: "Educação ou conteúdo profissional", icone: "livro" },
        { id: "digital", rotulo: "Marketing ou negócios digitais", icone: "subida" },
        { id: "criador", rotulo: "Conteúdo pessoal ou entretenimento", icone: "video" },
        { id: "outro", rotulo: "Outro nicho ou ainda estou decidindo", icone: "lapis" },
      ],
    },
    {
      id: "trava",
      titulo: "O que mais te trava na hora de postar?",
      opcoes: [
        { id: "ideias", rotulo: "Não sei o que gravar", icone: "ideia" },
        { id: "camera", rotulo: "Fico sem jeito na frente da câmera", icone: "camera" },
        { id: "views", rotulo: "Eu posto, mas pouca gente assiste", icone: "queda" },
        { id: "constancia", rotulo: "Não consigo manter uma frequência", icone: "calendario" },
        { id: "repetir", rotulo: "Não sei por que um vídeo deu certo e outro não", icone: "repetir" },
      ],
    },
    {
      id: "formatos",
      titulo: "Como você costuma testar seus Reels?",
      opcoes: [
        { id: "primeiro", rotulo: "Ainda vou gravar meus primeiros vídeos", icone: "semente" },
        { id: "mesmo", rotulo: "Quase sempre gravo do mesmo jeito", icone: "video" },
        { id: "variado", rotulo: "Já testei formatos diferentes, mas sem comparar", icone: "repetir" },
        { id: "comparado", rotulo: "Já comparo os resultados dos meus testes", icone: "subida" },
      ],
    },
    {
      id: "numero",
      titulo: "Quando um Reel sai, o que você olha primeiro?",
      opcoes: [
        { id: "views", rotulo: "Visualizações e curtidas", icone: "subida" },
        { id: "reels_pulados", rotulo: "A taxa de Reels pulados", icone: "queda" },
        { id: "seguidores", rotulo: "Quantos seguidores o vídeo trouxe", icone: "pessoas" },
        { id: "nenhum", rotulo: "Ainda não acompanho os números", icone: "semente" },
      ],
    },
    {
      id: "sonho",
      titulo: "O que você mais quer conquistar com os Reels?",
      opcoes: [
        { id: "clientes", rotulo: "Atrair clientes pro meu negócio", icone: "maleta" },
        { id: "referencia", rotulo: "Virar referência no meu nicho", icone: "estrela" },
        { id: "publico", rotulo: "Construir um público engajado", icone: "pessoas" },
        { id: "renda", rotulo: "Ganhar dinheiro com conteúdo", icone: "dinheiro" },
      ],
    },
    {
      id: "arroba", tipo: "perfil",
      titulo: "Qual é o @ do seu perfil?",
      texto: "Vou usar seu @ na sua assinatura e no resumo do seu plano.",
    },
    {
      id: "meta", tipo: "meta",
      titulo: "Quantos seguidores você quer ganhar nos próximos 3 meses?",
      texto: "Arraste pra escolher uma meta que faça sentido pra você.",
      min: 1000, max: 50000, passo: 1000, inicial: 10000,
      atalhos: [5000, 10000, 25000, 50000],
    },
  ],
  exemplos: {
    negocio: "Mostre um bastidor do seu trabalho e explique uma decisão que o cliente nem sempre vê.",
    saude: "Responda uma dúvida frequente em formato de mito ou verdade.",
    educacao: "Responda em vídeo uma pergunta que seu público sempre te faz.",
    digital: "Compare dois jeitos de resolver o mesmo problema e mostre na prática quando cada um funciona.",
    criador: "Grave um POV sobre uma situação que seu público reconhece de cara.",
    outro: "Escolha uma dúvida comum sobre o seu assunto e responda em um Reel curto.",
  },
  primeiroTeste: {
    primeiro: "Comece com dois Reels do mesmo formato sobre assuntos parecidos. Assim você já tem o que comparar.",
    mesmo: "Use o mesmo assunto em dois formatos diferentes pra descobrir qual prende mais atenção.",
    variado: "Escolha dois Reels sobre assuntos parecidos e compare os resultados antes de decidir o que gravar de novo.",
    comparado: "Pegue um formato que funcionou e repita com outro assunto pra ver se o resultado se sustenta.",
  },
  leitura: {
    views: "Além das views e curtidas, olhe quantas pessoas pularam o início do Reel.",
    reels_pulados: "Use a taxa de Reels pulados pra comparar as aberturas de dois vídeos do mesmo formato.",
    seguidores: "Compare os seguidores que cada Reel trouxe e use a taxa de pulos pra entender o que aconteceu no começo do vídeo.",
    nenhum: "Na aula, você vai ver onde encontrar a taxa de Reels pulados nos Insights do Instagram.",
  },
  prova: {
    titulo: "De 2.500 a mais de 37 mil seguidores vendendo tortas na feira",
    nome: "Doce Ninho Confeitaria",
    texto: "A Doce Ninho Confeitaria transformou o preparo das tortas e a rotina da feira em conteúdo. No print do depois, dá pra ver um Reel com 706 mil visualizações.",
    imagens: [
      { arquivo: "../imagens/provas/boloAntes.webp", rotulo: "Antes", alt: "Grade de Reels da Doce Ninho antes" },
      { arquivo: "../imagens/provas/boloDepois.webp", rotulo: "Depois", alt: "Grade de Reels da Doce Ninho com um vídeo de 706 mil visualizações" },
    ],
    depoimento: "Quando o negócio vale a pena, gente indica de olho fechado cara.",
    autor: "Rone Arruda, Doce Ninho Confeitaria",
    printDepoimento: "../imagens/provas/feedback.webp",
    retrato: "../imagens/jube-retrato-cor.webp",
  },
  compromisso: {
    titulo: "Assine seu compromisso com o próximo Reel",
    texto: "Vou testar um formato e comparar o resultado antes de decidir o que repetir.",
    cta: "Assinar meu compromisso",
  },
  recomendacoes: {
    ideias: {
      titulo: "Comece por um assunto que seu público já pergunta",
    },
    camera: {
      titulo: "Teste um formato em que você aparece menos",
    },
    views: {
      titulo: "Teste jeitos diferentes de abrir o mesmo Reel",
      texto: "Escolha um assunto e grave duas versões com começos diferentes. Mantenha o restante do vídeo igual pra conseguir comparar.",
    },
    constancia: {
      titulo: "Escolha um formato fácil de repetir",
    },
    repetir: {
      titulo: "Compare o vídeo que foi bem com um que flopou",
      texto: "Escolha dois vídeos do mesmo formato e compare como cada um começa.",
    },
  },
  final: {
    texto: "Na aula, eu mostro onde fica o Número Invisível e o teste de 14 dias pra descobrir qual formato faz gente nova parar pra assistir. Depois você usa o Protocolo 14×2 pra multiplicar o que deu certo.",
    cta: "Assistir à aula agora",
  },
};
