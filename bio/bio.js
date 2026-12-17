// Mantém as UTMs da bio no checkout mesmo enquanto o script da UTMify está carregando.
const checkout = document.querySelector("[data-checkout-bio]");
const entrada = new URLSearchParams(location.search);
const destino = new URL(checkout.href);

for (const chave of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "utm_id", "fbclid", "gclid"]) {
  const valor = entrada.get(chave);
  if (valor && !destino.searchParams.has(chave)) destino.searchParams.set(chave, valor);
}

checkout.href = destino.href;
