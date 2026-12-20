// Jornada anônima do quiz. Não envia dados do perfil nem respostas do formulário.
(() => {
  const chave = "viral-lab-jornada";
  const porTrintaMinutos = 30 * 60 * 1000;
  const local = ["localhost", "127.0.0.1"].includes(location.hostname);
  const api = (local ? "http://localhost:3390" : "https://viral-lab-checkin.0ldn8c.easypanel.host") + "/api/funil/eventos";
  const enviado = new Set();
  let jornada;
  try { jornada = JSON.parse(sessionStorage.getItem(chave)); } catch {}
  if (jornada && (!jornada.sid || Date.now() - jornada.atividade > porTrintaMinutos)) jornada = null;

  function guardar() {
    jornada.atividade = Date.now();
    try { sessionStorage.setItem(chave, JSON.stringify(jornada)); } catch {}
  }

  function enviar(etapa) {
    if (!jornada || enviado.has(etapa)) return;
    enviado.add(etapa);
    guardar();
    const dados = JSON.stringify({ sid: jornada.sid, etapa });
    fetch(api, {
      method: "POST", body: dados, headers: { "Content-Type": "text/plain;charset=UTF-8" }, keepalive: true,
    }).then(resposta => {
      if (!resposta.ok) enviado.delete(etapa);
    }).catch(() => enviado.delete(etapa));
  }

  if (/\/quiz\/(?:index\.html)?$/.test(location.pathname)) {
    if (!jornada) {
      if (!globalThis.crypto?.randomUUID) return;
      jornada = { sid: crypto.randomUUID() };
      guardar();
    }
    window.jornadaQuiz = etapa => {
      if (etapa === "clique_vsl") jornada.indoParaAula = true;
      enviar(etapa);
    };
  } else if (/\/vsl\/(?:index\.html)?$/.test(location.pathname) && jornada?.indoParaAula) {
    enviar("vsl");
    document.addEventListener("click", evento => {
      if (evento.target instanceof Element && evento.target.closest("a.cta-inscricao, vturb-anchor-button a")) enviar("checkout");
    }, { capture: true });
  }
})();
