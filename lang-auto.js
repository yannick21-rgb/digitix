(function () {
  "use strict";

  var SUPPORTED = ["en", "fr", "es", "pt", "it"];
  var path = window.location.pathname;
  var match = path.match(/^\/(en|fr|es|pt|it)\/collections\/([^/]+)\/?$/);
  if (!match) return;

  var current = match[1];
  var slug = match[2];
  var params = new URLSearchParams(window.location.search);
  var requested = params.get("lang");

  if (requested) {
    requested = requested.toLowerCase();
    if (SUPPORTED.indexOf(requested) !== -1 && requested !== current) {
      try { localStorage.setItem("digitixx-lang", requested); } catch (e) {}
      window.location.replace("/" + requested + "/collections/" + slug + "/");
    }
    return;
  }

  var preferred = null;
  try { preferred = localStorage.getItem("digitixx-lang"); } catch (e) {}

  if (!preferred) {
    var nav = navigator.languages || [navigator.language || "en"];
    for (var i = 0; i < nav.length; i++) {
      var code = String(nav[i]).split(/[-_]/)[0].toLowerCase();
      if (SUPPORTED.indexOf(code) !== -1) {
        preferred = code;
        break;
      }
    }
  }

  if (!preferred) preferred = "en";

  if (preferred !== current) {
    try { localStorage.setItem("digitixx-lang", preferred); } catch (e) {}
    window.location.replace("/" + preferred + "/collections/" + slug + "/");
  }
})();
