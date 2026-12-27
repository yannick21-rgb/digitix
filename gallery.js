(function () {
  "use strict";

  var grid = document.querySelector(".gallery-grid");
  if (!grid) return;

  var items = Array.prototype.slice.call(grid.querySelectorAll(".gallery-item"));
  var buttons = Array.prototype.slice.call(document.querySelectorAll(".gallery-filter button"));
  var lightbox = document.getElementById("lightbox");
  var lightboxImage = document.getElementById("lightboxImage");
  var lightboxCaption = document.getElementById("lightboxCaption");
  var lightboxLink = document.getElementById("lightboxLink");
  var lightboxClose = document.getElementById("lightboxClose");
  var lightboxPrev = document.getElementById("lightboxPrev");
  var lightboxNext = document.getElementById("lightboxNext");
  var lastFocused = null;
  var current = -1;
  var visible = items.slice();

  function applyFilter(key) {
    buttons.forEach(function (button) {
      button.setAttribute("aria-pressed", button.dataset.filter === key ? "true" : "false");
    });
    items.forEach(function (item) {
      item.style.display = key === "all" || item.dataset.collection === key ? "" : "none";
    });
    visible = items.filter(function (item) {
      return item.style.display !== "none";
    });
    current = -1;
  }

  function show(index) {
    if (!visible.length) return;
    current = (index + visible.length) % visible.length;
    var item = visible[current];
    var image = item.querySelector("img");
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightboxCaption.textContent = item.dataset.caption || "";
    lightboxLink.href = item.dataset.link || "#";
  }

  function openItem(item) {
    var index = visible.indexOf(item);
    if (index === -1) return;
    lastFocused = document.activeElement;
    show(index);
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("lightbox-open");
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lightbox-open");
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      applyFilter(button.dataset.filter);
    });
  });

  grid.addEventListener("click", function (event) {
    var item = event.target.closest(".gallery-item");
    if (!item) return;
    if (event.target.closest("a")) return;
    openItem(item);
  });

  lightboxClose.addEventListener("click", closeLightbox);
  lightboxPrev.addEventListener("click", function () { show(current - 1); });
  lightboxNext.addEventListener("click", function () { show(current + 1); });
  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", function (event) {
    if (!lightbox.classList.contains("is-open")) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") show(current - 1);
    if (event.key === "ArrowRight") show(current + 1);
  });

  applyFilter("all");
})();
