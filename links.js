// Digitixx — checkout links.
// Replace the empty strings with the real Whop / FedaPay URLs before launching.
// Examples:
// international: "https://whop.com/checkout/plan_xxxxxxx"
// local:         "https://pay.fedapay.com/..." or a Yaburu.shop product link
const LINKS = {
  "moon-mountain": {
    international: "https://whop.com/checkout/plan_5vbMsc7nlyasm",
    local: ""
  },
  "violet-nebula": {
    international: "",
    local: ""
  },
  "wet-forest": {
    international: "",
    local: ""
  },
  "calm-wall-collection": {
    international: "",
    local: ""
  }
};

const CONTACT_EMAIL = "yannickhoundonou11@gmail.com";

function currentT() {
  const lang = document.documentElement.lang || "en";
  return (window.I18N && window.I18N[lang]) || window.I18N.en;
}

function buy(key, region) {
  const t = currentT();
  const url = LINKS[key] && LINKS[key][region];
  if (!url) {
    const product = (t.products && t.products[key]) || { name: key };
    const regionLabel = region === "international" ? t.region.international : t.region.local;
    const subject = t.mail.subject.replace("{name}", product.name).replace("{region}", regionLabel);
    const body = [
      t.mail.greeting,
      "",
      t.mail.line1.replace("{name}", product.name),
      t.mail.line2.replace("{region}", regionLabel),
      "",
      t.mail.line3,
      ""
    ].join("\n");
    window.location.href =
      "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    return;
  }
  window.open(url, "_blank", "noopener");
}