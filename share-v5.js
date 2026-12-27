// Digitixx — copy-link helper for the share buttons.
(function () {
  "use strict";
  window.__shareV5 = true;

  function fallbackCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "-1000px";
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (error) {
      ok = false;
    }
    document.body.removeChild(area);
    return ok;
  }

  document.querySelectorAll(".share-copy").forEach(function (button) {
    button.addEventListener("click", function () {
      var url = button.getAttribute("data-copy-url") || window.location.href;
      var section = button.closest(".share-section");
      var status = section ? section.querySelector("[data-share-status]") : null;
      var done = button.getAttribute("data-copied") || "Lien copié !";
      var show = function (message) {
        if (status) status.textContent = message;
      };
      var copied = function () {
        show(done);
      };

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(url).then(copied).catch(function () {
          if (fallbackCopy(url)) copied();
          else {
            var input = section ? section.querySelector(".share-url") : null;
            if (input) {
              input.focus();
              input.select();
              show("Copie automatique impossible : lien sélectionné.");
            } else {
              show("Copie impossible");
            }
          }
        });
      } else if (fallbackCopy(url)) {
        copied();
      } else {
        var input = section ? section.querySelector(".share-url") : null;
        if (input) {
          input.focus();
          input.select();
          show("Copie automatique impossible : lien sélectionné.");
        } else {
          show("Copie impossible");
        }
      }
    });
  });
})();