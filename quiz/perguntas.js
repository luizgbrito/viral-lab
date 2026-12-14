/*
 * Quiz do Viral LAB: diagnóstico de perfil que leva para a VSL (/vsl).
 * Modelado no quiz "Diagnóstico de Perfil" (Reels PRO), mas SEM oferta no fim:
 * o quiz aquece, mostra o diagnóstico e entrega a pessoa na aula.
 *
 * Para mudar texto, edite aqui. Mantenha os ids: o cálculo do diagnóstico usa eles.
 * Ícones: nomes da lista ICONES em quiz.js (nada de emoji).
 */
window.QUIZ = {
  // Para onde vai no fim. As UTMs e o fbclid da URL do quiz seguem junto.
  destino: "../vsl/",
  // ID do pixel da Meta. Vazio = não carrega pixel.
  pixel: "",

  telas: [
    {
      id: "abertura", tipo: "abertura",
      marca: "VIRAL LAB",
      notificacoes: [
        "Seu Reel passou de 100 mil visualizações",
        "Formato novo liberado pra você testar hoje",
        "312 pessoas começaram a seguir você",
        "Seu vídeo está sendo compartilhado agora",
      ],
      titulo: "Descubra qual formato de Reels pode fazer o seu perfil {viralizar}",
      cta: "Começar agora",
      nota: "Diagnóstico gratuito em 2 minutos",
    },
    {
      id: "tempo", tipo: "pergunta", progresso: 1,
      titulo: "Há quanto tempo você posta conteúdo?",
      opcoes: [
        { id: "agora", rotulo: "Comecei agora", icone: "semente" },
        { id: "meses", rotulo: "Alguns meses", icone: "calendario" },
        { id: "ano", rotulo: "Cerca de um ano", icone: "relogio" },
        { id: "anos", rotulo: "Vários anos", icone: "camadas" },
      ],
    },
    {
      id: "freq", tipo: "pergunta", progresso: 2,
      titulo: "Quantas vezes você posta por semana?",
      opcoes: [
        { id: "raro", rotulo: "Nem toda semana", icone: "queda" },
        { id: "1x", rotulo: "Uma vez por semana", icone: "calendario" },
        { id: "varias", rotulo: "Várias vezes na semana", icone: "subida" },
        { id: "diario", rotulo: "Todo dia", icone: "chama" },
      ],
      retorno: {
        raro: "Sem constância, o algoritmo demora pra entender o seu perfil. Mas isso é o mais fácil de arrumar.",
        "1x": "Uma vez por semana já funciona, desde que cada vídeo te ensine alguma coisa sobre o que repetir.",
        varias: "Atenção: postar muito no mesmo formato pode estar te fazendo repetir o que não funciona.",
        diario: "Postar todo dia sem saber o que repetir cansa você e o seu público. Quantidade não é o problema.",
      },
    },
    {
      id: "teto", tipo: "pergunta", progresso: 3,
      titulo: "Onde suas visualizações costumam travar?",
      subtitulo: "Vamos usar isso pra calcular o seu potencial.",
      opcoes: [
        { id: "1k", rotulo: "Entre 100 e 1.000", icone: "cadeado" },
        { id: "10k", rotulo: "Menos de 10 mil", icone: "cadeado" },
        { id: "100k", rotulo: "Menos de 100 mil", icone: "cadeado" },
        { id: "1m", rotulo: "Já passei de 100 mil", icone: "aberto" },
      ],
    },
    {
      id: "numero", tipo: "pergunta", progresso: 4,
      titulo: "Você sabia que existe um número no painel do Instagram que mostra por que um vídeo viralizou e outro flopou?",
      opcoes: [
        { id: "nao", rotulo: "Não, não fazia ideia", icone: "x" },
        { id: "meia", rotulo: "Já ouvi falar, mas não sei onde fica", icone: "duvida" },
        { id: "sim", rotulo: "Sim, eu já olho esse número", icone: "check" },
      ],
    },
    {
      id: "formatos", tipo: "pergunta", progresso: 5,
      titulo: "Quantos formatos de vídeo diferentes você já testou?",
      subtitulo: "Formato é o jeito de apresentar a ideia: react, caixinha de perguntas, comparação...",
      opcoes: [
        { id: "1", rotulo: "Sempre gravo do mesmo jeito", icone: "repetir" },
        { id: "3", rotulo: "Dois ou três", icone: "camadas" },
        { id: "6", rotulo: "Mais de cinco", icone: "grade" },
        { id: "nsei", rotulo: "Nunca pensei nisso", icone: "duvida" },
      ],
    },
    {
      id: "nicho", tipo: "pergunta", progresso: 6, grade: true,
      titulo: "Sobre o que é o seu perfil?",
      subtitulo: "Isso calibra o diagnóstico pro seu nicho.",
      opcoes: [
        { id: "criador", rotulo: "Criador de conteúdo", icone: "video" },
        { id: "digital", rotulo: "Marketing digital", icone: "subida" },
        { id: "estetica", rotulo: "Estética e beleza", icone: "brilho" },
        { id: "saude", rotulo: "Saúde", icone: "saude" },
        { id: "fitness", rotulo: "Fitness", icone: "atividade" },
        { id: "casa", rotulo: "Casa e imóveis", icone: "casa" },
        { id: "terapias", rotulo: "Terapias", icone: "conversa" },
        { id: "moda", rotulo: "Moda", icone: "camiseta" },
        { id: "educacao", rotulo: "Educação", icone: "livro" },
        { id: "arte", rotulo: "Arte e foto", icone: "camera" },
        { id: "food", rotulo: "Alimentação", icone: "talheres" },
        { id: "negocio", rotulo: "Comércio e serviços", icone: "loja" },
        { id: "maternidade", rotulo: "Família", icone: "coracao" },
        { id: "outro", rotulo: "Outro", icone: "lapis" },
      ],
    },
    {
      id: "arroba", tipo: "campo", progresso: 7,
      titulo: "Bora fazer o raio-x do seu perfil?",
      subtitulo: "Digita o seu @ pra gente montar o diagnóstico do seu perfil.",
      prefixo: "@", placeholder: "seu_usuario",
      cta: "Ver meu diagnóstico",
    },
    {
      id: "carregando", tipo: "carregando",
      titulo: "Montando o seu diagnóstico",
      subtitulo: "Aguarde alguns segundos.",
      mensagens: ["Lendo suas respostas…", "Cruzando com o seu nicho…", "Achando seus pontos fortes…", "Separando os formatos pra você…"],
      perguntas: [
        { id: "ideias", em: 38, titulo: "Você cria suas ideias do zero ou se inspira em alguém?", opcoes: [{ id: "zero", rotulo: "Do zero" }, { id: "inspiro", rotulo: "Me inspiro" }, { id: "ambos", rotulo: "Os dois" }] },
        { id: "queda", em: 72, titulo: "Seus vídeos vão bem nas primeiras horas e depois param?", opcoes: [{ id: "sim", rotulo: "Sim" }, { id: "asvezes", rotulo: "Às vezes" }, { id: "nao", rotulo: "Não" }] },
      ],
    },
    { id: "diagnostico", tipo: "diagnostico" },
    { id: "projecao", tipo: "projecao" },
    {
      id: "dor", tipo: "dor",
      titulo: "O que falta não é esforço.",
      subtitulo: "É saber qual formato repetir.",
      citacao: "A maioria das pessoas do seu nicho que respondem esse diagnóstico travam no mesmo lugar: postam, o vídeo não anda, e no dia seguinte não sabem o que gravar. Não é falta de vontade. É falta de um jeito de testar.",
    },
    { id: "transicao", tipo: "frase", texto: "Pra fechar o seu plano, me deixa entender melhor o que você quer com esse perfil.", cta: "Continuar" },
    {
      id: "sonho", tipo: "pergunta",
      titulo: "Qual é o seu maior objetivo com o perfil?",
      opcoes: [
        { id: "clientes", rotulo: "Atrair mais clientes pro meu negócio", icone: "maleta" },
        { id: "renda", rotulo: "Ganhar dinheiro com conteúdo", icone: "dinheiro" },
        { id: "referencia", rotulo: "Virar referência no meu nicho", icone: "estrela" },
        { id: "publico", rotulo: "Construir um público engajado", icone: "pessoas" },
      ],
    },
    {
      id: "trava", tipo: "pergunta",
      titulo: "O que mais te trava hoje?",
      opcoes: [
        { id: "views", rotulo: "Eu posto, mas ninguém assiste", icone: "queda" },
        { id: "ideias", rotulo: "Não sei o que gravar", icone: "ideia" },
        { id: "camera", rotulo: "Travo na frente da câmera", icone: "camera" },
        { id: "constancia", rotulo: "Não consigo manter constância", icone: "repetir" },
      ],
    },
    {
      id: "perso", tipo: "pergunta",
      titulo: "Você se considera mais introvertido(a) ou extrovertido(a)?",
      opcoes: [
        { id: "intro", rotulo: "Introvertido(a)", icone: "lua" },
        { id: "extro", rotulo: "Extrovertido(a)", icone: "sol" },
        { id: "misto", rotulo: "Um pouco dos dois", icone: "contraste" },
      ],
    },
    { id: "duvida", tipo: "escala", titulo: "Quando um vídeo não vai bem, eu começo a duvidar de mim." },
    { id: "insiste", tipo: "escala", titulo: "Eu sou do tipo que insiste mesmo quando tá difícil." },
    {
      id: "aqui", tipo: "aqui",
      titulo: "Você está aqui.",
      citacao: "Todo mundo que hoje viraliza passou por esse ponto. A diferença está no que fizeram depois. É exatamente isso que eu vou te mostrar.",
      etapas: ["Postando sem retorno", "Primeiros picos", "Sabe o que repetir", "Referência no nicho"],
    },
    {
      id: "disp", tipo: "pergunta",
      titulo: "Quanto tempo por dia você topa investir no seu perfil?",
      opcoes: [
        { id: "15", rotulo: "15 minutos", icone: "relogio" },
        { id: "30", rotulo: "30 minutos", icone: "relogio" },
        { id: "60", rotulo: "1 hora", icone: "relogio" },
        { id: "180", rotulo: "Algumas horas", icone: "chama" },
      ],
      retornoUnico: "15 minutos ou algumas horas, não é o tempo que decide. É o que você faz com ele. E é aí que eu entro.",
    },
    {
      id: "meta", tipo: "controle",
      titulo: "Quantos seguidores você quer ganhar nos próximos 3 meses?",
      min: 1000, max: 50000, passo: 1000, inicial: 10000,
      atalhos: [5000, 10000, 25000, 50000],
      niveis: [
        { ate: 5000, rotulo: "Meta conservadora" },
        { ate: 15000, rotulo: "Meta realista" },
        { ate: 30000, rotulo: "Meta ambiciosa" },
        { ate: Infinity, rotulo: "Meta muito ambiciosa" },
      ],
      cta: "Continuar",
    },
    {
      id: "carregando2", tipo: "carregando",
      titulo: "Fechando o seu plano",
      subtitulo: "Só mais alguns segundos.",
      mensagens: ["Juntando suas respostas…", "Escolhendo seus primeiros formatos…", "Montando a ordem dos testes…", "Plano quase pronto…"],
      perguntas: [
        { id: "aparecer", em: 40, titulo: "Você toparia aparecer nos seus vídeos?", opcoes: [{ id: "sim", rotulo: "Sim" }, { id: "talvez", rotulo: "Talvez" }, { id: "nao", rotulo: "Prefiro não" }] },
        { id: "vender", em: 74, titulo: "Você quer vender alguma coisa pelo seu perfil?", opcoes: [{ id: "sim", rotulo: "Sim" }, { id: "depois", rotulo: "Mais pra frente" }, { id: "nao", rotulo: "Não" }] },
      ],
    },
    { id: "futuro", tipo: "futuro", titulo: "Imagina abrir o celular daqui a 3 meses e ver isso." },
    {
      id: "apresentacao", tipo: "apresentacao",
      chamada: "Antes de te mostrar o seu plano, deixa eu me apresentar.",
      nome: "Vinícius Jubé",
      foto: "../imagens/jube-retrato-cor.webp",
      texto: "Eu era engenheiro civil. Comecei a gravar em 2025, com tanto receio da câmera que fiz meu primeiro vídeo de lado. Levei quatro dias pra publicar.",
      numeros: [
        { valor: "+200 mil", rotulo: "seguidores no Instagram" },
        { valor: "2,8 mi", rotulo: "visualizações no primeiro viral" },
        { valor: "18.565", rotulo: "seguidores vindos de um Reel" },
      ],
    },
    {
      id: "alunos", tipo: "alunos",
      titulo: "Quem já testou os formatos",
      casos: [
        { nome: "Doce Ninho Confeitaria", antes: "../imagens/provas/boloAntes.webp", depois: "../imagens/provas/boloDepois.webp" },
        { nome: "Rodrigo, O Tio do Algodão", antes: "../imagens/provas/rodAntes.webp", depois: "../imagens/provas/rodDepois.webp" },
      ],
    },
    { id: "virada", tipo: "frase", texto: "A única coisa entre você e a sua meta agora é saber {qual formato repetir}.", grande: true, cta: "Continuar" },
    {
      id: "pacto", tipo: "pacto",
      titulo: "Último passo",
      texto: "Eu gravei uma aula explicando o seu resultado e o plano dos 14 formatos. Ela não fica no ar pra sempre.",
      compromisso: "Eu me comprometo a assistir a aula até o final e testar o que aprender.",
      instrucao: "Segure para confirmar",
    },
    {
      id: "final", tipo: "final",
      titulo: "Seu plano está pronto",
      texto: "Na aula eu te mostro onde fica o Número Invisível no seu painel e como testar 14 formatos pra descobrir o que vale repetir no seu perfil.",
      cta: "Assistir à aula agora",
      nota: "A aula começa em seguida, assista com som",
    },
  ],
};
