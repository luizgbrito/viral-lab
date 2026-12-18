/*
 * Formulário do Plano Viralizaí: base do diagnóstico de perfil e dos 28 roteiros (Protocolo 14x2).
 * Junta o formulário de diagnóstico do Vinícius (@, e-mail, WhatsApp, objetivo, dificuldade, expectativa)
 * com o que o documento-mestre e a Clareza Estratégica pedem (oferta, público, diferenciais, voz, restrições,
 * formatos, referências e prints do perfil). Mantenha os ids: o painel e o diagnóstico usam eles.
 */
window.CHECKIN = {
  endpoint: location.hostname === "localhost" || location.hostname === "127.0.0.1"
    ? "http://localhost:3390"
    : "https://viral-lab-checkin.0ldn8c.easypanel.host",
  rota: "/api/viralizai",
  rotaArquivo: "/api/viralizai/arquivo",
  chave: "viral-lab-viralizai",
  areaMembros: "https://app.hub.la/m/4DH4rFR7RENbe3XjEXnR",
  textos: {
    chip: "Plano Viralizaí",
    titulo: "Vamos montar o seu plano. ", destaque: "Me conta do seu perfil.",
    desc: "Com essas respostas a equipe analisa o seu Instagram, prepara o seu diagnóstico de perfil e escreve os seus 28 roteiros. Quanto mais completo, mais a entrega fica com a sua cara.",
    meta: "Leva uns 10 minutos. Dá pra fechar e continuar depois.",
    fimTitulo: "Recebido", fimDestaque: "Seu plano já está em preparação.",
    fimDesc: "A equipe vai analisar o seu perfil e preparar o seu diagnóstico e os seus 28 roteiros. Você recebe tudo pelo WhatsApp assim que estiver pronto.",
  },

  perguntas: [
    // Identificação (formulário do Vinícius)
    { id: "nome", tipo: "texto", titulo: "Qual é o seu nome?", obrig: true, ph: "Seu nome" },
    { id: "instagram", tipo: "texto", titulo: "Qual é o @ do seu perfil?", desc: "Deixe o perfil público até receber o diagnóstico, pra equipe conseguir analisar.", obrig: true, ph: "@seuperfil" },
    { id: "email", tipo: "email", titulo: "Em qual e-mail você quer receber o seu diagnóstico?", obrig: true, ph: "nome@email.com" },
    { id: "whatsapp", tipo: "texto", titulo: "Qual é o seu WhatsApp com DDD?", desc: "É por ele que a gente entrega o plano e acompanha os seus 14 primeiros dias.", obrig: true, ph: "(11) 91234-5678" },

    // Negócio e oferta
    { id: "negocio", tipo: "longo", titulo: "O que você faz? Conte do seu negócio ou trabalho.", obrig: true, ph: "Ex.: sou nutricionista e atendo online; tenho uma confeitaria em Goiânia..." },
    { id: "oferta", tipo: "longo", titulo: "O que você vende hoje? Produtos, serviços e valores, se quiser.", obrig: true, ph: "Liste o principal primeiro" },
    { id: "produto_foco", tipo: "longo", titulo: "Qual produto ou serviço você mais vende hoje, ou qual você mais quer vender?", desc: "Os roteiros vão puxar o público pra esse produto.", obrig: true, ph: "Nome, pra quem é e por que é o principal" },
    { id: "historia_sucesso", tipo: "longo", titulo: "Conte uma história de sucesso desse produto ou serviço.", desc: "Um cliente real, o que ele vivia antes e o que mudou depois. Só o que for verdade e puder aparecer.", ph: "Pode deixar em branco se ainda não tiver" },
    { id: "transformacao", tipo: "longo", titulo: "Qual transformação quem compra de você quer alcançar?", desc: "O resultado que a pessoa deseja quando decide comprar.", obrig: true, ph: "Ex.: emagrecer sem dieta radical; organizar a vida financeira" },
    { id: "acao", tipo: "escolha", titulo: "Quando alguém gosta do seu conteúdo, qual é a ação mais valiosa pra você?", obrig: true,
      opcoes: ["Comprar um produto ou curso", "Chamar no WhatsApp ou Direct pra orçamento", "Agendar um atendimento ou consulta", "Ir até o meu espaço físico", "Seguir e acompanhar (ainda construindo audiência)", "Fechar parcerias e publis"] },
    { id: "publico", tipo: "longo", titulo: "Quem você quer atrair? Descreva a pessoa ideal que compra de você.", obrig: true, ph: "Quem é, o que vive, o que quer resolver" },
    { id: "diferencial", tipo: "longo", titulo: "Por que alguém escolheria você e não outra pessoa do seu nicho?", obrig: true },
    { id: "provas", tipo: "longo", titulo: "Que provas reais você tem? Resultados, clientes, tempo de experiência, formação.", desc: "Só o que for verdade e puder aparecer. A gente não inventa nada.", ph: "Pode deixar em branco se ainda não tiver" },

    // Objetivo e momento (formulário do Vinícius)
    { id: "objetivo", tipo: "longo", titulo: "Qual é o seu objetivo com o Instagram?", obrig: true },
    { id: "dificuldade", tipo: "longo", titulo: "Qual é a sua maior dificuldade com o Instagram hoje?", obrig: true },
    { id: "momento", tipo: "escolha", titulo: "Como está a sua rotina de postagem hoje?", obrig: true,
      opcoes: ["Posto todo dia ou quase", "Posto algumas vezes por semana", "Posto de vez em quando", "Parei e quero voltar", "Estou começando agora"] },
    { id: "tempo_gravar", tipo: "escolha", titulo: "Quanto tempo por dia você consegue dedicar a gravar e postar?", obrig: true,
      opcoes: ["Até 15 minutos", "De 15 a 30 minutos", "De 30 minutos a 1 hora", "Mais de 1 hora"] },

    // Comunicação
    { id: "aparecer", tipo: "escolha", titulo: "Como você se sente aparecendo em vídeo?", obrig: true,
      opcoes: ["Gravo falando pra câmera tranquilo", "Gravo, mas travo e regravo muito", "Prefiro narrar sem mostrar o rosto", "Não quero aparecer de jeito nenhum"] },
    { id: "tom", tipo: "longo", titulo: "Como é o seu jeito de falar? Como você quer soar nos vídeos?", ph: "Ex.: direto e engraçado; calmo e técnico; próximo, como amiga..." },
    { id: "formatos", tipo: "longo", titulo: "Que tipos de vídeo você gosta de fazer, ou já funcionaram pra você?", ph: "Ex.: tela dividida, bastidores, dicas rápidas, react..." },
    { id: "referencias", tipo: "longo", titulo: "Quais perfis você admira ou usa de referência?", ph: "@perfil1, @perfil2..." },
    { id: "restricoes", tipo: "longo", titulo: "Tem algo que você não pode ou não quer falar ou mostrar?", desc: "Regras da sua profissão (conselhos de classe), clientes, família, temas que prefere evitar.", ph: "Ex.: não posso mostrar antes e depois de pacientes" },

    // Prints (o perfil pode estar privado ou a análise pode não ver tudo)
    { id: "prints", tipo: "arquivos", max: 6, titulo: "Envie prints do seu perfil.", desc: "O topo do perfil (foto, nome, bio e destaques) e, se puder, a tela de Insights dos últimos 30 dias. Até 6 imagens.", obrig: true },

    // Expectativa (formulário do Vinícius)
    { id: "expectativa", tipo: "longo", titulo: "O que você espera do seu diagnóstico e dos seus roteiros?", obrig: true },
    { id: "aberto", tipo: "longo", titulo: "Quer contar mais alguma coisa pra equipe?" },
  ],
};
