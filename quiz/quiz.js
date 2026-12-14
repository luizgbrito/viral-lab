/* Motor do quiz do Viral LAB. Textos ficam em perguntas.js. */
(function () {
  "use strict";

  const Q = window.QUIZ;
  const telas = Q.telas;
  const respostas = {};
  let indice = 0;

  /* ---------- Ícones (SVG de traço, nada de emoji) ---------- */
  const ICONES = {
    semente: '<path d="M12 21v-9"/><path d="M12 12C12 7 8 4 3 4c0 5 4 8 9 8Z"/><path d="M12 14c0-4 3-7 8-7 0 4-3 7-8 7Z"/>',
    calendario: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    relogio: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    camadas: '<path d="M12 2 2 7l10 5 10-5-10-5Z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
    queda: '<path d="m22 17-8.5-8.5-5 5L2 7"/><path d="M16 17h6v-6"/>',
    subida: '<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
    chama: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5Z"/>',
    cadeado: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    aberto: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    duvida: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    repetir: '<path d="m17 1 4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="m7 23-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>',
    grade: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
    video: '<path d="m23 7-7 5 7 5V7Z"/><rect x="1" y="5" width="15" height="14" rx="2"/>',
    brilho: '<path d="M12 3l1.9 5.8L20 10l-6.1 1.2L12 17l-1.9-5.8L4 10l6.1-1.2Z"/><path d="M19 17v4M17 19h4"/>',
    saude: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M12 8v8M8 12h8"/>',
    atividade: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
    casa: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><path d="M9 22V12h6v10"/>',
    conversa: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    camiseta: '<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23Z"/>',
    livro: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/>',
    camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z"/><circle cx="12" cy="13" r="3"/>',
    talheres: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
    loja: '<path d="m3 9 1-5h16l1 5"/><path d="M3 9v11h18V9"/><path d="M3 9h18"/><path d="M9 20v-6h6v6"/>',
    coracao: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    lapis: '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>',
    maleta: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    dinheiro: '<path d="M12 1v22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
    estrela: '<path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01Z"/>',
    pessoas: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    ideia: '<path d="M9 18h6M10 22h4"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"/>',
    lua: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"/>',
    sol: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
    contraste: '<circle cx="12" cy="12" r="10"/><path d="M12 2a10 10 0 0 1 0 20Z" fill="currentColor"/>',
    olho: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    seguidor: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/>',
    mensagem: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z"/>',
    enviar: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    play: '<path d="M6 3l14 9-14 9V3Z"/>',
    alerta: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4M12 17h.01"/>',
    seta: '<path d="M5 12h14M12 5l7 7-7 7"/>',
    digital: '<path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"/><path d="M14 13.12c0 2.38 0 6.38-1 8.88"/><path d="M17.29 21.02c.12-.6.43-2.3.5-3.02"/><path d="M2 12a10 10 0 0 1 18-6"/><path d="M2 16h.01"/><path d="M21.8 16c.2-2 .131-5.354 0-6"/><path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2"/><path d="M8.65 22c.21-.66.45-1.32.57-2"/><path d="M9 6.8a6 6 0 0 1 9 5.2v2"/>',
  };
  function icone(nome, classe) {
    return '<svg class="ico ' + (classe || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONES[nome] || "") + "</svg>";
  }

  /* ---------- Utilidades ---------- */
  const $tela = document.getElementById("tela");
  const $barra = document.getElementById("barra");
  const $voltar = document.getElementById("voltar");
  const totalPerguntas = Math.max(...telas.map((t) => t.progresso || 0));

  function esc(s) {
    return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  }
  // {palavra} vira destaque verde
  function destaque(s) {
    return esc(s).replace(/\{([^}]+)\}/g, '<span class="verde">$1</span>');
  }
  const fmt = (n) => new Intl.NumberFormat("pt-BR").format(Math.round(n));
  function vibrar(p) { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} }
  function hash(s) { let h = 0; for (let i = 0; i < s.length; i++) h = (h << 5) - h + s.charCodeAt(i); return Math.abs(h); }
  function girar(lista, n) { const k = n % lista.length; return lista.slice(k).concat(lista.slice(0, k)); }
  function rotuloDe(telaId, opcaoId) {
    const t = telas.find((x) => x.id === telaId);
    const o = t && t.opcoes && t.opcoes.find((x) => x.id === opcaoId);
    return o ? o.rotulo : "";
  }
  function arroba() { return respostas.arroba || "seu_perfil"; }

  /* ---------- Pixel e salvamento ---------- */
  function iniciarPixel() {
    if (!Q.pixel || window.fbq) return;
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    fbq("init", Q.pixel); fbq("track", "PageView");
  }
  function evento(nome, dados) { if (window.fbq) fbq("trackCustom", nome, dados || {}); }
  function salvar() { try { localStorage.setItem("viral_quiz", JSON.stringify(respostas)); } catch (e) {} }

  /* ---------- Diagnóstico ---------- */
  const FORMATOS = {
    criador: ["React", "Caixinha de perguntas", "POV", "Ruim, bom, excelente"],
    digital: ["Comparação entre caixas", "React", "Tutorial", "Caixinha de perguntas"],
    estetica: ["Antes e depois", "Bastidores", "Ruim, bom, excelente", "Tutorial"],
    saude: ["Caixinha de perguntas", "Mito ou verdade", "React", "Narrado"],
    fitness: ["Antes e depois", "Ruim, bom, excelente", "Tutorial", "React"],
    casa: ["Bastidores", "Antes e depois", "Comparação entre caixas", "Tour"],
    terapias: ["Caixinha de perguntas", "Mito ou verdade", "Narrado", "POV"],
    moda: ["Ruim, bom, excelente", "Comparação entre caixas", "POV", "Bastidores"],
    educacao: ["Caixinha de perguntas", "Ruim, bom, excelente", "Tutorial", "Mito ou verdade"],
    arte: ["Bastidores", "Antes e depois", "Narrado", "React"],
    food: ["Bastidores", "Ruim, bom, excelente", "Tutorial", "Antes e depois"],
    negocio: ["Caixinha de perguntas", "Bastidores", "Comparação entre caixas", "React"],
    maternidade: ["POV", "Caixinha de perguntas", "Narrado", "Bastidores"],
    outro: ["React", "Caixinha de perguntas", "Ruim, bom, excelente", "Bastidores"],
  };
  function diagnostico() {
    const h = hash(arroba());
    const fortes = girar([
      "Você já tem disposição pra gravar",
      "O seu nicho é fácil do algoritmo entender",
      "Você tem assunto de sobra pra virar vídeo",
      "O seu público já sabe o que esperar de você",
      "Você já tem vídeos pra comparar e aprender",
    ], h).slice(0, 3);
    const fracos = [];
    if (respostas.formatos === "1" || respostas.formatos === "nsei") fracos.push("Você grava quase sempre do mesmo jeito");
    if (respostas.numero !== "sim") fracos.push("Você não olha o número que explica o resultado");
    if (respostas.queda === "sim" || respostas.queda === "asvezes") fracos.push("O vídeo perde força depois das primeiras horas");
    if (respostas.freq === "raro") fracos.push("Falta constância pro algoritmo te entender");
    if (respostas.freq === "diario" || respostas.freq === "varias") fracos.push("Você posta muito sem saber o que repetir");
    fracos.push("Ganchos fracos nos 2 primeiros segundos", "Sem um jeito de testar o que funciona");
    let potencial = 84;
    if (respostas.tempo === "anos" || respostas.tempo === "ano") potencial += 3;
    if (respostas.freq === "varias" || respostas.freq === "diario") potencial += 2;
    if (respostas.teto === "100k" || respostas.teto === "1m") potencial += 3;
    potencial = Math.min(94, potencial + (h % 4));
    const aproveitado = { "1k": 18, "10k": 29, "100k": 44, "1m": 61 }[respostas.teto] || 22;
    const nicho = rotuloDe("nicho", respostas.nicho) || "Criador de conteúdo";
    return { fortes, fracos: fracos.slice(0, 3), potencial, aproveitado, nicho, formatos: FORMATOS[respostas.nicho] || FORMATOS.outro };
  }

  /* ---------- Navegação ---------- */
  function ir(n) {
    indice = Math.max(0, Math.min(telas.length - 1, n));
    desenhar();
  }
  const proxima = () => { salvar(); ir(indice + 1); };

  function desenhar() {
    const t = telas[indice];
    const prog = t.progresso != null ? t.progresso / totalPerguntas : indice === 0 ? 0 : 1;
    $barra.style.width = prog * 100 + "%";
    document.body.dataset.tela = t.tipo;
    $voltar.hidden = !(t.tipo === "pergunta" || t.tipo === "campo" || t.tipo === "escala" || t.tipo === "controle") || indice === 0;
    evento("QuizEtapa", { etapa: t.id, ordem: indice });
    $tela.classList.remove("entrar");
    void $tela.offsetWidth;
    $tela.innerHTML = "";
    (TIPOS[t.tipo] || TIPOS.frase)(t, $tela);
    $tela.classList.add("entrar");
    window.scrollTo(0, 0);
  }
  $voltar.addEventListener("click", () => {
    let n = indice - 1;
    while (n > 0 && ["carregando", "diagnostico", "projecao"].includes(telas[n].tipo)) n--;
    ir(n);
  });

  /* ---------- Telas ---------- */
  const TIPOS = {
    abertura(t, el) {
      el.innerHTML =
        '<div class="abertura">' +
        '<p class="marca">' + esc(t.marca) + "</p>" +
        '<div class="pilha">' +
        t.notificacoes.map((n, i) =>
          '<div class="notif' + (i ? " atras" : "") + '" style="--i:' + i + '"><img src="../imagens/favicon-64.png" alt="" width="34" height="34"><div><p class="notif-topo"><span>Instagram</span><span>agora</span></p><p class="notif-texto">' + esc(n) + "</p></div></div>"
        ).join("") +
        "</div>" +
        '<h1 class="titulo metal">' + destaque(t.titulo) + "</h1>" +
        '<button class="botao" data-ir>' + esc(t.cta) + "</button>" +
        '<p class="nota">' + icone("relogio") + esc(t.nota) + "</p>" +
        "</div>";
      el.querySelector("[data-ir]").onclick = () => { vibrar(8); proxima(); };
      // a pilha gira: a de trás vem pra frente
      const notifs = [...el.querySelectorAll(".notif")];
      let topo = 0;
      const timer = setInterval(() => {
        if (!document.body.contains(notifs[0])) return clearInterval(timer);
        topo = (topo + 1) % notifs.length;
        notifs.forEach((n, i) => { const k = (i - topo + notifs.length) % notifs.length; n.style.setProperty("--i", k); n.classList.toggle("atras", k > 0); });
      }, 2200);
    },

    pergunta(t, el) {
      el.innerHTML =
        '<h2 class="pergunta">' + esc(t.titulo) + "</h2>" +
        (t.subtitulo ? '<p class="sub">' + esc(t.subtitulo) + "</p>" : "") +
        '<div class="opcoes' + (t.grade ? " em-grade" : "") + '">' +
        t.opcoes.map((o) =>
          '<button class="opcao' + (respostas[t.id] === o.id ? " marcada" : "") + '" data-id="' + o.id + '"><span class="bolha">' + icone(o.icone) + "</span><span>" + esc(o.rotulo) + "</span></button>"
        ).join("") +
        "</div>" +
        '<div class="retorno" hidden></div>';
      const temRetorno = t.retorno || t.retornoUnico;
      el.querySelectorAll(".opcao").forEach((b) => {
        b.onclick = () => {
          vibrar(8);
          respostas[t.id] = b.dataset.id;
          el.querySelectorAll(".opcao").forEach((x) => x.classList.toggle("marcada", x === b));
          if (!temRetorno) return setTimeout(proxima, 320);
          const r = el.querySelector(".retorno");
          r.hidden = false;
          r.innerHTML = '<p>' + icone("alerta") + "<span>" + esc(t.retornoUnico || t.retorno[b.dataset.id]) + '</span></p><button class="botao">Continuar</button>';
          r.querySelector(".botao").onclick = proxima;
          r.scrollIntoView({ behavior: "smooth", block: "nearest" });
        };
      });
    },

    campo(t, el) {
      el.innerHTML =
        '<div class="centro">' +
        '<span class="selo-ico">' + icone("digital") + "</span>" +
        '<h2 class="pergunta">' + esc(t.titulo) + "</h2>" +
        '<p class="sub">' + esc(t.subtitulo) + "</p>" +
        '<label class="campo"><span>' + esc(t.prefixo) + '</span><input id="arroba" autocomplete="off" autocapitalize="none" spellcheck="false" inputmode="text" placeholder="' + esc(t.placeholder) + '" value="' + esc(respostas.arroba || "") + '"></label>' +
        '<button class="botao" disabled>' + esc(t.cta) + "</button>" +
        '<p class="nota">' + icone("cadeado") + "Não pedimos senha nem acesso à sua conta.</p>" +
        "</div>";
      const inp = el.querySelector("input");
      const btn = el.querySelector(".botao");
      const limpar = () => inp.value.trim().replace(/^@+/, "").replace(/\s+/g, "").slice(0, 30);
      const checar = () => { btn.disabled = limpar().length < 2; };
      inp.oninput = checar; checar();
      const enviar = () => { if (btn.disabled) return; respostas.arroba = limpar(); evento("QuizArroba"); proxima(); };
      btn.onclick = enviar;
      inp.onkeydown = (e) => { if (e.key === "Enter") enviar(); };
      setTimeout(() => inp.focus(), 350);
    },

    carregando(t, el) {
      const R = 62, C = 2 * Math.PI * R;
      el.innerHTML =
        '<div class="centro carregando">' +
        '<div class="anel"><svg viewBox="0 0 140 140"><circle cx="70" cy="70" r="' + R + '" class="trilho"/><circle cx="70" cy="70" r="' + R + '" class="cheio" stroke-dasharray="' + C + '" stroke-dashoffset="' + C + '"/></svg><strong>0%</strong></div>' +
        '<h2 class="pergunta">' + esc(t.titulo) + "</h2>" +
        '<p class="sub">' + esc(t.subtitulo) + "</p>" +
        '<p class="msg">' + esc(t.mensagens[0]) + "</p>" +
        "</div>" +
        '<div class="modal" hidden></div>';
      const cheio = el.querySelector(".cheio"), pct = el.querySelector("strong"), msg = el.querySelector(".msg"), modal = el.querySelector(".modal");
      const pend = (t.perguntas || []).slice();
      let p = 0, pausado = false;
      const passo = () => {
        if (!document.body.contains(cheio)) return;
        if (!pausado) {
          p = Math.min(100, p + 0.9);
          cheio.setAttribute("stroke-dashoffset", C - (C * p) / 100);
          pct.textContent = Math.floor(p) + "%";
          msg.textContent = t.mensagens[Math.min(t.mensagens.length - 1, Math.floor((p / 100) * t.mensagens.length))];
          if (pend.length && p >= pend[0].em) {
            const q = pend.shift();
            pausado = true;
            modal.hidden = false;
            modal.innerHTML = '<div class="caixa"><p class="pergunta-mini">' + esc(q.titulo) + '</p><div class="mini-opcoes">' +
              q.opcoes.map((o) => '<button data-id="' + o.id + '">' + esc(o.rotulo) + "</button>").join("") + "</div></div>";
            modal.querySelectorAll("button").forEach((b) => (b.onclick = () => { vibrar(8); respostas[q.id] = b.dataset.id; modal.hidden = true; pausado = false; }));
          }
          if (p >= 100) { vibrar([12, 40, 24]); return setTimeout(proxima, 500); }
        }
        setTimeout(passo, 60);
      };
      passo();
    },

    diagnostico(t, el) {
      const d = diagnostico();
      const arco = (v) => { const a = Math.PI * (1 - v / 100); return (70 + 58 * Math.cos(a)).toFixed(1) + " " + (74 - 58 * Math.sin(a)).toFixed(1); };
      el.innerHTML =
        '<p class="etiqueta">' + icone("check") + "Diagnóstico pronto</p>" +
        '<h2 class="pergunta">@' + esc(arroba()) + "</h2>" +
        '<p class="sub">Nicho detectado: <b>' + esc(d.nicho) + "</b></p>" +
        '<div class="medidores">' +
        '<div class="medidor"><svg viewBox="0 0 140 84"><path d="M12 74a58 58 0 0 1 116 0" class="trilho"/><path d="M12 74A58 58 0 0 1 ' + arco(d.potencial) + '" class="cheio verde-traco"/></svg><strong>' + d.potencial + "</strong><span>Potencial viral</span></div>" +
        '<div class="medidor"><svg viewBox="0 0 140 84"><path d="M12 74a58 58 0 0 1 116 0" class="trilho"/><path d="M12 74A58 58 0 0 1 ' + arco(d.aproveitado) + '" class="cheio ambar-traco"/></svg><strong>' + d.aproveitado + "%</strong><span>Aproveitado hoje</span></div>" +
        "</div>" +
        '<p class="resumo">O seu perfil tem potencial, mas está usando só uma parte dele. O que segura suas visualizações não é o nicho: é o formato.</p>' +
        '<div class="cartao"><p class="cartao-titulo">' + icone("check", "verde") + "Pontos fortes</p><ul>" + d.fortes.map((x) => "<li>" + esc(x) + "</li>").join("") + "</ul></div>" +
        '<div class="cartao"><p class="cartao-titulo">' + icone("alerta", "ambar") + "O que está travando</p><ul>" + d.fracos.map((x) => "<li>" + esc(x) + "</li>").join("") + "</ul></div>" +
        '<div class="cartao"><p class="cartao-titulo">' + icone("grade", "verde") + "Formatos pra testar primeiro</p><div class=\"chips\">" + d.formatos.map((x) => "<span>" + esc(x) + "</span>").join("") + "</div></div>" +
        '<button class="botao fixo">Continuar</button>';
      el.querySelector(".botao").onclick = proxima;
    },

    projecao(t, el) {
      const base = { "1k": 600, "10k": 6000, "100k": 45000, "1m": 160000 }[respostas.teto] || 1500;
      const com = [1, 1.8, 3.6, 7.5, 14].map((m) => base * m);
      const sem = [1, 1.05, 0.95, 1.1, 1].map((m) => base * m);
      const max = com[com.length - 1];
      const pt = (v, i) => [20 + i * 70, 150 - (v / max) * 125];
      const linha = (arr) => arr.map((v, i) => (i ? "L" : "M") + pt(v, i).join(" ")).join(" ");
      el.innerHTML =
        '<h2 class="pergunta">O que muda quando você sabe qual formato repetir</h2>' +
        '<p class="sub">Projeção ilustrativa a partir de onde suas visualizações travam hoje.</p>' +
        '<div class="grafico"><svg viewBox="0 0 320 170">' +
        '<path d="' + linha(com) + ' L300 160 L20 160 Z" class="area"/>' +
        '<path d="' + linha(sem) + '" class="linha-sem"/>' +
        '<path d="' + linha(com) + '" class="linha-com"/>' +
        '<circle cx="' + pt(com[4], 4)[0] + '" cy="' + pt(com[4], 4)[1] + '" r="5" class="ponto"/>' +
        "</svg>" +
        '<div class="eixo"><span>Hoje</span><span>Mês 1</span><span>Mês 2</span><span>Mês 3</span></div>' +
        '<div class="legenda"><span><i class="l-com"></i>Testando formatos: até ' + fmt(com[4]) + " visualizações</span><span><i class=\"l-sem\"></i>Postando no escuro: ~" + fmt(base) + "</span></div>" +
        "</div>" +
        '<button class="botao fixo">Continuar</button>';
      el.querySelector(".botao").onclick = proxima;
    },

    dor(t, el) {
      el.innerHTML =
        '<div class="centro">' +
        '<span class="selo-ico ambar">' + icone("alerta") + "</span>" +
        '<h2 class="titulo metal">' + esc(t.titulo) + "</h2>" +
        '<p class="sub grande">' + esc(t.subtitulo) + "</p>" +
        '<blockquote>' + esc(t.citacao) + "</blockquote>" +
        '<button class="botao">Continuar</button></div>';
      el.querySelector(".botao").onclick = proxima;
    },

    frase(t, el) {
      el.innerHTML =
        '<div class="centro frase' + (t.grande ? " grande" : "") + '">' +
        '<p class="' + (t.grande ? "titulo metal" : "texto-frase") + '">' + destaque(t.texto) + "</p>" +
        '<button class="botao">' + esc(t.cta || "Continuar") + "</button></div>";
      el.querySelector(".botao").onclick = proxima;
    },

    escala(t, el) {
      const nomes = ["Discordo totalmente", "Discordo", "Neutro", "Concordo", "Concordo totalmente"];
      el.innerHTML =
        '<p class="etiqueta">Você concorda com a frase?</p>' +
        '<h2 class="pergunta aspas">“' + esc(t.titulo) + "”</h2>" +
        '<div class="escala">' + nomes.map((n, i) => '<button style="--t:' + (40 + i * 5) + 'px" aria-label="' + n + '" data-v="' + (i + 1) + '" class="' + (String(respostas[t.id]) === String(i + 1) ? "marcada" : "") + '"><span></span></button>').join("") + "</div>" +
        '<div class="escala-legenda"><span>Discordo</span><span>Concordo</span></div>';
      el.querySelectorAll(".escala button").forEach((b) => (b.onclick = () => {
        vibrar(8); respostas[t.id] = Number(b.dataset.v);
        el.querySelectorAll(".escala button").forEach((x) => x.classList.toggle("marcada", x === b));
        setTimeout(proxima, 350);
      }));
    },

    aqui(t, el) {
      const pos = { "1k": 10, "10k": 30, "100k": 55, "1m": 75 }[respostas.teto] || 12;
      el.innerHTML =
        '<h2 class="titulo metal">' + esc(t.titulo) + "</h2>" +
        '<div class="jornada"><div class="trilha"><div class="feito" style="width:' + pos + '%"></div><span class="pino" style="left:' + pos + '%"><b style="transform:translateX(-' + pos + '%)">@' + esc(arroba()) + "</b></span></div>" +
        '<ol>' + t.etapas.map((e) => "<li>" + esc(e) + "</li>").join("") + "</ol></div>" +
        "<blockquote>" + esc(t.citacao) + "</blockquote>" +
        '<button class="botao fixo">Continuar</button>';
      el.querySelector(".botao").onclick = proxima;
    },

    controle(t, el) {
      const val = respostas[t.id] || t.inicial;
      el.innerHTML =
        '<h2 class="pergunta">' + esc(t.titulo) + "</h2>" +
        '<div class="controle"><p class="valor">+' + fmt(val) + '</p><p class="nivel"></p>' +
        '<input type="range" min="' + t.min + '" max="' + t.max + '" step="' + t.passo + '" value="' + val + '">' +
        '<div class="atalhos">' + t.atalhos.map((a) => '<button data-v="' + a + '">+' + fmt(a / 1000) + " mil</button>").join("") + "</div></div>" +
        '<button class="botao fixo">' + esc(t.cta) + "</button>";
      const r = el.querySelector("input"), v = el.querySelector(".valor"), n = el.querySelector(".nivel");
      const atual = () => {
        const x = Number(r.value);
        v.textContent = "+" + fmt(x);
        n.textContent = t.niveis.find((l) => x <= l.ate).rotulo;
        r.style.setProperty("--p", ((x - t.min) / (t.max - t.min)) * 100 + "%");
        el.querySelectorAll(".atalhos button").forEach((b) => b.classList.toggle("marcada", Number(b.dataset.v) === x));
      };
      r.oninput = atual;
      el.querySelectorAll(".atalhos button").forEach((b) => (b.onclick = () => { r.value = b.dataset.v; atual(); vibrar(8); }));
      atual();
      el.querySelector(".botao").onclick = () => { respostas[t.id] = Number(r.value); proxima(); };
    },

    futuro(t, el) {
      const meta = respostas.meta || 10000;
      const itens = [
        ["olho", "Seu Reel passou de " + fmt(meta * 8) + " visualizações"],
        ["seguidor", fmt(meta / 30) + " pessoas começaram a seguir você hoje"],
        ["mensagem", "12 novas mensagens: \"vi seu vídeo, como faço pra...\""],
        ["enviar", "Seu vídeo foi enviado 1.204 vezes"],
      ];
      el.innerHTML =
        '<h2 class="pergunta">' + esc(t.titulo) + "</h2>" +
        '<div class="celular"><p class="hora">09:41</p>' +
        itens.map((x, i) => '<div class="notif solta" style="animation-delay:' + (0.25 + i * 0.45) + 's"><span class="bolha mini">' + icone(x[0]) + '</span><div><p class="notif-topo"><span>@' + esc(arroba()) + "</span><span>agora</span></p><p class=\"notif-texto\">" + esc(x[1]) + "</p></div></div>").join("") +
        "</div>" +
        '<button class="botao fixo">Quero chegar lá</button>';
      el.querySelector(".botao").onclick = proxima;
    },

    apresentacao(t, el) {
      el.innerHTML =
        '<p class="sub">' + esc(t.chamada) + "</p>" +
        '<div class="apresenta"><img src="' + esc(t.foto) + '" alt="' + esc(t.nome) + '" loading="lazy"><div class="apresenta-nome"><h2 class="titulo metal">' + esc(t.nome) + '</h2><p class="etiqueta">' + icone("check") + "Criador do Viral LAB</p></div></div>" +
        '<p class="texto">' + esc(t.texto) + "</p>" +
        '<div class="numeros">' + t.numeros.map((n) => "<div><strong>" + esc(n.valor) + "</strong><span>" + esc(n.rotulo) + "</span></div>").join("") + "</div>" +
        '<button class="botao fixo">Continuar</button>';
      el.querySelector(".botao").onclick = proxima;
    },

    alunos(t, el) {
      el.innerHTML =
        '<h2 class="pergunta">' + esc(t.titulo) + "</h2>" +
        t.casos.map((c) => '<div class="caso"><p>' + esc(c.nome) + '</p><div class="par"><figure><img src="' + esc(c.antes) + '" alt="Antes" loading="lazy"><figcaption>Antes</figcaption></figure><figure><img src="' + esc(c.depois) + '" alt="Depois" loading="lazy"><figcaption class="verde">Depois</figcaption></figure></div></div>').join("") +
        '<button class="botao fixo">Continuar</button>';
      el.querySelector(".botao").onclick = proxima;
    },

    pacto(t, el) {
      const R = 62, C = 2 * Math.PI * R, DUR = 1600;
      el.innerHTML =
        '<div class="centro">' +
        '<p class="etiqueta">' + esc(t.titulo) + "</p>" +
        '<p class="texto">' + esc(t.texto) + "</p>" +
        '<blockquote class="compromisso">' + esc(t.compromisso) + '<span>@' + esc(arroba()) + "</span></blockquote>" +
        '<button class="segurar" aria-label="' + esc(t.instrucao) + '"><svg viewBox="0 0 140 140"><circle cx="70" cy="70" r="' + R + '" class="trilho"/><circle cx="70" cy="70" r="' + R + '" class="cheio" stroke-dasharray="' + C + '" stroke-dashoffset="' + C + '"/></svg>' + icone("digital") + "</button>" +
        '<p class="nota">' + esc(t.instrucao) + "</p></div>";
      const b = el.querySelector(".segurar"), cheio = el.querySelector(".cheio");
      let ini = null, raf = null, feito = false;
      const pintar = (p) => cheio.setAttribute("stroke-dashoffset", C - C * p);
      const quadro = (agora) => {
        const p = Math.min(1, (agora - ini) / DUR);
        pintar(p);
        if (p >= 1) { feito = true; b.classList.add("feito"); vibrar([12, 40, 24]); evento("QuizCompromisso"); return setTimeout(proxima, 700); }
        raf = requestAnimationFrame(quadro);
      };
      const comecar = (e) => { e.preventDefault(); if (feito) return; ini = performance.now(); raf = requestAnimationFrame(quadro); b.classList.add("ativo"); };
      const parar = () => { if (feito) return; cancelAnimationFrame(raf); pintar(0); b.classList.remove("ativo"); };
      b.addEventListener("pointerdown", comecar);
      ["pointerup", "pointerleave", "pointercancel"].forEach((ev) => b.addEventListener(ev, parar));
      b.addEventListener("contextmenu", (e) => e.preventDefault());
      b.addEventListener("keydown", (e) => { if ((e.key === " " || e.key === "Enter") && !ini) comecar(e); });
      b.addEventListener("keyup", (e) => { if (e.key === " " || e.key === "Enter") { parar(); ini = null; } });
    },

    final(t, el) {
      const d = diagnostico();
      const params = new URLSearchParams(location.search);
      params.set("q_nicho", respostas.nicho || "outro");
      const url = Q.destino + "?" + params.toString();
      el.innerHTML =
        '<div class="centro">' +
        '<span class="selo-ico verde-cheio">' + icone("check") + "</span>" +
        '<h2 class="titulo metal">' + esc(t.titulo) + "</h2>" +
        '<div class="resumo-final">' +
        "<div><span>Perfil</span><b>@" + esc(arroba()) + "</b></div>" +
        "<div><span>Nicho</span><b>" + esc(d.nicho) + "</b></div>" +
        "<div><span>Primeiro formato</span><b>" + esc(d.formatos[0]) + "</b></div>" +
        "<div><span>Meta em 3 meses</span><b>+" + fmt(respostas.meta || 10000) + " seguidores</b></div>" +
        "</div>" +
        '<p class="texto">' + esc(t.texto) + "</p>" +
        '<a class="botao verde-botao" href="' + esc(url) + '">' + icone("play") + esc(t.cta) + "</a>" +
        '<p class="nota">' + esc(t.nota) + "</p></div>";
      el.querySelector("a").onclick = () => { salvar(); evento("QuizConcluido", { nicho: respostas.nicho }); };
    },
  };

  iniciarPixel();
  desenhar();
})();
