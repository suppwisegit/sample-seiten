// v6 Klar und redaktionell: mobile Navigation, Reveal, Kontaktformular per Mailprogramm
(function () {
  "use strict";

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Mobile Navigation: Overlay unter 760px, ab 760px stehen Navigation und Kontakt-Knopf in der Kopfzeile
  var btn = document.querySelector(".menu-btn");
  var nav = document.getElementById("main-nav");
  var desktopMq = window.matchMedia("(min-width: 760px)");

  function focusableInNav() {
    return nav ? nav.querySelectorAll("a[href], button, [tabindex]:not([tabindex='-1'])") : [];
  }

  function setMenu(open, returnFocus) {
    if (!btn || !nav) return;
    nav.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? "Menü schließen" : "Menü öffnen");
    document.body.classList.toggle("no-scroll", open);
    if (open) {
      var first = focusableInNav()[0];
      if (first) first.focus();
    } else if (returnFocus) {
      btn.focus();
    }
  }

  function closeMenu(returnFocus) {
    if (nav && nav.classList.contains("open")) setMenu(false, returnFocus);
  }

  if (btn && nav) {
    btn.addEventListener("click", function () {
      setMenu(!nav.classList.contains("open"), true);
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (!nav.classList.contains("open")) return;
      if (e.key === "Escape") {
        setMenu(false, true);
      } else if (e.key === "Tab") {
        var items = focusableInNav();
        if (!items.length) return;
        var firstItem = items[0];
        var lastItem = items[items.length - 1];
        if (e.shiftKey && document.activeElement === firstItem) {
          e.preventDefault();
          lastItem.focus();
        } else if (!e.shiftKey && document.activeElement === lastItem) {
          e.preventDefault();
          firstItem.focus();
        }
      }
    });
    function onDesktopChange() {
      if (desktopMq.matches) {
        nav.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
        btn.setAttribute("aria-label", "Menü öffnen");
        document.body.classList.remove("no-scroll");
      }
    }
    if (desktopMq.addEventListener) desktopMq.addEventListener("change", onDesktopChange);
    window.addEventListener("resize", onDesktopChange);
    onDesktopChange();
  }

  // Dezentes Einblenden, aus bei prefers-reduced-motion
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
    }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });
    revealEls.forEach(function (el) { observer.observe(el); });
    function revealInView() {
      revealEls.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) el.classList.add("visible");
      });
    }
    revealInView();
    window.addEventListener("load", revealInView);
  }

  // Sticky-Button im Kontaktbereich ausblenden
  var stickyCta = document.getElementById("sticky-cta");
  var contactSection = document.getElementById("kontakt");
  if (stickyCta && contactSection && "IntersectionObserver" in window) {
    var ctaObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        stickyCta.classList.toggle("hide", entry.isIntersecting);
      });
    }, { threshold: 0.08 });
    ctaObserver.observe(contactSection);
  }

  // Kontaktformular: eigene deutsche Fehlermeldungen, Absenden per Mailprogramm
  var form = document.getElementById("contact-form");
  if (form) {
    var status = document.getElementById("form-status");
    var nameField = document.getElementById("f-name");
    var emailField = document.getElementById("f-email");
    var messageField = document.getElementById("f-message");
    var privacyField = document.getElementById("f-privacy");

    var checks = [
      { field: nameField, err: "err-f-name", valid: function () { return nameField.value.trim().length > 0; } },
      { field: emailField, err: "err-f-email", valid: function () { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailField.value.trim()); } },
      { field: messageField, err: "err-f-message", valid: function () { return messageField.value.trim().length > 0; } },
      { field: privacyField, err: "err-f-privacy", valid: function () { return privacyField.checked; } }
    ];

    function setError(check, invalid) {
      var err = document.getElementById(check.err);
      if (err) err.hidden = !invalid;
      check.field.classList.toggle("invalid", invalid);
      if (invalid) check.field.setAttribute("aria-invalid", "true");
      else check.field.removeAttribute("aria-invalid");
    }

    function clearError(field) {
      checks.forEach(function (c) {
        if (c.field === field) setError(c, false);
      });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var firstInvalid = null;
      checks.forEach(function (c) {
        var ok = c.valid();
        setError(c, !ok);
        if (!ok && !firstInvalid) firstInvalid = c.field;
      });
      if (firstInvalid) {
        status.textContent = "Bitte füllen Sie die markierten Pflichtfelder aus.";
        status.className = "form-status error";
        firstInvalid.focus();
        return;
      }
      var subject = "Anfrage über die Website";
      var lines = [
        "Name: " + nameField.value.trim(),
        "E-Mail: " + emailField.value.trim(),
        "",
        "Nachricht:",
        messageField.value.trim()
      ];
      status.textContent = "Ihr Mailprogramm wird mit der vorbereiteten Nachricht geöffnet. Bitte prüfen Sie die Angaben dort und senden Sie die Nachricht ab.";
      status.className = "form-status success";
      window.location.href = "mailto:kontakt@kerstinschulz.de?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));
    });

    form.addEventListener("input", function (e) {
      clearError(e.target);
    });
    form.addEventListener("change", function (e) {
      clearError(e.target);
    });
  }
})();
