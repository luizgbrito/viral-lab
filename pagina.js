import { etapas } from "./configuracao.js";

const etapa = etapas[document.body.dataset.etapa];
const checkoutConfigurado = configurarLinks(etapa.links);
const statusCheckout = document.querySelector("[data-status-checkout]");
if (statusCheckout && checkoutConfigurado) statusCheckout.hidden = true;

const preco = document.querySelector("[data-preco]");
if (preco && etapa.preco) {
  preco.textContent = etapa.preco;
  preco.hidden = false;
}

if (etapa.video) montarVideo(etapa);

function configurarLinks(links) {
  const obrigatorios = document.querySelectorAll("[data-link][aria-disabled]");
  for (const elemento of document.querySelectorAll("[data-link]")) {
    const destino = links[elemento.dataset.link];
    if (!destino) continue;

    const url = new URL(destino, window.location.href);
    if (!["https:", "http:"].includes(url.protocol)) continue;

    const link = document.createElement("a");
    link.href = url.href;
    link.className = elemento.className;
    link.append(...elemento.childNodes);
    elemento.replaceWith(link);
  }
  return Array.from(obrigatorios).every((elemento) => !elemento.isConnected);
}

function montarVideo({ video: src, revelarEmSegundos }) {
  const painel = document.querySelector("[data-video]");
  const capa = painel.querySelector(".capa");
  const video = document.createElement("video");
  const oferta = painel.parentElement.querySelector(".decisao .botao");
  video.controls = true;
  video.playsInline = true;
  video.preload = "metadata";
  video.setAttribute("aria-label", capa.querySelector("span:not(.play)").textContent);

  // Só aplica o corte quando há uma oferta disponível e um tempo configurado.
  const blocos = painel.parentElement.querySelectorAll("[data-revelar]");
  if (revelarEmSegundos > 0 && oferta?.matches("a")) {
    const revelar = () => {
      for (const bloco of blocos) bloco.hidden = false;
      video.removeEventListener("timeupdate", conferirPosicao);
    };
    const conferirPosicao = () => {
      if (video.currentTime >= revelarEmSegundos) revelar();
    };
    for (const bloco of blocos) bloco.hidden = true;
    video.addEventListener("timeupdate", conferirPosicao);
    video.addEventListener("ended", revelar, { once: true });
    video.addEventListener("error", revelar, { once: true });
  }

  video.addEventListener("error", () => {
    video.remove();
    capa.hidden = false;
    capa.querySelector("small").textContent = "Vídeo indisponível";
  }, { once: true });
  capa.hidden = true;
  painel.append(video);
  video.src = src;
}
