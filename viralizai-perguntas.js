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
    meta: "Leva uns 5 minutos. Dá pra fechar e continuar depois.",
    fimTitulo: "Recebido", fimDestaque: "Seu plano já está em preparação.",
    fimDesc: "A equipe vai analisar o seu perfil e preparar o seu diagnóstico e os seus 28 roteiros. Você recebe tudo pelo WhatsApp assim que estiver pronto.",
  },

  perguntas: [
    { id: "nome", tipo: "texto", titulo: "Qual é o seu nome?", obrig: true, ph: "Seu nome" },
    { id: "instagram", tipo: "texto", titulo: "Qual é o @ do seu perfil?", obrig: true, ph: "@seuperfil" },
    { id: "whatsapp", tipo: "texto", titulo: "Seu WhatsApp com DDD", desc: "É por ele que você recebe o plano e o acompanhamento.", obrig: true, ph: "(11) 91234-5678" },
    { id: "negocio", tipo: "longo", titulo: "O que você faz e quem é o seu cliente ideal?", obrig: true, ph: "Ex.: nutricionista online para mulheres acima de 30 que querem emagrecer" },
    { id: "produto_foco", tipo: "longo", titulo: "Qual produto ou serviço você mais vende, ou mais quer vender?", obrig: true },
    { id: "transformacao", tipo: "longo", titulo: "Que transformação o seu cliente busca quando compra de você?", obrig: true },
    { id: "provas", tipo: "longo", titulo: "Por que escolhem você? Conte uma história real de cliente ou resultado.", desc: "Só o que for verdade e puder aparecer.", ph: "Pode deixar em branco se ainda não tiver" },
    { id: "objetivo", tipo: "longo", titulo: "Qual é o seu objetivo com o Instagram e o que mais te trava hoje?", obrig: true },
    { id: "momento", tipo: "escolha", titulo: "Como está a sua rotina de postagem?", obrig: true,
      opcoes: ["Posto todo dia ou quase", "Algumas vezes por semana", "De vez em quando", "Parei e quero voltar", "Estou começando agora"] },
    { id: "tempo_gravar", tipo: "escolha", titulo: "Quanto tempo por dia você tem pra gravar e postar?", obrig: true,
      opcoes: ["Até 15 minutos", "15 a 30 minutos", "30 minutos a 1 hora", "Mais de 1 hora"] },
    { id: "aparecer", tipo: "escolha", titulo: "Como você se sente aparecendo em vídeo?", obrig: true,
      opcoes: ["Gravo falando pra câmera tranquilo", "Gravo, mas travo e regravo muito", "Prefiro narrar sem mostrar o rosto", "Não quero aparecer"] },
    { id: "tom", tipo: "longo", titulo: "Como você fala? Cite também perfis que te inspiram.", ph: "Ex.: direto e engraçado. Gosto do @perfil1 e @perfil2" },
    { id: "restricoes", tipo: "longo", titulo: "Tem algo que você não pode ou não quer mostrar?", desc: "Regras da sua profissão, clientes, família, temas a evitar.", ph: "Pode deixar em branco" },
    { id: "prints", tipo: "arquivos", max: 10, obrig: true, titulo: "Agora os prints do seu perfil.",
      desc: "São eles que a equipe analisa. Tire print de tela no celular e envie até 10 imagens:",
      guia: [
        ["Topo do perfil", "Foto, nome, bio, números de seguidores e destaques."],
        ["Feed", "A grade com os últimos posts, rolando um pouco."],
        ["Painel profissional", "Visão geral dos últimos 30 dias: contas alcançadas e engajadas."],
        ["Seu público", "Seguidores: idade, gênero e principais cidades."],
        ["Insights de 2 Reels", "O que mais performou e um recente: toque no Reel e em Ver insights."],
        ["Link da bio aberto", "A página ou o WhatsApp que abre quando alguém clica."],
      ] },
  ],
};
