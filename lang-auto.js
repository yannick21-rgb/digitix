// Digitixx — language auto-redirect.
// Slugs are generated from the published folders, so a redirect only happens
// when the collection exists in all five languages.
(function () {
  "use strict";

  var SUPPORTED = ["en","fr","es","pt","it"];
  var SLUGS = {
  "en": [
    "calm-wall",
    "flowers",
    "moon-mountain",
    "violet-nebula",
    "wedding-dress",
    "wet-forest",
    "wild-life"
  ],
  "fr": [
    "calm-wall",
    "flowers",
    "moon-mountain",
    "violet-nebula",
    "wedding-dress",
    "wet-forest",
    "wild-life"
  ],
  "es": [
    "calm-wall",
    "flowers",
    "moon-mountain",
    "violet-nebula",
    "wedding-dress",
    "wet-forest",
    "wild-life"
  ],
  "pt": [
    "calm-wall",
    "flowers",
    "moon-mountain",
    "violet-nebula",
    "wedding-dress",
    "wet-forest",
    "wild-life"
  ],
  "it": [
    "calm-wall",
    "flowers",
    "moon-mountain",
    "violet-nebula",
    "wedding-dress",
    "wet-forest",
    "wild-life"
  ]
};

  var path = window.location.pathname;
  var match = path.match(/^\/(en|fr|es|pt|it)\/collections\/([^/]+)\/?$/);
  if (!match) return;

  var current = match[1];
  var slug = match[2];
  var params = new URLSearchParams(window.location.search);
  var requested = params.get("lang");

  function existsEverywhere() {
    return Object.keys(SLUGS).every(function (lang) {
      return SLUGS[lang].indexOf(slug) !== -1;
    });
  }

  if (!existsEverywhere()) return;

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
