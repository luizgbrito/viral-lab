const modal = document.querySelector("#modal-lab");
const titulo = modal.querySelector("#modal-lab-titulo");
const corpo = modal.querySelector(".modal-corpo");
const fecharModal = modal.querySelector("[data-modal-fechar]");
const reduzirMovimento = matchMedia("(prefers-reduced-motion: reduce)");
let acionador;

document.addEventListener("click", (evento) => {
  const alvo = evento.target.closest("[data-modal-imagem], [data-modal-conteudo]");
  if (!alvo || modal.open) return;

  if (alvo.hasAttribute("data-modal-imagem")) {
    abrirImagem(alvo);
  } else {
    const modelo = document.getElementById(alvo.dataset.modalConteudo);
    if (!modelo) return;
    titulo.textContent = modelo.dataset.titulo;
    corpo.replaceChildren(modelo.content.cloneNode(true));
  }

  acionador = alvo;
  modal.showModal();
  modal.scrollTop = 0;
});

function abrirImagem(alvo) {
  const miniatura = alvo.querySelector("img");
  const legenda = alvo.closest("figure").querySelector("figcaption");
  const imagem = document.createElement("img");
  imagem.src = miniatura.getAttribute("src");
  imagem.alt = miniatura.alt;
  imagem.width = miniatura.naturalWidth || Number(miniatura.getAttribute("width"));
  imagem.height = miniatura.naturalHeight || Number(miniatura.getAttribute("height"));
  titulo.textContent = legenda.textContent;
  corpo.replaceChildren(imagem);
}

function solicitarFechamento() {
  if (!modal.open || modal.classList.contains("modal-saindo")) return;
  if (reduzirMovimento.matches) {
    modal.close();
    return;
  }

  modal.classList.add("modal-saindo");
  window.setTimeout(() => modal.close(), 190);
}

fecharModal.addEventListener("click", solicitarFechamento);
modal.addEventListener("click", (evento) => {
  if (evento.target === modal) solicitarFechamento();
});
modal.addEventListener("cancel", (evento) => {
  evento.preventDefault();
  solicitarFechamento();
});
modal.addEventListener("close", () => {
  modal.classList.remove("modal-saindo");
  corpo.replaceChildren();
  acionador?.focus({ preventScroll: true });
});
