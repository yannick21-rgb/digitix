/* Digitixx — renders the whole page from window.I18N.
   One source of truth; switching language re-renders every section at once. */
(function () {
  const ORDER = ["moon-mountain","violet-nebula","wet-forest","wild-life","wedding-dress","flowers","calm-wall-collection"];
  const LABELS = { en: "English", fr: "Français", es: "Español", pt: "Português", it: "Italiano" };

  function text(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  function setMeta(selector, value) {
    const el = document.querySelector(selector);
    if (el) el.setAttribute("content", value);
  }

  function card(key, t) {
    const p = t.products[key];
    const images = p.alts
      .map((alt, i) => '<figure class="print"><img src="images/' + key + "/" + String(i + 1).padStart(2, "0") + '.jpg" alt="' + alt + '"><figcaption>' + alt + "</figcaption></figure>")
      .join("");

    if (key === "calm-wall-collection") {
      const shots = [
        ["moon-mountain", p.alts[0]],
        ["violet-nebula", p.alts[1]],
        ["wet-forest", p.alts[2]],
      ];
      const images = shots
        .map(function (shot) {
          return '<figure class="print"><img src="images/' + shot[0] + "/01.jpg\" alt='" + shot[1] + "'><figcaption>" + shot[1] + "</figcaption></figure>";
        })
        .join("");
      return (
        '<article class="bundle">' +
          '<div class="bundle-images">' + images + "</div>" +
          '<div class="bundle-body">' +
            '<p class="eyebrow">' + p.badge + "</p>" +
            "<h3>" + p.name + "</h3>" +
            "<p>" + p.description + "</p>" +
            '<div class="price"><strong>' + p.price.eur + " <span>· " + p.price.xof + "</span></strong><span>" + p.save + "</span></div>" +
            '<button class="button" type="button" onclick="buy(\'' + key + '\',\'international\')">' + p.buyBundle + "</button>" +
            '<button class="button button-light" type="button" onclick="buy(\'' + key + '\',\'local\')">' + p.buyLocal + "</button>" +
          "</div>" +
        "</article>"
      );
    }

    return (
      '<article class="product">' +
        '<div class="product-images">' + images + "</div>" +
        '<div class="product-body">' +
          "<h3>" + p.name + "</h3>" +
          "<p>" + p.description + "</p>" +
          '<div class="price"><strong>' + p.price.eur + " <span>· " + p.price.xof + "</span></strong><span>" + p.count + "</span></div>" +
          '<button class="button" type="button" onclick="buy(\'' + key + '\',\'international\')">' + p.buyInternational + "</button>" +
          '<button class="button button-light" type="button" onclick="buy(\'' + key + '\',\'local\')">' + p.buyLocal + "</button>" +
        "</div>" +
      "</article>"
    );
  }

  function render(lang) {
    const t = window.I18N[lang];
    if (!t) return;

    document.documentElement.lang = lang;
    document.title = t.meta.title;
    setMeta('meta[name="description"]', t.meta.description);
    setMeta('meta[property="og:title"]', t.meta.ogTitle);
    setMeta('meta[property="og:description"]', t.meta.ogDescription);

    text("banner", t.banner);
    text("brandTagline", t.brandTagline);
    text("navCollections", t.nav.collections);
    text("navSizes", t.nav.sizes);
    text("navHow", t.nav.how);

    text("heroEyebrow", t.hero.eyebrow);
    text("heroTitle", t.hero.title);
    text("heroLead", t.hero.lead);
    text("heroShop", t.hero.shop);
    text("heroSizes", t.hero.sizes);
    text("heroNote", t.hero.note);
    const heroImage = document.getElementById("heroImage");
    if (heroImage) heroImage.alt = t.hero.imageAlt;
    text("heroImageNote", t.hero.imageNote);

    text("collectionsEyebrow", t.collections.eyebrow);
    text("collectionsTitle", t.collections.title);
    text("collectionsIntro", t.collections.intro);
    document.getElementById("products").innerHTML = ORDER.map(function (key) {
      return card(key, t);
    }).join("");

    text("sizesEyebrow", t.sizes.eyebrow);
    text("sizesTitle", t.sizes.title);
    text("sizesIntro", t.sizes.intro);
    text("sizesThSize", t.sizes.th.size);
    text("sizesThUse", t.sizes.th.use);
    text("sizesThAspect", t.sizes.th.aspect);
    document.getElementById("sizesBody").innerHTML = t.sizes.rows
      .map(function (r) {
        return "<tr><td>" + r[0] + "</td><td>" + r[1] + "</td><td>" + r[2] + "</td></tr>";
      })
      .join("");
    text("sizesNote", t.sizes.note);

    text("howEyebrow", t.how.eyebrow);
    text("howTitle", t.how.title);
    text("howIntro", t.how.intro);
    document.getElementById("steps").innerHTML = t.how.steps
      .map(function (s, i) {
        return (
          '<div class="step"><div class="num">0' + (i + 1) + "</div><h3>" + s.title + "</h3><p>" + s.text + "</p></div>"
        );
      })
      .join("");
    text("noteTitle", t.how.noteTitle);
    text("noteText", t.how.note);

    text("footerTagline", t.footer.tagline);
    text("footerCollections", t.footer.collections);
    text("footerSizes", t.footer.sizes);
    text("footerLicense", t.footer.license);
    text("footerContact", t.footer.contact);

    const select = document.getElementById("langSelect");
    if (select) select.value = lang;
  }

  function buildSwitcher() {
    const box = document.getElementById("langSwitch");
    if (!box) return;
    box.innerHTML = '<select id="langSelect" aria-label="Language">' +
      Object.keys(LABELS)
        .map(function (lang) {
          return '<option value="' + lang + '">' + LABELS[lang] + "</option>";
        })
        .join("") +
      "</select>";
    box.querySelector("select").addEventListener("change", function (e) {
      setLang(e.target.value, true);
    });
  }

  function setLang(lang, updateUrl) {
    if (!window.I18N[lang]) lang = "en";
    render(lang);
    try {
      localStorage.setItem("digitixx-lang", lang);
    } catch (e) {
      /* private mode: ignore */
    }
    if (updateUrl) {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      window.history.replaceState(null, "", url);
    }
  }

  function init() {
    buildSwitcher();
    const params = new URLSearchParams(window.location.search);
    let lang = params.get("lang");
    if (!lang) {
      try {
        lang = localStorage.getItem("digitixx-lang");
      } catch (e) {
        lang = null;
      }
    }
    if (!lang) {
      const nav = (navigator.language || "en").slice(0, 2).toLowerCase();
      lang = nav === "pt" || nav === "es" || nav === "it" || nav === "fr" ? nav : "en";
    }
    setLang(lang, params.has("lang"));
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();