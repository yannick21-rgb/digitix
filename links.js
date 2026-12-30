// Digitixx — one checkout link per product.
// Paste a single Chariow/Stripe checkout URL per product. If it is empty,
// the customer sees a clear message instead of being sent to a mail client.
const LINKS = {
  "moon-mountain": { url: "https://rxiwtyft.mychariow.com/prd_jy9n2vl5" },
  "violet-nebula": { url: "https://rxiwtyft.mychariow.com/prd_zu8n2upz" },
  "wet-forest": { url: "https://rxiwtyft.mychariow.com/prd_x1321rnp" },
  "wild-life": { url: "https://rxiwtyft.mychariow.com/prd_jlupbstj" },
  "wedding-dress": { url: "https://rxiwtyft.mychariow.com/prd_hruag46p" },
  "flowers": { url: "https://rxiwtyft.mychariow.com/prd_ay2mstde" },
  // TODO: coller le lien Chariow du bundle ici
  "calm-wall-collection": { url: "" }
};

// Remplace par l'email professionnel quand tu en as un.
const CONTACT_EMAIL = "yannickhoundonou11@gmail.com";

function trackEvent(name, data) {
  const payload = Object.assign({ name: name }, data || {});
  if (typeof window.va === "function") {
    try { window.va("event", payload); return; } catch (e) { /* fall through */ }
  }
  if (window.vaq) window.vaq.push(["event", payload]);
}

function showNotice(message) {
  let el = document.getElementById("cartNotice");
  if (!el) {
    el = document.createElement("div");
    el.id = "cartNotice";
    el.className = "cart-notice";
    el.setAttribute("role", "status");
    el.setAttribute("aria-live", "polite");
    document.body.appendChild(el);
  }
  el.textContent = message;
  el.classList.add("is-visible");
  clearTimeout(showNotice._timer);
  showNotice._timer = setTimeout(function () {
    el.classList.remove("is-visible");
  }, 7000);
}

function currentT() {
  const raw = document.documentElement.lang || "en";
  const lang = raw === "pt-PT" ? "pt" : raw;
  return (window.I18N && window.I18N[lang]) || window.I18N.en;
}

function buy(key, source) {
  const t = currentT();
  const product = (t.products && t.products[key]) || { name: key };
  const url = LINKS[key] && LINKS[key].url;

  trackEvent("buy_click", {
    product: key,
    source: source || "card",
    value: product.price && product.price.usd ? product.price.usd : undefined
  });

  if (!url) {
    const message = key === "calm-wall-collection"
      ? (t.notice && t.notice.bundleComingSoon) || "This bundle is not on sale yet. Please check back soon."
      : (t.notice && t.notice.linkUnavailable) || "This product is not available for checkout yet. Please try again later.";
    showNotice(message);
    return;
  }
  window.location.href = url;
}

// Centralise le contact dans CONTACT_EMAIL : remplace tout le contenu
// marqué data-contact-email (pied de page, etc.).
document.querySelectorAll("[data-contact-email]").forEach(function (el) {
  el.textContent = CONTACT_EMAIL;
  if (el.tagName === "A") el.href = "mailto:" + CONTACT_EMAIL;
});