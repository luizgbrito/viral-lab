/*
 * Check-in do aluno Viral LAB: perguntas do formulário de onboarding.
 * Modelado no onboarding do Formato Criativo de Conteúdo, adaptado ao Viral LAB.
 * O painel de respostas usa os mesmos ids; ao mudar o texto de uma pergunta, mantenha o id.
 *
 * Tipos: texto (linha curta), longo (parágrafo), email, escolha (uma opção).
 * obrig: true = não deixa avançar vazio.
 */
window.CHECKIN = {
  // A prévia local usa a API local. O site publicado usa o serviço do Easypanel.
  endpoint: location.hostname === "localhost" || location.hostname === "127.0.0.1"
    ? "http://localhost:3390"
    : "https://viral-lab-checkin.0ldn8c.easypanel.host",
  // Link do presente de boas-vindas. Vazio = a tela final não mostra o botão de presente.
  presente: "",
  // Botão da tela final na página /onboarding
  areaMembros: "https://app.hub.la/m/4DH4rFR7RENbe3XjEXnR",

  perguntas: [
    { id: "nome", tipo: "texto", titulo: "Qual é o seu nome?", obrig: true, ph: "Seu nome" },
    { id: "email", tipo: "email", titulo: "Qual e-mail você usou na compra?", desc: "É por ele que a gente te encontra na área de membros.", obrig: true, ph: "nome@email.com" },
    { id: "instagram", tipo: "texto", titulo: "Qual é o seu Instagram?", obrig: true, ph: "@seuperfil" },
    { id: "seguidores", tipo: "escolha", titulo: "Quantos seguidores você tem hoje?", obrig: true,
      opcoes: ["Menos de 1 mil", "De 1 mil a 5 mil", "De 5 mil a 10 mil", "De 10 mil a 50 mil", "De 50 mil a 100 mil", "Mais de 100 mil"] },
    { id: "idade", tipo: "escolha", titulo: "Qual é a sua idade?", obrig: true,
      opcoes: ["Menos de 18 anos", "18 a 24 anos", "25 a 29 anos", "30 a 34 anos", "35 a 39 anos", "40 a 44 anos", "45 a 49 anos", "50 a 54 anos", "55 a 59 anos", "60 anos ou mais"] },
    { id: "nicho", tipo: "longo", titulo: "Qual é o seu nicho? Ou com quais nichos você trabalha?", obrig: true, ph: "Ex.: confeitaria, estética, finanças..." },
    { id: "realidade", tipo: "escolha", titulo: "Qual opção mais representa a sua realidade hoje?", obrig: true,
      opcoes: ["CLT / emprego formal", "Freelancer", "Gestor de tráfego", "Editor(a) de vídeo", "Profissional liberal (nutricionista, psicólogo, advogado...)", "Autônomo (confeiteira, designer, cabeleireira...)", "Empreendedor(a) / dono(a) de negócio", "Social media / marketing / conteúdo", "Influenciador(a) / criador(a) de conteúdo", "Estudante", "Desempregado(a)"] },
    { id: "cria_para", tipo: "escolha", titulo: "Você cria conteúdo para:", obrig: true,
      opcoes: ["Meu próprio perfil", "Perfis de clientes", "Os dois"] },
    { id: "tempo", tipo: "escolha", titulo: "Há quanto tempo você acompanha o Vinícius?", obrig: true,
      opcoes: ["Comecei a acompanhar agora", "Menos de 3 meses", "Entre 3 meses e 1 ano", "Mais de 1 ano"] },
    { id: "outros", tipo: "escolha", titulo: "Já comprou algum outro produto do Vinícius?", obrig: true,
      opcoes: ["Não, o Viral LAB é o meu primeiro", "Sim, já comprei outro antes"] },
    { id: "dificuldade", tipo: "escolha", titulo: "Qual é a sua maior dificuldade na hora de criar conteúdo?", obrig: true,
      opcoes: ["Ter ideias e escolher o assunto", "Escrever o roteiro", "Ficar travado na frente da câmera", "Edição", "Medo do que vão pensar", "Ler os números e saber o que repetir", "Falta de equipamento", "Não ter um cenário legal"] },
    { id: "situacao", tipo: "longo", titulo: "Descreva uma situação em que essa dificuldade te travou.", ph: "Pode contar com detalhes" },
    { id: "menos_gosta", tipo: "longo", titulo: "O que você menos gosta de fazer na hora de criar conteúdo?" },
    { id: "um_problema", tipo: "longo", titulo: "Se pudesse pedir pro Viral LAB resolver UM único problema, qual seria?", obrig: true },
    { id: "por_que_nao", tipo: "longo", titulo: "Por que você acha que o seu conteúdo ainda não funciona tanto quanto você gostaria?" },
    { id: "viralizar", tipo: "longo", titulo: "Sem pensar muito: o que você acha que faz um vídeo viralizar?" },
    { id: "pensar", tipo: "longo", titulo: "O que você acha que as pessoas vão pensar quando você posta um vídeo?" },
    { id: "desistir", tipo: "longo", titulo: "Qual situação quase te fez desistir de criar conteúdo?" },
    { id: "tentou", tipo: "longo", titulo: "Antes do Viral LAB, o que você já tinha tentado pra crescer no Instagram?" },
    { id: "receio", tipo: "longo", titulo: "Teve alguma dúvida ou receio que quase te impediu de entrar no Viral LAB? Qual?" },
    { id: "decisivo", tipo: "longo", titulo: "O que foi decisivo pra você vencer esse receio e entrar?" },
    { id: "motivo", tipo: "escolha", titulo: "Quando você comprou o Viral LAB, qual foi o maior motivo?", obrig: true,
      opcoes: ["Viralizar meus vídeos", "Conquistar mais clientes", "Ganhar mais dinheiro", "Construir uma comunidade", "Fechar parcerias com marcas", "Ser reconhecido(a)", "Ganhar seguidores"] },
    { id: "mudar", tipo: "longo", titulo: "O que criar conteúdo pode mudar na sua vida? Por que você quer isso?" },
    { id: "sucesso", tipo: "longo", titulo: "Além das conquistas materiais, qual conquista faria você sentir que chegou lá?" },
    { id: "elogio", tipo: "longo", titulo: "Qual elogio você mais gostaria de receber sobre o seu conteúdo? De quem?" },
    { id: "visto", tipo: "longo", titulo: "Como você quer ser visto(a) por causa do seu conteúdo?" },
    { id: "ridiculo", tipo: "longo", titulo: "Qual é a coisa mais ridícula do Instagram na sua opinião? O que você nunca faria?" },
    { id: "renda", tipo: "escolha", titulo: "Hoje, qual é a sua faixa de renda mensal aproximada?",
      opcoes: ["Não tenho renda no momento", "Até R$ 2.000", "De R$ 2.001 a R$ 5.000", "De R$ 5.001 a R$ 10.000", "De R$ 10.001 a R$ 20.000", "De R$ 20.001 a R$ 50.000", "Acima de R$ 50.000", "Prefiro não responder"] },
    { id: "pergunta_jube", tipo: "longo", titulo: "Se estivesse uma hora na frente do Vinícius, o que você perguntaria?" },
    { id: "aberto", tipo: "longo", titulo: "Esse espaço é só seu. Me conte o que quiser." },
  ],
};
