// Digitix — checkout links.
// Replace the empty strings with the real Whop / FedaPay URLs before launching.
// Examples:
// international: "https://whop.com/checkout/plan_xxxxxxx"
// local:         "https://pay.fedapay.com/..." or a Yaburu.shop product link
const LINKS = {
  "moon-mountain": {
    international: "https://whop.com/checkout/plan_5vbMsc7nlyasm",
    local: "",
  },
  "violet-nebula": {
    international: "",
    local: "",
  },
  "wet-forest": {
    international: "",
    local: "",
  },
  "calm-wall-collection": {
    international: "",
    local: "",
  },
};

const CONTACT_EMAIL = "yannickhoundonou11@gmail.com";

const PRODUCT_NAMES = {
  "moon-mountain": "Moon & Mountain",
  "violet-nebula": "Violet Nebula",
  "wet-forest": "Wet Forest",
  "calm-wall-collection": "The Calm Wall",
};

const FR = document.documentElement.lang === "fr";

function buy(key, region) {
  const url = LINKS[key] && LINKS[key][region];
  if (url) return void window.open(url, "_blank", "noopener");
  const name = PRODUCT_NAMES[key] || key;
  const zone = region === "local" ? (FR ? "Afrique de l'Ouest" : "West Africa") : "International";
  const subject = encodeURIComponent(`${FR ? "Commande" : "Order"} ${name} (${zone})`);
  const body = encodeURIComponent(FR
    ? `Bonjour,\n\nJe souhaite acheter : ${name}\nZone : ${zone}\n\nMerci de m'indiquer comment payer.\n`
    : `Hello,\n\nI would like to buy: ${name}\nZone: ${zone}\n\nPlease tell me how to pay.\n`);
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
}

document.querySelectorAll("[data-buy]").forEach((b) => {
  const { buy: key, region } = b.dataset;
  // Without a checkout link, say plainly that the order goes by email.
  if (!LINKS[key][region]) b.textContent += FR ? " (par e-mail)" : " (by email)";
  b.addEventListener("click", () => buy(key, region));
});

document.querySelectorAll("[data-set]").forEach((b) => b.addEventListener("click", () => {
  document.querySelectorAll("[data-set]").forEach((o) => o.setAttribute("aria-pressed", o === b));
  document.querySelectorAll(".hung img").forEach((img, i) => {
    img.src = img.src.replace(/images\/[^/]+\/0\d/, `images/${b.dataset.set}/0${i + 1}`);
  });
}));

document.querySelectorAll("[data-wall]").forEach((b) => b.addEventListener("click", () => {
  document.querySelector(".room").style.setProperty("--paint", b.style.getPropertyValue("--c"));
}));

const zoom = document.getElementById("zoom");
document.querySelectorAll("[data-zoom]").forEach((b) => b.addEventListener("click", () => {
  const img = b.querySelector("img");
  zoom.querySelector("img").src = img.src;
  zoom.querySelector("img").alt = img.alt;
  zoom.showModal();
}));
