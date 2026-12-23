/* Motor do quiz do Viral LAB. Textos e opções ficam em perguntas.js. */
(function () {
  "use strict";

  const quiz = window.QUIZ;
  const perguntas = quiz.perguntas;
  const respostas = {};
  const tela = document.getElementById("tela");
  const barra = document.getElementById("barra");
  const progresso = document.querySelector(".progresso");
  const voltar = document.getElementById("voltar");
  const reduzirMovimento = window.matchMedia("(prefers-reduced-motion: reduce)");
  const numero = new Intl.NumberFormat("pt-BR");
  const telasDepoisDasPerguntas = ["diagnostico", "prova", "pacto", "final"];
  const ultimaEtapa = perguntas.length + telasDepoisDasPerguntas.length - 1;
  let indice = 0;
  let avancando = null;

  const ICONES = {
    semente: '<path d="M12 21v-9"/><path d="M12 12C12 7 8 4 3 4c0 5 4 8 9 8Z"/><path d="M12 14c0-4 3-7 8-7 0 4-3 7-8 7Z"/>',
    calendario: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    queda: '<path d="m22 17-8.5-8.5-5 5L2 7"/><path d="M16 17h6v-6"/>',
    subida: '<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    repetir: '<path d="m17 1 4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="m7 23-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>',
    video: '<path d="m23 7-7 5 7 5V7Z"/><rect x="1" y="5" width="15" height="14" rx="2"/>',
    saude: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M12 8v8M8 12h8"/>',
    livro: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/>',
    camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z"/><circle cx="12" cy="13" r="3"/>',
    loja: '<path d="m3 9 1-5h16l1 5"/><path d="M3 9v11h18V9"/><path d="M3 9h18"/><path d="M9 20v-6h6v6"/>',
    lapis: '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>',
    maleta: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    dinheiro: '<path d="M12 1v22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
    estrela: '<path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01Z"/>',
    pessoas: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    ideia: '<path d="M9 18h6M10 22h4"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"/>',
    play: '<path d="M6 3l14 9-14 9V3Z"/>',
    seta: '<path d="M5 12h14M12 5l7 7-7 7"/>',
    digital: '<path d="M12 10a2 2 0 0 0-2 2c0 1-.1 2.5-.5 4M14 13c0 2.4-.6 4.9-1 6M17 11c.2 3.6-.3 6.8-1.1 9.2M6 13a6 6 0 1 1 12-1M3 16c.6-1.5 1-2.8 1-4a8 8 0 1 1 16 0v2M8 18l-1 2M11 18l-1 3M19 17l-.5 2"/>',
  };

  function icone(nome) {
    return '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONES[nome] + "</svg>";
  }

  function textoSeguro(texto) {
    return String(texto).replace(/[&<>"]/g, (letra) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;",
    })[letra]);
  }

  // O pixel é o da UTMify e chega um pouco depois da página: o evento espera por ele, por até 10 segundos.
  function evento(nome, dados, tentativa = 0) {
    if (typeof window.fbq === "function") window.fbq("trackCustom", nome, dados);
    else if (tentativa < 20) setTimeout(() => evento(nome, dados, tentativa + 1), 500);
  }

  function salvar() {
    const { arroba, ...preferencias } = respostas;
    try { localStorage.setItem("viral_quiz", JSON.stringify(preferencias)); } catch {}
  }

  function rotulo(id) {
    const pergunta = perguntas.find((item) => item.id === id);
    return pergunta.opcoes.find((opcao) => opcao.id === respostas[id])?.rotulo || "";
  }

  function ir(proximo) {
    window.clearTimeout(avancando);
    avancando = null;
    indice = proximo;
    desenhar(true);
  }

  function desenhar(moverFoco = false) {
    const inicio = indice === 0;
    const fim = indice > ultimaEtapa;
    const pergunta = perguntas[indice - 1];
    const atual = Math.min(indice, ultimaEtapa);
    const percentual = Math.round(atual / ultimaEtapa * 100);
    const tipo = inicio ? "abertura"
      : pergunta ? pergunta.tipo || "pergunta"
      : telasDepoisDasPerguntas[indice - perguntas.length - 1];

    voltar.hidden = inicio;
    barra.style.width = percentual + "%";
    progresso.setAttribute("aria-valuemax", ultimaEtapa);
    progresso.setAttribute("aria-valuenow", atual);
    progresso.setAttribute("aria-valuetext", fim ? "Quiz concluído" : atual + " de " + ultimaEtapa);
    document.body.dataset.tela = tipo;
    const etapa = pergunta?.id || tipo;
    window.jornadaQuiz?.(etapa);
    evento("QuizEtapa", { etapa, ordem: indice });

    tela.classList.remove("entrar");
    void tela.offsetWidth;
    if (inicio) desenharAbertura();
    else if (fim) desenharResultado();
    else if (tipo === "diagnostico") desenharDiagnostico();
    else if (tipo === "prova") desenharProva();
    else if (tipo === "pacto") desenharAssinatura();
    else if (tipo === "perfil") desenharPerfil(pergunta);
    else if (tipo === "meta") desenharMeta(pergunta);
    else desenharPergunta(pergunta);
    tela.classList.add("entrar");

    if (moverFoco) tela.querySelector("h1, h2").focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  function desenharAbertura() {
    const abertura = quiz.abertura;
    const titulo = textoSeguro(abertura.titulo).replace(/\{([^}]+)\}/g, '<span class="verde">$1</span>');
    tela.innerHTML =
      '<div class="abertura">' +
      '<img class="logo" src="../imagens/viral-lab-transparente.webp" alt="Viral LAB" width="108" height="63">' +
      '<h1 class="titulo metal" tabindex="-1">' + titulo + '</h1>' +
      '<p class="sub">' + textoSeguro(abertura.texto) + '</p>' +
      '<button type="button" class="botao">' + textoSeguro(abertura.cta) + icone("seta") + '</button></div>';
    tela.querySelector("button").onclick = () => ir(1);
  }

  function cabecaPergunta(pergunta) {
    return '<p class="etapa">Pergunta ' + indice + ' de ' + perguntas.length + '</p>' +
      '<h2 class="pergunta" tabindex="-1">' + textoSeguro(pergunta.titulo) + '</h2>' +
      (pergunta.texto ? '<p class="sub">' + textoSeguro(pergunta.texto) + '</p>' : '');
  }

  function desenharPergunta(pergunta) {
    tela.innerHTML = cabecaPergunta(pergunta) +
      '<div class="opcoes">' + pergunta.opcoes.map((opcao) => {
        const selecionada = respostas[pergunta.id] === opcao.id;
        return '<button type="button" class="opcao' + (selecionada ? ' marcada' : '') +
          '" aria-pressed="' + selecionada + '"><span class="bolha">' + icone(opcao.icone) +
          '</span><span>' + textoSeguro(opcao.rotulo) + '</span></button>';
      }).join("") + '</div>';

    const botoes = tela.querySelectorAll(".opcao");
    botoes.forEach((botao, posicao) => {
      botao.onclick = () => {
        if (avancando !== null) return;
        respostas[pergunta.id] = pergunta.opcoes[posicao].id;
        botoes.forEach((item) => {
          item.classList.toggle("marcada", item === botao);
          item.setAttribute("aria-pressed", item === botao ? "true" : "false");
        });
        salvar();
        avancando = window.setTimeout(() => ir(indice + 1), reduzirMovimento.matches ? 0 : 180);
      };
    });
  }

  function desenharPerfil(pergunta) {
    tela.innerHTML = cabecaPergunta(pergunta) +
      '<form class="resposta-perfil"><label class="campo-perfil"><span aria-hidden="true">@</span>' +
      '<input aria-label="Usuário do Instagram" name="perfil" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="31" placeholder="seu_usuario"></label>' +
      '<p class="erro-perfil" role="alert" hidden>Use apenas letras, números, ponto ou sublinhado no seu @.</p>' +
      '<button class="botao" type="submit">Continuar' + icone("seta") + '</button>' +
      '<button class="pular" type="button">Ainda não tenho um perfil</button></form>';
    const formulario = tela.querySelector("form");
    const campo = formulario.elements.perfil;
    const erro = tela.querySelector(".erro-perfil");
    campo.value = respostas.arroba || "";
    campo.oninput = () => {
      erro.hidden = true;
      campo.removeAttribute("aria-invalid");
    };
    formulario.onsubmit = (eventoForm) => {
      eventoForm.preventDefault();
      const arroba = campo.value.trim().replace(/^@/, "");
      if (!/^[a-z\d._]{1,30}$/i.test(arroba)) {
        erro.hidden = false;
        campo.setAttribute("aria-invalid", "true");
        campo.focus();
        return;
      }
      respostas.arroba = arroba;
      evento("QuizArroba", {});
      ir(indice + 1);
    };
    tela.querySelector(".pular").onclick = () => {
      delete respostas.arroba;
      ir(indice + 1);
    };
  }

  function desenharMeta(pergunta) {
    tela.innerHTML = cabecaPergunta(pergunta) +
      '<div class="meta-card"><output class="meta-valor" for="meta">+' + numero.format(pergunta.inicial) +
      '</output><span class="meta-unidade">seguidores</span>' +
      '<input id="meta" type="range" aria-label="Meta de novos seguidores" min="' + pergunta.min +
      '" max="' + pergunta.max + '" step="' + pergunta.passo + '">' +
      '<div class="metas-rapidas" aria-label="Metas sugeridas">' + pergunta.atalhos.map((meta) =>
        '<button type="button" class="meta-atalho" aria-pressed="false" data-meta="' + meta + '">' + numero.format(meta) + '</button>'
      ).join("") + '</div></div><button type="button" class="botao" data-meta-continuar>Continuar' +
      icone("seta") + '</button>';
    const controle = tela.querySelector("#meta");
    const valor = tela.querySelector("output");
    const atalhos = tela.querySelectorAll(".meta-atalho");
    controle.value = respostas.meta || pergunta.inicial;
    const atualizar = () => {
      const meta = Number(controle.value);
      respostas.meta = meta;
      valor.textContent = "+" + numero.format(meta);
      controle.setAttribute("aria-valuetext", numero.format(meta) + " novos seguidores");
      atalhos.forEach((atalho) => {
        atalho.setAttribute("aria-pressed", Number(atalho.dataset.meta) === meta ? "true" : "false");
      });
    };
    controle.oninput = atualizar;
    atalhos.forEach((atalho) => {
      atalho.onclick = () => { controle.value = atalho.dataset.meta; atualizar(); };
    });
    tela.querySelector("[data-meta-continuar]").onclick = () => { salvar(); ir(indice + 1); };
    atualizar();
  }

  function desenharAssinatura() {
    const compromisso = quiz.compromisso;
    const perfil = respostas.arroba ? "@" + respostas.arroba : "Meu perfil";
    tela.innerHTML =
      '<div class="assinatura"><p class="etapa">Seu compromisso</p>' +
      '<h2 class="titulo metal" tabindex="-1">' + textoSeguro(compromisso.titulo) + '</h2>' +
      '<blockquote class="cartao-assinatura"><p>' + textoSeguro(compromisso.texto) + '</p>' +
      '<b>' + textoSeguro(perfil) + '</b></blockquote>' +
      '<button type="button" class="assinar">' + icone("digital") + textoSeguro(compromisso.cta) + '</button>' +
      '<button type="button" class="pular">Continuar sem assinar</button></div>';
    const cartao = tela.querySelector(".cartao-assinatura");
    const botao = tela.querySelector(".assinar");
    botao.onclick = () => {
      respostas.assinou = true;
      salvar();
      evento("QuizCompromisso", {});
      cartao.classList.add("assinado");
      botao.textContent = "Compromisso assinado";
      botao.disabled = true;
      avancando = window.setTimeout(() => ir(indice + 1), reduzirMovimento.matches ? 0 : 360);
    };
    tela.querySelector(".pular").onclick = () => {
      respostas.assinou = false;
      salvar();
      ir(indice + 1);
    };
  }

  function desenharDiagnostico() {
    const recomendacao = quiz.recomendacoes[respostas.trava];
    const titulo = respostas.tempo === "agora" && respostas.trava === "repetir"
      ? "Compare duas versões do seu primeiro Reel"
      : recomendacao.titulo;
    const exemplo = respostas.trava === "camera"
      ? "Grave as imagens do seu assunto primeiro e narre por cima para criar seu Reel."
      : quiz.exemplos[respostas.nicho];
    const primeiroTeste = respostas.tempo === "agora" || respostas.formatos === "primeiro"
      ? quiz.primeiroTeste.primeiro
      : quiz.primeiroTeste[respostas.formatos];
    const comoTestar = respostas.trava === "views" || respostas.trava === "repetir"
      ? respostas.tempo === "agora" || respostas.formatos === "primeiro"
        ? "Grave duas versões do seu primeiro Reel e mude apenas a abertura. Assim você já tem o que comparar."
        : recomendacao.texto
      : primeiroTeste;
    tela.innerHTML =
      '<section class="diagnostico"><p class="etapa">Seu diagnóstico</p>' +
      '<h2 class="titulo metal" tabindex="-1">' + textoSeguro(titulo) + '</h2>' +
      '<div class="leitura"><h3>O que gravar</h3><p>' + textoSeguro(exemplo) + '</p></div>' +
      '<div class="leitura"><h3>Como testar</h3><p>' + textoSeguro(comoTestar) + '</p></div>' +
      '<div class="leitura"><h3>O que observar</h3><p>' + textoSeguro(quiz.leitura[respostas.numero]) + '</p></div>' +
      '<button type="button" class="botao">Continuar' + icone("seta") + '</button></section>';
    tela.querySelector("button").onclick = () => ir(indice + 1);
  }

  function desenharProva() {
    const prova = quiz.prova;
    tela.innerHTML =
      '<section class="prova"><p class="etapa">Da prática</p>' +
      '<h2 class="titulo metal" tabindex="-1">' + textoSeguro(prova.titulo) + '</h2>' +
      '<div class="provas-quiz">' + prova.imagens.map(registro =>
        '<figure><a href="' + textoSeguro(registro.arquivo) + '" target="_blank" rel="noopener"><img src="' +
        textoSeguro(registro.arquivo) + '" alt="' + textoSeguro(registro.alt) +
        '" width="820" height="1680"></a><figcaption>' + textoSeguro(registro.rotulo) + '</figcaption></figure>'
      ).join("") + '</div>' +
      '<p class="sub">' + textoSeguro(prova.texto) + '</p>' +
      '<blockquote class="depoimento-quiz"><p>“' + textoSeguro(prova.depoimento) + '”</p><cite>' +
      textoSeguro(prova.autor) + '</cite></blockquote>' +
      '<details class="relato-quiz"><summary>Ver a mensagem original do Rone</summary><img src="' +
      textoSeguro(prova.printDepoimento) + '" alt="Mensagem de Rone Arruda indicando o trabalho do Vinícius" loading="lazy"></details>' +
      '<div class="autor-quiz"><img src="' + textoSeguro(prova.retrato) + '" alt="" width="38" height="38"><b>Vinícius Jubé</b></div>' +
      '<button type="button" class="botao">Continuar' + icone("seta") + '</button></section>';
    tela.querySelector("button").onclick = () => ir(indice + 1);
  }

  function desenharResultado() {
    const url = new URL(quiz.destino, window.location.href);
    url.search = window.location.search;
    url.searchParams.set("q_nicho", respostas.nicho);
    tela.innerHTML =
      '<div class="resultado">' +
      '<span class="selo-ico">' + icone("check") + '</span>' +
      '<p class="etapa">' + (respostas.assinou ? 'Seu plano assinado' : 'Seu próximo teste') + '</p>' +
      '<h2 class="titulo metal" tabindex="-1">Descubra seu Formato Assinatura em 14 dias</h2>' +
      '<div class="contexto">' +
      (respostas.arroba ? '<span>Perfil</span><b>@' + textoSeguro(respostas.arroba) + '</b>' : '') +
      '<span>Nicho</span><b>' + textoSeguro(rotulo("nicho")) + '</b>' +
      '<span>Objetivo</span><b>' + textoSeguro(rotulo("sonho")) + '</b>' +
      '<span>Meta em 3 meses</span><b>+' + numero.format(respostas.meta) + ' seguidores</b></div>' +
      '<p class="texto">' + textoSeguro(quiz.final.texto) + '</p>' +
      '<a class="botao verde-botao" href="' + textoSeguro(url.href) + '">' +
      icone("play") + textoSeguro(quiz.final.cta) + '</a></div>';

    tela.querySelector("a").onclick = () => {
      window.jornadaQuiz?.("clique_vsl");
      evento("QuizConcluido", {
        nicho: respostas.nicho, momento: respostas.tempo, trava: respostas.trava, objetivo: respostas.sonho,
        formatos: respostas.formatos, metrica: respostas.numero,
      });
    };
  }

  voltar.onclick = () => ir(indice - 1);
  desenhar();
})();
