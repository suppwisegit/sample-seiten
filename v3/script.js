// Kerstin Schulz — v3 Modernes Editorial
(function () {
  "use strict";

  // Mobile-Menü
  var toggle = document.getElementById("menuToggle");
  var nav = document.getElementById("mainNav");
  if (toggle && nav) {
    var setMenuState = function (open) {
      nav.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Menü schließen" : "Menü öffnen");
    };
    toggle.addEventListener("click", function () {
      setMenuState(!nav.classList.contains("open"));
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenuState(false);
    });
    document.addEventListener("click", function (e) {
      if (nav.classList.contains("open") && !nav.contains(e.target) && !toggle.contains(e.target)) {
        setMenuState(false);
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        setMenuState(false);
        toggle.focus();
      }
    });
  }

  // Sanftes Einblenden beim Scrollen
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  // Aktiver Navigationspunkt
  var navLinks = document.querySelectorAll('.main-nav a[href^="#"]');
  var sections = [];
  navLinks.forEach(function (link) {
    var id = link.getAttribute("href");
    if (id.length > 1) {
      var sec = document.querySelector(id);
      if (sec) sections.push({ link: link, sec: sec });
    }
  });
  if ("IntersectionObserver" in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          sections.forEach(function (s) {
            s.link.classList.toggle("active", s.sec === entry.target);
          });
        }
      });
    }, { rootMargin: "-30% 0px -55% 0px" });
    sections.forEach(function (s) { spy.observe(s.sec); });
  }

  // Kontaktformular (Entwurf: keine echte Übertragung)
  var form = document.getElementById("contactForm");
  var feedback = document.getElementById("formFeedback");
  if (form && feedback) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      feedback.className = "form-feedback";
      if (!form.checkValidity()) {
        feedback.classList.add("err");
        feedback.textContent = "Bitte füllen Sie alle Pflichtfelder aus und akzeptieren Sie die Datenschutzerklärung.";
        var firstInvalid = form.querySelector(":invalid");
        if (firstInvalid) firstInvalid.focus();
        return;
      }
      var nameField = document.getElementById("f-name");
      var firstName = nameField && nameField.value.trim() ? nameField.value.trim().split(" ")[0] : "";
      feedback.classList.add("ok");
      feedback.textContent = "Vielen Dank" + (firstName ? ", " + firstName : "") + "! Ihre Nachricht ist im Entwurf gespeichert — in der fertigen Website würde sie jetzt an Frau Schulz gesendet. Sie erhalten in der Regel innerhalb von zwei Werktagen eine Antwort.";
      form.reset();
      var radio = form.querySelector('input[name="kontaktart"]');
      if (radio) radio.checked = true;
    });
  }
})();
