// v6 Klar und redaktionell: mobile Navigation, Reveal, Kontaktformular per Mailprogramm
(function () {
  "use strict";

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Mobile Navigation: Overlay unter 960px
  var btn = document.querySelector(".menu-btn");
  var nav = document.getElementById("main-nav");
  var desktopMq = window.matchMedia("(min-width: 960px)");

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
      setMenu(!nav.classList.contains("open"), false);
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

  // Kontaktformular: eigene deutsche Fehlermeldungen, Absenden per Mailprogramm
  var form = document.getElementById("contact-form");
  if (form) {
    var status = document.getElementById("form-status");
    var nameField = document.getElementById("f-name");
    var emailField = document.getElementById("f-email");
    var phoneField = document.getElementById("f-phone");
    var topicField = document.getElementById("f-topic");
    var messageField = document.getElementById("f-message");
    var privacyField = document.getElementById("f-privacy");

    function setError(field, errId, invalid) {
      var err = document.getElementById(errId);
      if (err) err.hidden = !invalid;
      if (field) {
        field.classList.toggle("invalid", invalid);
        if (invalid) field.setAttribute("aria-invalid", "true");
        else field.removeAttribute("aria-invalid");
      }
    }

    function checkedSetting() {
      var checked = form.querySelector('input[name="setting"]:checked');
      return checked ? checked.value : "";
    }

    function validate(showErrors) {
      var firstInvalid = null;
      var emailValue = emailField.value.trim();
      var checks = [
        { field: nameField, err: "err-f-name", ok: nameField.value.trim().length > 0 },
        { field: emailField, err: "err-f-email", ok: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue) },
        { field: topicField, err: "err-f-topic", ok: topicField.value.trim() !== "" },
        { field: messageField, err: "err-f-message", ok: messageField.value.trim().length > 0 },
        { field: privacyField, err: "err-f-privacy", ok: privacyField.checked }
      ];
      // Radio-Gruppe
      var radios = form.querySelectorAll('input[name="setting"]');
      var settingOk = checkedSetting() !== "";
      if (showErrors) {
        checks.forEach(function (c) {
          setError(c.field, c.err, !c.ok);
          if (!c.ok && !firstInvalid) firstInvalid = c.field;
        });
        setError(null, "err-f-setting", !settingOk);
        radios.forEach(function (r) {
          r.classList.toggle("invalid", !settingOk);
          if (!settingOk) r.setAttribute("aria-invalid", "true");
          else r.removeAttribute("aria-invalid");
        });
        if (!settingOk && !firstInvalid) firstInvalid = radios[0];
        // Reihenfolge der Fokussierung am Formular ausrichten
        var ordered = [nameField, emailField, topicField, radios[0], messageField, privacyField];
        for (var i = 0; i < checks.length; i++) {
          if (!checks[i].ok) { firstInvalid = checks[i].field; break; }
        }
        if (!settingOk) {
          var settingIndex = ordered.indexOf(radios[0]);
          var earlierInvalid = false;
          checks.forEach(function (c) {
            if (!c.ok && ordered.indexOf(c.field) < settingIndex) earlierInvalid = true;
          });
          if (!earlierInvalid) firstInvalid = radios[0];
        }
      }
      return { valid: checks.every(function (c) { return c.ok; }) && settingOk, firstInvalid: firstInvalid };
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var result = validate(true);
      if (!result.valid) {
        status.textContent = "Bitte füllen Sie die markierten Pflichtfelder aus.";
        status.className = "form-status error";
        if (result.firstInvalid) result.firstInvalid.focus();
        return;
      }
      var subject = "Anfrage über die Website: " + topicField.value.trim();
      var lines = [
        "Name: " + nameField.value.trim(),
        "E-Mail: " + emailField.value.trim()
      ];
      if (phoneField.value.trim()) lines.push("Telefon: " + phoneField.value.trim());
      lines.push("Anliegen: " + topicField.value.trim());
      lines.push("Bevorzugte Form: " + checkedSetting());
      lines.push("");
      lines.push("Ihre Nachricht:");
      lines.push(messageField.value.trim());
      var mailto = "mailto:kontakt@kerstinschulz.de?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));
      status.textContent = "Ihr Mailprogramm wird mit der vorbereiteten Nachricht geöffnet. Bitte prüfen Sie die Angaben dort und senden Sie die Nachricht ab.";
      status.className = "form-status success";
      ["err-f-name", "err-f-email", "err-f-topic", "err-f-setting", "err-f-message", "err-f-privacy"].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) el.hidden = true;
      });
      form.querySelectorAll(".invalid").forEach(function (f) {
        f.classList.remove("invalid");
        f.removeAttribute("aria-invalid");
      });
      window.location.href = mailto;
    });

    form.addEventListener("input", function (e) {
      var t = e.target;
      if (t === nameField) setError(nameField, "err-f-name", false);
      else if (t === emailField) setError(emailField, "err-f-email", false);
      else if (t === messageField) setError(messageField, "err-f-message", false);
      else if (t && t.name === "setting") {
        setError(null, "err-f-setting", false);
        form.querySelectorAll('input[name="setting"]').forEach(function (r) {
          r.classList.remove("invalid");
          r.removeAttribute("aria-invalid");
        });
      }
    });
    form.addEventListener("change", function (e) {
      var t = e.target;
      if (t === topicField) setError(topicField, "err-f-topic", false);
      else if (t === privacyField) setError(privacyField, "err-f-privacy", false);
      else if (t && t.name === "setting") {
        setError(null, "err-f-setting", false);
        form.querySelectorAll('input[name="setting"]').forEach(function (r) {
          r.classList.remove("invalid");
          r.removeAttribute("aria-invalid");
        });
      }
    });
  }
})();
