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
    function setMenu(open) {
      nav.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", String(open));
      btn.setAttribute("aria-label", open ? "Menü schließen" : "Menü öffnen");
    }
    btn.addEventListener("click", function () {
      setMenu(!nav.classList.contains("open"));
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("click", function (e) {
      if (nav.classList.contains("open") && !nav.contains(e.target) && !btn.contains(e.target)) {
        setMenu(false);
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        setMenu(false);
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

  // Aufklapper: auf Desktop geöffnet zeigen (Summary ist dort per CSS ausgeblendet)
  var wideMq = window.matchMedia("(min-width: 761px)");
  function syncDetails() {
    if (wideMq.matches) {
      document.querySelectorAll("details.mobile-details").forEach(function (d) { d.open = true; });
    }
  }
  syncDetails();
  if (wideMq.addEventListener) wideMq.addEventListener("change", syncDetails);

  // Karusselle: auf Mobil per Tastatur erreichbar machen
  var mobileMq = window.matchMedia("(max-width: 760px)");
  function syncSnap() {
    document.querySelectorAll(".snap-row").forEach(function (el) {
      if (mobileMq.matches) {
        el.setAttribute("tabindex", "0");
        el.setAttribute("role", "region");
        el.setAttribute("aria-label", el.getAttribute("data-label") || "");
      } else {
        el.removeAttribute("tabindex");
        el.removeAttribute("role");
        el.removeAttribute("aria-label");
      }
    });
  }
  syncSnap();
  if (mobileMq.addEventListener) mobileMq.addEventListener("change", syncSnap);

  // Sticky-Aktionsleiste: im Kontaktbereich ausblenden (Formular bleibt frei)
  var stickyCta = document.getElementById("sticky-cta");
  var contactSection = document.getElementById("kontakt");
  if (stickyCta && contactSection && "IntersectionObserver" in window) {
    var ctaObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        stickyCta.classList.toggle("hide", entry.isIntersecting);
      });
    }, { threshold: 0.12 });
    ctaObserver.observe(contactSection);
  }

  // Formular: nur Demo-Rückmeldung (noch keine echte Übertragung)
  var form = document.getElementById("contact-form");
  if (form) {
    var status = document.getElementById("form-status");
    function setInvalid(field, invalid) {
      field.classList.toggle("invalid", invalid);
      if (invalid) field.setAttribute("aria-invalid", "true");
      else field.removeAttribute("aria-invalid");
    }
    function clearGroup(name) {
      form.querySelectorAll('input[name="' + name + '"]').forEach(function (f) { setInvalid(f, false); });
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var firstInvalid = null;
      var handledGroups = {};
      form.querySelectorAll("[required]").forEach(function (field) {
        var invalid = false;
        if (field.type === "radio") {
          if (handledGroups[field.name]) return;
          handledGroups[field.name] = true;
          var group = form.querySelectorAll('input[name="' + field.name + '"]');
          invalid = ![].some.call(group, function (f) { return f.checked; });
          group.forEach(function (f) { setInvalid(f, invalid); });
        } else if (field.type === "checkbox") {
          invalid = !field.checked;
          setInvalid(field, invalid);
        } else {
          invalid = !field.value.trim();
          if (field.type === "email" && field.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim())) invalid = true;
          setInvalid(field, invalid);
        }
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
      form.querySelectorAll(".invalid").forEach(function (f) { setInvalid(f, false); });
    });
    form.addEventListener("input", function (e) {
      if (!e.target.classList) return;
      if (e.target.type === "radio") clearGroup(e.target.name);
      else setInvalid(e.target, false);
    });
    form.addEventListener("change", function (e) {
      if (e.target.type === "radio") clearGroup(e.target.name);
      else if (e.target.classList) setInvalid(e.target, false);
    });
  }
})();
