// URLs de checkout e de recusa devem vir do provedor escolhido para cada etapa.
export const etapas = {
  vendas: {
    vturb: { id: "", script: "" },
    delayAtivo: false,
    encerramentoDaAula: "",
    // Variações da VSL: R$ 197,00 e 12x de R$ 20,38 ou R$ 297,00 e 12x de R$ 30,72.
    preco: "R$ 297,00",
    parcelamento: { vezes: 12, valor: "R$ 30,72" },
    garantia: "",
    links: { checkout: "https://pay.hubla.com.br/aev6eG5ayliHCkPFCqur" },
  },
  upsell: {
    video: "",
    revelarEmSegundos: 0,
    preco: "",
    links: { aceitar: "", recusar: "", pix: "", cartao: "", trocar: "" },
  },
  downsell: {
    preco: "",
    links: { aceitar: "", recusar: "", pix: "", cartao: "", trocar: "" },
  },
};
