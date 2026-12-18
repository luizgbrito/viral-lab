/*
 * Check-in do aluno: formulário de uma pergunta por tela (estilo Typeform).
 * Perguntas e endereço do servidor em checkin-perguntas.js.
 * Abre com qualquer botão [data-checkin]. As respostas ficam guardadas no aparelho
 * (dá pra fechar e continuar depois) e vão pro servidor a cada passo, se houver endpoint.
 * Texto do aluno entra sempre por textContent.
 */
(function () {
  var C = window.CHECKIN;
  if (!C || !C.perguntas) return;
  var P = C.perguntas;
  var CHAVE = C.chave || "viral-lab-checkin";
  var ROTA = C.rota || "/api/checkin";
  var T = Object.assign({
    chip: "Check-in do aluno",
    titulo: "Oi! Quero te conhecer melhor e te ajudar ", destaque: "ainda mais.",
    desc: "São perguntas rápidas sobre você e o seu perfil. Com elas eu entendo quem está entrando no Viral LAB e ajusto o conteúdo pra sua realidade.",
    meta: "Leva uns 5 minutos. Dá pra fechar e continuar depois.",
    fimTitulo: "Check-in feito", fimDestaque: "Boas-vindas ao Viral LAB.",
    fimDesc: "Recebi as suas respostas. Agora é com você: acesse a área de membros e comece pela primeira aula.",
  }, C.textos || {});
  var LETRAS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  var toque = window.matchMedia("(hover: none)").matches;

  function ler() { try { return JSON.parse(localStorage.getItem(CHAVE)) || {}; } catch (e) { return {}; } }
  var st = ler();
  if (!st.sid) st.sid = Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
  if (!st.r) st.r = {};
  if (typeof st.i !== "number") st.i = -1; // -1 = tela de abertura
  function salvar() { try { localStorage.setItem(CHAVE, JSON.stringify(st)); } catch (e) {} }

  // Dados que a Hubla manda no endereço, se vierem
  var q = new URLSearchParams(location.search);
  if (!st.r.email && q.get("email")) st.r.email = q.get("email").slice(0, 160);
  if (!st.r.nome && (q.get("name") || q.get("nome"))) st.r.nome = (q.get("name") || q.get("nome")).split(" ")[0].slice(0, 80);

  // Envio: um por vez, sempre o estado mais recente. O envio final repete até o servidor confirmar
  // (e é refeito quando a página abre de novo, se não tiver confirmado).
  var emVoo = false, deNovo = false, tentativas = 0;
  function corpo(comPerguntas) {
    var c = { sid: st.sid, done: !!st.feito, origem: location.pathname, respostas: st.r };
    if (comPerguntas) c.perguntas = P.map(function (p) { return { id: p.id, titulo: p.titulo, tipo: p.tipo }; });
    return JSON.stringify(c);
  }
  function enviar() {
    if (!C.endpoint) return;
    if (emVoo) { deNovo = true; return; }
    emVoo = true; deNovo = false;
    var final = !!st.feito;
    fetch(C.endpoint.replace(/\/$/, "") + ROTA, {
      method: "POST", headers: { "Content-Type": "text/plain;charset=UTF-8" }, body: corpo(!st.perguntasOk || final),
    }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      tentativas = 0; st.perguntasOk = true; if (final) st.finalOk = true; salvar();
    }).catch(function () {
      if (++tentativas <= 5) setTimeout(function () { deNovo = true; fim(); }, 1500 * tentativas);
    }).then(fim);
    function fim() { emVoo = false; if (deNovo) enviar(); }
  }
  // Se fechar a aba com algo por mandar, vai num envio que sobrevive ao fechamento
  window.addEventListener("pagehide", function () {
    if (!C.endpoint || (!deNovo && !emVoo) ) return;
    try { fetch(C.endpoint.replace(/\/$/, "") + ROTA, { method: "POST", headers: { "Content-Type": "text/plain;charset=UTF-8" }, body: corpo(false), keepalive: true }); } catch (e) {}
  });
  if (st.feito && !st.finalOk) setTimeout(enviar, 800);

  // ── Elementos ──────────────────────────────────────────
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function svg(d, w) { var s = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (w || 2.4) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>"; var t = document.createElement("span"); t.innerHTML = s; return t.firstChild; }
  var ICO = {
    check: '<path d="M20 6 9 17l-5-5"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    cima: '<path d="m18 15-6-6-6 6"/>',
    baixo: '<path d="m6 9 6 6 6-6"/>',
    seta: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    subir: '<path d="M12 16V4m0 0-5 5m5-5 5 5M4 20h16"/>',
    enter: '<path d="M9 10 4 15l5 5"/><path d="M20 4v7a4 4 0 0 1-4 4H4"/>',
    presente: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',
  };

  var ov = el("div", "ck"); ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.setAttribute("aria-label", T.chip); ov.hidden = true;
  var barra = el("div", "ck-barra"); var barraIn = el("span"); barra.appendChild(barraIn);
  var topo = el("div", "ck-topo");
  var logo = el("img", "ck-logo"); logo.src = "../imagens/viral-lab-transparente.webp"; logo.alt = "Viral LAB"; logo.width = 64; logo.height = 38;
  var PAGINA = document.body.hasAttribute("data-checkin-pagina");
  var fechar = el("button", "ck-fechar"); fechar.type = "button"; fechar.setAttribute("aria-label", "Fechar e continuar depois"); fechar.appendChild(svg(ICO.x, 2.2));
  topo.appendChild(logo); if (!PAGINA) topo.appendChild(fechar);
  var palco = el("div", "ck-palco");
  var nav = el("div", "ck-nav");
  var bCima = el("button"); bCima.type = "button"; bCima.setAttribute("aria-label", "Pergunta anterior"); bCima.appendChild(svg(ICO.cima));
  var bBaixo = el("button"); bBaixo.type = "button"; bBaixo.setAttribute("aria-label", "Próxima pergunta"); bBaixo.appendChild(svg(ICO.baixo));
  nav.appendChild(bCima); nav.appendChild(bBaixo);
  ov.appendChild(barra); ov.appendChild(topo); ov.appendChild(palco); ov.appendChild(nav);
  document.body.appendChild(ov);

  var atual = null; // { validar(), valor() }
  var dir = 1;

  function progresso() {
    var feitas = P.filter(function (p) { var v = st.r[p.id]; return Array.isArray(v) ? v.length > 0 : v != null && String(v).trim() !== ""; }).length;
    barraIn.style.width = (st.i >= P.length ? 100 : Math.round(feitas / P.length * 100)) + "%";
  }

  function botaoOk(rotulo, comEnter) {
    var w = el("div", "ck-acao");
    var b = el("button", "ck-ok"); b.type = "button";
    b.appendChild(document.createTextNode(rotulo));
    if (rotulo === "OK") b.appendChild(svg(ICO.check, 3));
    w.appendChild(b);
    if (comEnter && !toque) {
      var h = el("span", "ck-dica"); h.appendChild(document.createTextNode("ou pressione ")); var k = el("b", null, "Enter"); h.appendChild(k); h.appendChild(svg(ICO.enter, 2));
      w.appendChild(h);
    }
    return { w: w, b: b };
  }

  function erro(caixa, msg) {
    var e = caixa.querySelector(".ck-erro");
    if (!e) { e = el("p", "ck-erro"); caixa.appendChild(e); }
    e.textContent = msg; e.classList.remove("mostra"); void e.offsetWidth; e.classList.add("mostra");
  }

  function render() {
    progresso();
    bCima.disabled = st.i <= -1 || st.i >= P.length;
    bBaixo.disabled = st.i < 0 || st.i >= P.length;
    nav.hidden = st.i < 0 || st.i >= P.length;
    var caixa = el("div", "ck-tela " + (dir > 0 ? "vem-baixo" : "vem-cima"));
    atual = null;

    if (st.i < 0) {
      caixa.classList.add("ck-abertura");
      caixa.appendChild(el("span", "ck-chip", T.chip));
      var h = el("h2", "ck-titulo"); h.appendChild(document.createTextNode(T.titulo));
      h.appendChild(el("span", "ck-verde", T.destaque)); caixa.appendChild(h);
      caixa.appendChild(el("p", "ck-desc", T.desc));
      var ok = botaoOk("Começar", true); caixa.appendChild(ok.w);
      caixa.appendChild(el("p", "ck-meta", T.meta));
      ok.b.onclick = function () { ir(0); };
      atual = { avancar: function () { ir(0); } };
    } else if (st.i >= P.length) {
      caixa.classList.add("ck-abertura");
      var chk = el("span", "ck-feito"); chk.appendChild(svg(ICO.check, 3)); caixa.appendChild(chk);
      var nome = String(st.r.nome || "").trim().split(" ")[0];
      var t = el("h2", "ck-titulo"); t.appendChild(document.createTextNode(T.fimTitulo + (nome ? ", " + nome : "") + "! "));
      t.appendChild(el("span", "ck-verde", T.fimDestaque)); caixa.appendChild(t);
      caixa.appendChild(el("p", "ck-desc", T.fimDesc));
      var acoes = el("div", "ck-acao");
      if (C.presente) {
        var pr = el("a", "ck-ok"); pr.href = C.presente; pr.target = "_blank"; pr.rel = "noopener";
        pr.appendChild(svg(ICO.presente, 2)); pr.appendChild(document.createTextNode("Resgatar meu presente"));
        acoes.appendChild(pr);
      }
      var volta;
      if (PAGINA && C.areaMembros) { volta = el("a", C.presente ? "ck-sec" : "ck-ok"); volta.href = C.areaMembros; volta.textContent = "Acessar a área de membros"; }
      else if (!PAGINA) { volta = el("button", C.presente ? "ck-sec" : "ck-ok"); volta.type = "button"; volta.textContent = "Voltar pra página"; volta.onclick = fecharTudo; }
      if (volta) acoes.appendChild(volta);
      caixa.appendChild(acoes);
    } else {
      var p = P[st.i];
      var num = el("span", "ck-num"); num.appendChild(document.createTextNode(st.i + 1)); num.appendChild(svg(ICO.seta, 2.4));
      var tt = el("h2", "ck-titulo"); tt.id = "ck-t-" + p.id; tt.appendChild(num); tt.appendChild(document.createTextNode(p.titulo + (p.obrig ? " *" : "")));
      caixa.appendChild(tt);
      if (p.desc) caixa.appendChild(el("p", "ck-desc", p.desc));

      if (p.tipo === "arquivos") {
        var lim = p.max || 6;
        if (p.guia) {
          var gl = el("ol", "ck-guia");
          p.guia.forEach(function (g, k) { var li = el("li"); li.appendChild(el("span", "ck-guia-n", String(k + 1))); var tx = el("span"); tx.appendChild(el("strong", null, g[0])); if (g[1]) tx.appendChild(el("small", null, g[1])); li.appendChild(tx); gl.appendChild(li); });
          caixa.appendChild(gl);
        }
        var atuais = Array.isArray(st.r[p.id]) ? st.r[p.id].slice() : [];
        var lista2 = el("div", "ck-arqs");
        var enviarBtn = el("label", "ck-sec ck-subir");
        var finp = el("input"); finp.type = "file"; finp.accept = "image/*"; finp.multiple = true; finp.hidden = true;
        enviarBtn.appendChild(svg(ICO.subir, 2)); enviarBtn.appendChild(document.createTextNode("Escolher imagens")); enviarBtn.appendChild(finp);
        var aviso = el("p", "ck-meta");
        function guardaArqs() { st.r[p.id] = atuais.map(function (z) { return { id: z.id, nome: z.nome }; }); salvar(); progresso(); }
        function desenhaArqs() {
          lista2.textContent = "";
          atuais.forEach(function (a, k) {
            var it = el("div", "ck-arq");
            if (a.thumb) { var im = el("img"); im.src = a.thumb; im.alt = ""; it.appendChild(im); }
            else it.appendChild(svg(ICO.check, 2.4));
            it.appendChild(el("span", "ck-arq-nome", a.nome || "Imagem " + (k + 1)));
            var x = el("button", "ck-arq-x"); x.type = "button"; x.setAttribute("aria-label", "Remover imagem"); x.appendChild(svg(ICO.x, 2.4));
            x.onclick = function () { atuais.splice(k, 1); guardaArqs(); desenhaArqs(); enviar(); };
            it.appendChild(x); lista2.appendChild(it);
          });
          enviarBtn.hidden = atuais.length >= lim;
        }
        function reduzir(f) {
          return new Promise(function (ok, falha) {
            var im = new Image(); var u = URL.createObjectURL(f);
            im.onload = function () {
              function tela(max, q) { var k = Math.min(1, max / Math.max(im.width, im.height)); var c = document.createElement("canvas"); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); return c.toDataURL("image/jpeg", q); }
              var r = { grande: tela(1400, .82), mini: tela(120, .6) }; URL.revokeObjectURL(u); ok(r);
            };
            im.onerror = function () { URL.revokeObjectURL(u); falha(new Error("formato")); }; im.src = u;
          });
        }
        function subir(f) {
          return reduzir(f).then(function (d) {
            return fetch(C.endpoint.replace(/\/$/, "") + (C.rotaArquivo || "/api/arquivo"), {
              method: "POST", headers: { "Content-Type": "text/plain;charset=UTF-8" },
              body: JSON.stringify({ sid: st.sid, campo: p.id, nome: f.name.slice(0, 80), dados: d.grande }),
            }).then(function (r) { if (!r.ok) throw new Error("envio " + r.status); return r.json(); }).then(function (j) {
              atuais.push({ id: j.id, nome: f.name.slice(0, 80), thumb: d.mini }); guardaArqs(); desenhaArqs();
            });
          });
        }
        finp.onchange = function () {
          var fs = Array.prototype.slice.call(finp.files, 0, lim - atuais.length); finp.value = "";
          if (!fs.length) return;
          if (!C.endpoint) { aviso.textContent = "O envio de imagens não está disponível agora."; return; }
          aviso.textContent = "Enviando " + fs.length + (fs.length > 1 ? " imagens..." : " imagem...");
          fs.reduce(function (pr, f) { return pr.then(function () { return subir(f); }); }, Promise.resolve())
            .then(function () { aviso.textContent = ""; enviar(); }, function (e) {
              aviso.textContent = e && e.message === "formato" ? "Não consegui abrir essa imagem. Envie um print de tela (JPG ou PNG)." : "Não deu pra enviar agora. Confira a internet e tente de novo.";
              enviar();
            });
        };
        caixa.appendChild(lista2); caixa.appendChild(enviarBtn); caixa.appendChild(aviso);
        desenhaArqs();
        var ok4 = botaoOk("OK", true); caixa.appendChild(ok4.w);
        ok4.b.onclick = function () { atual.avancar(); };
        atual = { avancar: function () {
          if (p.obrig && !atuais.length) return erro(caixa, "Envie pelo menos uma imagem pra continuar");
          ir(st.i + 1);
        } };
      } else if (p.tipo === "escolha") {
        var lista = el("div", "ck-opcoes"); lista.setAttribute("role", "radiogroup"); lista.setAttribute("aria-labelledby", tt.id);
        var botoes = [];
        p.opcoes.forEach(function (o, k) {
          var b = el("button", "ck-opcao"); b.type = "button"; b.setAttribute("role", "radio");
          var marcada = st.r[p.id] === o; b.setAttribute("aria-checked", marcada ? "true" : "false");
          if (marcada) b.classList.add("sel");
          b.appendChild(el("span", "ck-letra", LETRAS[k])); b.appendChild(el("span", "ck-otxt", o)); b.appendChild(svg(ICO.check, 3));
          b.onclick = function () { escolher(k); };
          lista.appendChild(b); botoes.push(b);
        });
        caixa.appendChild(lista);
        var ok2 = botaoOk("OK", true); caixa.appendChild(ok2.w);
        if (st.r[p.id] == null) ok2.w.classList.add("some");
        var travado = false;
        function escolher(k) {
          if (travado) return; travado = true;
          botoes.forEach(function (b, j) { b.classList.toggle("sel", j === k); b.setAttribute("aria-checked", j === k ? "true" : "false"); });
          botoes[k].classList.add("pisca");
          st.r[p.id] = p.opcoes[k]; salvar(); progresso(); ok2.w.classList.remove("some");
          setTimeout(function () { travado = false; ir(st.i + 1); }, 420);
        }
        ok2.b.onclick = function () { atual.avancar(); };
        atual = {
          tecla: function (ev) {
            var k = LETRAS.indexOf(ev.key.toUpperCase());
            if (ev.key.length === 1 && k >= 0 && k < p.opcoes.length) { escolher(k); return true; }
          },
          avancar: function () {
            if (p.obrig && st.r[p.id] == null) return erro(caixa, "Escolha uma opção pra continuar");
            ir(st.i + 1);
          },
        };
      } else {
        var longo = p.tipo === "longo";
        var inp = el(longo ? "textarea" : "input", "ck-campo");
        inp.setAttribute("aria-labelledby", tt.id);
        if (!longo) { inp.type = p.tipo === "email" ? "email" : "text"; inp.autocomplete = p.tipo === "email" ? "email" : (p.id === "nome" ? "given-name" : "off"); }
        if (p.tipo === "email") { inp.inputMode = "email"; inp.autocapitalize = "off"; }
        if (p.id === "instagram") { inp.autocapitalize = "off"; inp.spellcheck = false; }
        if (longo) inp.rows = 1;
        inp.maxLength = longo ? 3000 : 160;
        inp.placeholder = p.ph || (longo ? "Escreva sua resposta aqui..." : "Digite aqui...");
        inp.value = st.r[p.id] || "";
        function cresce() { if (!longo) return; inp.style.height = "auto"; inp.style.height = Math.min(inp.scrollHeight, 260) + "px"; }
        inp.oninput = function () { st.r[p.id] = inp.value; salvar(); progresso(); cresce(); var e = caixa.querySelector(".ck-erro"); if (e) e.classList.remove("mostra"); };
        caixa.appendChild(inp);
        if (longo && !toque) caixa.appendChild(el("p", "ck-meta ck-quebra", "Shift + Enter pra pular linha"));
        var ok3 = botaoOk("OK", true); caixa.appendChild(ok3.w);
        ok3.b.onclick = function () { atual.avancar(); };
        atual = {
          campo: inp,
          avancar: function () {
            var v = inp.value.trim();
            if (p.id === "instagram" && v && v[0] !== "@") v = "@" + v.replace(/^https?:\/\/(www\.)?instagram\.com\//i, "").replace(/\/.*$/, "");
            st.r[p.id] = v; salvar();
            if (p.obrig && !v) return erro(caixa, "Preencha pra continuar");
            if (p.tipo === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return erro(caixa, "Confira o e-mail, parece que falta alguma coisa");
            ir(st.i + 1);
          },
        };
        setTimeout(cresce, 0);
      }
    }

    Array.prototype.forEach.call(palco.children, function (velha) {
      if (velha.classList.contains("saindo")) return;
      velha.classList.add("saindo", dir > 0 ? "vai-cima" : "vai-baixo");
      setTimeout(function () { if (velha.parentNode) velha.remove(); }, 190);
    });
    palco.appendChild(caixa);
    palco.scrollTop = 0;
    setTimeout(function () {
      if (atual && atual.campo && !toque) atual.campo.focus({ preventScroll: true });
      else { var f = caixa.querySelector(".ck-ok, .ck-opcao.sel, .ck-opcao"); if (f && !toque) f.focus({ preventScroll: true }); }
    }, 60);
  }

  function ir(n) {
    n = Math.max(-1, Math.min(P.length, n));
    dir = n >= st.i ? 1 : -1;
    var fim = n >= P.length && st.i < P.length;
    st.i = n; if (fim) st.feito = true; salvar();
    if (n >= 0) enviar();
    render();
  }

  var foco = null;
  function abrir() {
    foco = document.activeElement;
    if (st.feito && st.i >= P.length) { /* já respondeu: mostra a tela final */ }
    ov.hidden = false; document.documentElement.classList.add("ck-aberto");
    requestAnimationFrame(function () { ov.classList.add("on"); });
    render();
  }
  function fecharTudo() {
    ov.classList.remove("on"); document.documentElement.classList.remove("ck-aberto");
    setTimeout(function () { ov.hidden = true; palco.textContent = ""; }, 300);
    marcarBotoes();
    if (foco && foco.focus) foco.focus();
  }
  fechar.onclick = fecharTudo;
  bCima.onclick = function () { ir(st.i - 1); };
  bBaixo.onclick = function () { if (atual && atual.avancar) atual.avancar(); };

  document.addEventListener("keydown", function (ev) {
    if (ov.hidden) return;
    if (ev.key === "Escape") { if (!PAGINA) fecharTudo(); return; }
    var noCampo = ev.target && (ev.target.tagName === "TEXTAREA" || ev.target.tagName === "INPUT");
    if (ev.key === "Enter" && !ev.shiftKey && !ev.isComposing) {
      if (ev.target && ev.target.classList && ev.target.classList.contains("ck-opcao")) return; // Enter no botão = clique
      if (ev.target && ev.target.tagName === "A") return;
      if (atual && atual.avancar) { ev.preventDefault(); atual.avancar(); }
      return;
    }
    if (!noCampo && atual && atual.tecla && !ev.metaKey && !ev.ctrlKey && !ev.altKey) { if (atual.tecla(ev)) ev.preventDefault(); }
  });

  // Botões da página
  function marcarBotoes() {
    var feito = st.feito && st.i >= P.length;
    document.querySelectorAll("[data-checkin]").forEach(function (b) {
      var t = b.querySelector("[data-checkin-rotulo]") || b;
      if (!b.dataset.rotuloOriginal) b.dataset.rotuloOriginal = t.textContent;
      t.textContent = feito ? "Check-in feito, ver de novo" : (st.i >= 0 ? "Continuar o check-in" : b.dataset.rotuloOriginal);
      b.classList.toggle("ck-btn-feito", !!feito);
    });
  }
  document.querySelectorAll("[data-checkin]").forEach(function (b) {
    b.addEventListener("click", function (ev) { ev.preventDefault(); abrir(); });
  });
  marcarBotoes();
  if (PAGINA || location.hash === "#checkin") abrir();
})();
