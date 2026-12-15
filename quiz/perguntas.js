/* Conteúdo do quiz que prepara o lead para a aula do Viral LAB. */
window.QUIZ = {
  destino: "../vsl/",
  abertura: {
    titulo: "O que está {travando} os seus Reels?",
    texto: "Monte um plano pro seu perfil e descubra por onde começar a testar o seu Formato Assinatura.",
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
  compromisso: {
    titulo: "Assine seu compromisso com o próximo Reel",
    texto: "Vou testar um formato e comparar o resultado antes de decidir o que repetir.",
    cta: "Assinar meu compromisso",
  },
  recomendacoes: {
    ideias: {
      titulo: "Comece por um assunto que seu público já pergunta",
      texto: "Pegue uma pergunta que você costuma ouvir e transforme a resposta em um Reel. Uma caixinha ou um vídeo de perguntas e respostas já te dá uma estrutura pra começar.",
    },
    camera: {
      titulo: "Teste um formato em que você aparece menos",
      texto: "Comece narrando imagens ou comentando outro vídeo em tela dividida. Assim você consegue testar o assunto enquanto ganha confiança pra gravar.",
    },
    views: {
      titulo: "Teste jeitos diferentes de abrir o mesmo Reel",
      texto: "Escolha um assunto e grave duas versões com começos diferentes. Na aula, veja onde encontrar a taxa de Reels pulados pra comparar esses começos.",
    },
    constancia: {
      titulo: "Escolha um formato fácil de repetir",
      texto: "Separe dois assuntos e grave os dois com a mesma estrutura. Assim você simplifica a produção e já tem vídeos pra comparar.",
    },
    repetir: {
      titulo: "Compare o vídeo que foi bem com um que flopou",
      texto: "Escolha dois vídeos do mesmo formato e compare como cada um começa. Na aula, o Vinícius mostra qual número do Instagram usar nessa comparação.",
    },
  },
  final: {
    texto: "Na aula, o Vinícius mostra como usar o Número Invisível e o Protocolo 14×2 pra encontrar seu Formato Assinatura.",
    cta: "Assistir à aula agora",
  },
};
