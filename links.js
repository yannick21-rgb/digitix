// Lune & Foret — checkout links.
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
  "calm-wall-collection": "The Calm Wall Collection",
};

function buy(key, region) {
  const url = LINKS[key] && LINKS[key][region];
  if (!url) {
    const name = PRODUCT_NAMES[key] || key;
    const regionLabel = region === "international" ? "international (US/Europe)" : "Bénin / Afrique de l'Ouest";
    const subject = encodeURIComponent(`Commande ${name} — ${regionLabel}`);
    const body = encodeURIComponent(
      `Bonjour,\n\nJe souhaite acquérir : ${name}\nZone : ${regionLabel}\n\nMerci de me confirmer le paiement et le lien de téléchargement.\n\n`
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    return;
  }
  window.open(url, "_blank", "noopener");
}