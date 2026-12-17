import { etapas } from "./configuracao.js";

const { vturb, delayAtivo, encerramentoDaAula, parcelamento, garantia } = etapas.vendas;
const conteudo = document.querySelector("#conteudo-apos-vsl");
const painel = document.querySelector("[data-video]");

const linhaParcelamento = document.querySelector("[data-parcelamento]");
if (linhaParcelamento && parcelamento?.vezes && parcelamento.valor) {
  linhaParcelamento.querySelector("[data-parcelas]").textContent = `${parcelamento.vezes}x de`;
  linhaParcelamento.querySelector("[data-valor-parcela]").textContent = parcelamento.valor;
  linhaParcelamento.hidden = false;
}
const linhaGarantia = document.querySelector("[data-garantia]");
if (linhaGarantia && garantia) {
  linhaGarantia.textContent = garantia;
  linhaGarantia.hidden = false;
}

if (delayAtivo || document.body.hasAttribute("data-delay-ativo")) {
  const script = document.createElement("script");
  script.src = new URL("./delay-bio.js", import.meta.url);
  document.head.append(script);
} else {
  conteudo.classList.add("desbloqueado");
}

if (encerramentoDaAula) iniciarRelogio(encerramentoDaAula);
if (painel && vturb?.id && vturb.script) montarVTurb();

function iniciarRelogio(encerramento) {
  const destino = Date.parse(encerramento);
  if (!Number.isFinite(destino)) return;
  const relogio = document.querySelector("[data-relogio]");
  if (!relogio) return;

  function atualizar() {
    const restante = Math.ceil((destino - Date.now()) / 1000);
    if (restante <= 0) {
      document.querySelector(".aviso-aula p:first-child").textContent = "VIRAL LAB";
      relogio.parentElement.textContent = "ACESSO GRATUITO ENCERRADO";
      return;
    }
    const horario = [Math.floor(restante / 3600), Math.floor(restante / 60) % 60, restante % 60];
    relogio.textContent = horario.map(valor => String(valor).padStart(2, "0")).join(":");
    setTimeout(atualizar, 1000);
  }

  atualizar();
}

function montarVTurb() {
  const player = document.createElement("vturb-smartplayer");
  player.id = vturb.id;
  const capa = painel.querySelector(".capa");
  const script = document.createElement("script");

  player.addEventListener("player:ready", () => {
    capa.hidden = true;
  }, { once: true });

  script.src = vturb.script;
  script.async = true;
  script.addEventListener("error", () => {
    player.remove();
    capa.hidden = false;
    capa.querySelector("small").textContent = "Vídeo indisponível";
  }, { once: true });
  painel.append(player);
  document.head.append(script);
}

if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  iniciarEntradas();
}

function iniciarEntradas() {
  const observador = new IntersectionObserver((entradas) => {
    const visiveis = entradas.filter(({ isIntersecting }) => isIntersecting);
    visiveis.forEach(({ target }, indice) => {
      target.style.setProperty("--atraso-entrada", `${Math.min(indice * 55, 165)}ms`);
      target.classList.add("em-entrada");
      observador.unobserve(target);
    });
  }, { rootMargin: "0px 0px -6% 0px", threshold: .12 });

  const alvos = document.querySelectorAll(
    "[data-entrada] :is(h1, h2, .celula, .registro-lab, .retrato-jube, .etapas-lab > li, .lista-oferta > li, .ingresso-lab, .oferta-acoes, .numeros-jube > div, .rubrica-lab, .selo-garantia, .faq-lab > details, .mapa-oficina)"
  );
  for (const alvo of alvos) {
    // Cada dobra entra por partes, mantendo a leitura disponível sem JavaScript.
    if (alvo.matches(".case-lab, .oferta-lab")) continue;
    if (alvo.matches("h1, h2")) prepararPalavras(alvo);
    observador.observe(alvo);
  }
}

function prepararPalavras(titulo) {
  const caminhante = document.createTreeWalker(titulo, NodeFilter.SHOW_TEXT);
  const textos = [];
  while (caminhante.nextNode()) textos.push(caminhante.currentNode);

  const cromados = new Set();
  let ordem = 0;
  for (const texto of textos) {
    const cromado = texto.parentElement.closest(".metal");
    if (cromado) cromados.add(cromado);
    const palavras = document.createDocumentFragment();
    for (const trecho of texto.textContent.split(/(\s+)/u).filter(Boolean)) {
      if (/^\s+$/u.test(trecho)) {
        palavras.append(trecho);
        continue;
      }
      const palavra = document.createElement("span");
      palavra.className = cromado ? "palavra-titulo metal" : "palavra-titulo";
      palavra.style.setProperty("--ordem-palavra", ordem++);
      palavra.textContent = trecho;
      palavras.append(palavra);
    }
    texto.replaceWith(palavras);
  }
  for (const cromado of cromados) cromado.classList.remove("metal");
  titulo.classList.add("titulo-ritmo");
}

// CTA fixo no celular: aparece depois da abertura e some quando a oferta está na tela.
const ctaFixo = document.querySelector("[data-cta-fixo]");
const limiteCtaFixo = document.querySelector("[data-cta-fixo-limite]") || painel;
if (ctaFixo && limiteCtaFixo && "IntersectionObserver" in window) {
  const precoFixo = ctaFixo.querySelector("[data-cta-fixo-preco]");
  if (precoFixo && parcelamento?.vezes && parcelamento.valor) precoFixo.textContent = `${parcelamento.vezes}x de ${parcelamento.valor}`;
  const oferta = document.querySelector("#oferta");
  const fechamento = document.querySelector("#proximo-reel");
  let passouVideo = false;
  const visiveis = new Set();
  const atualizarFixo = () => {
    const mostrar = passouVideo && conteudo.classList.contains("desbloqueado") && visiveis.size === 0;
    ctaFixo.classList.toggle("visivel", mostrar);
    ctaFixo.setAttribute("aria-hidden", String(!mostrar));
    ctaFixo.querySelector("a").tabIndex = mostrar ? 0 : -1;
  };
  new IntersectionObserver(([e]) => {
    passouVideo = !e.isIntersecting && e.boundingClientRect.top < 0;
    atualizarFixo();
  }).observe(limiteCtaFixo);
  const vigiaOferta = new IntersectionObserver((entradas) => {
    for (const e of entradas) e.isIntersecting ? visiveis.add(e.target) : visiveis.delete(e.target);
    atualizarFixo();
  }, { threshold: 0.15 });
  for (const alvo of [oferta, fechamento, document.querySelector(".rodape-lab")]) if (alvo) vigiaOferta.observe(alvo);
}
