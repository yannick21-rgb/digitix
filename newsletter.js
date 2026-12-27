(function () {
  "use strict";

  var forms = document.querySelectorAll("[data-subscribe-form]");
  if (!forms.length) return;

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
            setStatus(form, "You're on the list. Watch your email for the next collection.", "ok");
            return;
          }
          if (result.data && result.data.error === "not_configured") {
            setStatus(form, "The newsletter is not connected yet. Please try again later.", "error");
            return;
          }
          setStatus(form, "Something went wrong. Please try again.", "error");
        })
        .catch(function () {
          setStatus(form, "Something went wrong. Please try again.", "error");
        });
    });
  });
})();
