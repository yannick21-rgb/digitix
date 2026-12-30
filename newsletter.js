(function () {
  "use strict";

  var forms = document.querySelectorAll("[data-subscribe-form]");
  if (!forms.length) return;

  function currentLang() {
    var raw = document.documentElement.lang || "en";
    var lang = raw === "pt-PT" ? "pt" : raw;
    return (window.I18N && window.I18N[lang]) || window.I18N.en;
  }

  function copy(lang, key, fallback) {
    return (lang.newsletter && lang.newsletter[key]) || fallback;
  }

  function track(name, data) {
    var payload = Object.assign({ name: name }, data || {});
    if (typeof window.va === "function") {
      try { window.va("event", payload); return; } catch (e) { /* ignore */ }
    }
    if (window.vaq) window.vaq.push(["event", payload]);
  }

  function setStatus(form, message, state) {
    var status = form.querySelector("[data-subscribe-status]");
    if (!status) return;
    status.textContent = message;
    status.className = "subscribe-status" + (state ? " " + state : "");
  }

  Array.prototype.forEach.call(forms, function (form) {
    var input = form.querySelector('input[type="email"]');
    if (!input) return;

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var lang = currentLang();
      var email = (input.value || "").trim();

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) {
        setStatus(form, "Please enter a valid email address.", "error");
        input.focus();
        return;
      }

      setStatus(form, "Subscribing...", "");

      fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email, source: window.location.pathname })
      })
        .then(function (response) {
          return response
            .json()
            .catch(function () { return {}; })
            .then(function (data) { return { ok: response.ok, data: data }; });
        })
        .then(function (result) {
          if (result.ok && result.data && result.data.ok) {
            form.reset();
            setStatus(form, copy(lang, "success", "You're on the list."), "ok");
            track("newsletter_signup", {
              source: window.location.pathname,
              page: document.title
            });
            return;
          }
          if (result.data && result.data.error === "not_configured") {
            setStatus(form, copy(lang, "notConfigured", "The newsletter is not connected yet."), "error");
            return;
          }
          setStatus(form, copy(lang, "error", "Something went wrong. Please try again."), "error");
        })
        .catch(function () {
          setStatus(form, copy(lang, "error", "Something went wrong. Please try again."), "error");
        });
    });
  });
})();