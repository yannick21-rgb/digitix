/* Digitixx — analytics bootstrap.
   Vercel Web Analytics is cookieless and privacy-friendly, so it loads
   immediately on every visitor (no intrusive consent banner). The footer
   keeps a discreet "Privacy & Cookies" link to /en/cookies/. */
(function () {
  "use strict";

  // Queue events even if this runs before the analytics script arrives.
  window.va = window.va || function () {
    window.vaq = window.vaq || [];
    window.vaq.push(arguments);
  };
  window.vaq = window.vaq || [];

  if (window.__digitixxAnalytics) return;
  window.__digitixxAnalytics = true;

  var script = document.createElement("script");
  script.defer = true;
  script.src = "/_vercel/insights/script.js";
  document.head.appendChild(script);

  document.querySelectorAll("[data-cookie-settings]").forEach(function (el) {
    el.addEventListener("click", function (event) {
      event.preventDefault();
      window.location.href = "/en/cookies/";
    });
  });
})();