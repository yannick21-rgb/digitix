(function () {
  "use strict";

  var CONSENT_COOKIE = "digitixx-consent";
  var CONSENT_STORAGE = "digitixx-consent";
  var ONE_YEAR = 60 * 60 * 24 * 365;

  // Set one of these to enable another analytics provider. Vercel Analytics is
  // enabled by default if the Vercel project has Web Analytics turned on.
  var ANALYTICS = {
    vercel: true,
    plausible: "",
    goatcounter: ""
  };

  function readConsent() {
    var match = document.cookie.match(/(?:^|;\s*)digitixx-consent=([^;]*)/);
    if (match) return decodeURIComponent(match[1]);
    try { return localStorage.getItem(CONSENT_STORAGE); } catch (e) { return null; }
  }

  function saveConsent(value) {
    var secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie =
      CONSENT_COOKIE + "=" + value + "; Max-Age=" + ONE_YEAR + "; Path=/; SameSite=Lax" + secure;
    try { localStorage.setItem(CONSENT_STORAGE, value); } catch (e) {}
  }

  function bannerEl() {
    return document.getElementById("cookieBanner");
  }

  function showBanner() {
    var banner = bannerEl();
    if (banner) banner.classList.add("is-visible");
  }

  function hideBanner() {
    var banner = bannerEl();
    if (banner) banner.classList.remove("is-visible");
  }

  function loadAnalytics() {
    if (window.__digitixxAnalytics) return;
    window.__digitixxAnalytics = true;

    if (ANALYTICS.vercel) {
      window.va = window.va || function () {
        (window.vaq = window.vaq || []).push(arguments);
      };
      var vercelScript = document.createElement("script");
      vercelScript.defer = true;
      vercelScript.src = "/_vercel/insights/script.js";
      document.head.appendChild(vercelScript);
    }

    if (ANALYTICS.plausible) {
      var plausible = document.createElement("script");
      plausible.defer = true;
      plausible.dataset.domain = ANALYTICS.plausible;
      plausible.src = "https://plausible.io/js/script.js";
      document.head.appendChild(plausible);
    }

    if (ANALYTICS.goatcounter) {
      var counter = document.createElement("script");
      counter.async = true;
      counter.dataset.goatcounter = ANALYTICS.goatcounter;
      counter.src = "https://gc.zgo.at/count.js";
      document.head.appendChild(counter);
    }
  }

  function setChoice(value) {
    saveConsent(value);
    hideBanner();
    if (value === "accepted") loadAnalytics();
  }

  function ensureBanner() {
    if (bannerEl()) return;
    var banner = document.createElement("div");
    banner.className = "cookie-banner";
    banner.id = "cookieBanner";
    banner.setAttribute("role", "dialog");
    banner.setAttribute("aria-live", "polite");
    banner.setAttribute("aria-label", "Cookie preferences");
    banner.innerHTML =
      '<div class="cookie-banner-inner">' +
        "<div><strong>Cookies and analytics</strong>" +
        "<p>We use a privacy-friendly analytics tool to see which pages and collections people visit. It does not build a profile. You can accept or reject; your choice is saved in a cookie and in your browser. " +
        '<a href="/en/cookies/">Cookie policy</a></p></div>' +
        '<div class="cookie-banner-actions">' +
        '<button type="button" data-cookie-reject>Reject</button>' +
        '<button type="button" class="cookie-primary" data-cookie-accept>Accept analytics</button>' +
        "</div>" +
      "</div>";
    document.body.appendChild(banner);
  }

  function bind() {
    var accept = document.querySelector("[data-cookie-accept]");
    var reject = document.querySelector("[data-cookie-reject]");
    var settings = document.querySelectorAll("[data-cookie-settings]");

    if (accept) accept.addEventListener("click", function () { setChoice("accepted"); });
    if (reject) reject.addEventListener("click", function () { setChoice("rejected"); });

    Array.prototype.forEach.call(settings, function (el) {
      el.addEventListener("click", function (event) {
        event.preventDefault();
        showBanner();
      });
    });
  }

  function init() {
    ensureBanner();
    bind();

    var params = new URLSearchParams(window.location.search);
    if (params.get("cookies") === "1") {
      showBanner();
      return;
    }

    var choice = readConsent();
    if (choice === "accepted") loadAnalytics();
    else if (choice === "rejected") hideBanner();
    else showBanner();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
