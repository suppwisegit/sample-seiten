// v1 — dezentes Verhalten: Mobile-Menü, Reveal, Formular-Hinweis
(function () {
  "use strict";

  // Jahr im Footer
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Mobile-Menü
  var btn = document.querySelector(".menu-btn");
  var nav = document.getElementById("main-nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
      btn.setAttribute("aria-label", open ? "Menü schließen" : "Menü öffnen");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        nav.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
        btn.setAttribute("aria-label", "Menü öffnen");
      }
    });
    document.addEventListener("click", function (e) {
      if (nav.classList.contains("open") && !nav.contains(e.target) && !btn.contains(e.target)) {
        nav.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
        btn.focus();
      }
    });
  }

  // Sanfte Einblendungen (barrierearm: ohne Animation, wenn bevorzugt)
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var revealEls = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { observer.observe(el); });
  }

  // Formular: nur Demo-Rückmeldung (noch keine echte Übertragung)
  var form = document.getElementById("contact-form");
  if (form) {
    var status = document.getElementById("form-status");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var required = form.querySelectorAll("[required]");
      var firstInvalid = null;
      required.forEach(function (field) {
        var invalid = false;
        if (field.type === "checkbox" || field.type === "radio") invalid = !field.checked;
        else invalid = !field.value.trim();
        if (field.type === "email" && field.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) invalid = true;
        field.classList.toggle("invalid", invalid);
        if (invalid && !firstInvalid) firstInvalid = field;
      });
      if (firstInvalid) {
        status.textContent = "Bitte füllen Sie die markierten Pflichtfelder aus.";
        status.className = "form-status error";
        firstInvalid.focus();
        return;
      }
      status.textContent = "Vielen Dank! Dies ist ein Gestaltungsentwurf – Ihre Nachricht wurde nicht gesendet.";
      status.className = "form-status success";
      form.reset();
      form.querySelectorAll(".invalid").forEach(function (f) { f.classList.remove("invalid"); });
    });
    form.addEventListener("input", function (e) {
      if (e.target.classList) e.target.classList.remove("invalid");
    });
  }
})();
