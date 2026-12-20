// v4: Mobile-Menü mit Fokusführung, dezentes Einblenden, Kontaktformular per Mailprogramm
(function () {
  "use strict";

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Mobile-Menü (Overlay unter 960px)
  var btn = document.querySelector(".menu-btn");
  var nav = document.getElementById("main-nav");
  if (btn && nav) {
    var desktopMq = window.matchMedia("(min-width: 960px)");
    function focusables() {
      return [btn].concat(Array.prototype.slice.call(nav.querySelectorAll("a[href]")));
    }
    function setMenu(open, returnFocus) {
      nav.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", String(open));
      btn.setAttribute("aria-label", open ? "Menü schließen" : "Menü öffnen");
      document.body.classList.toggle("nav-open", open);
      if (open) {
        void nav.offsetHeight;
        var firstLink = nav.querySelector("a[href]");
        if (firstLink) firstLink.focus();
      } else if (returnFocus) {
        btn.focus();
      }
    }
    function isOpen() { return nav.classList.contains("open"); }
    btn.addEventListener("click", function () { setMenu(!isOpen(), false); });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false, false);
    });
    document.addEventListener("keydown", function (e) {
      if (!isOpen()) return;
      if (e.key === "Escape") {
        e.preventDefault();
        setMenu(false, true);
        return;
      }
      if (e.key === "Tab") {
        var list = focusables();
        var first = list[0];
        var last = list[list.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
    function onBreakpoint(e) {
      if (e.matches && isOpen()) setMenu(false, false);
    }
    if (desktopMq.addEventListener) desktopMq.addEventListener("change", onBreakpoint);
    else if (desktopMq.addListener) desktopMq.addListener(onBreakpoint);
  }

  // Dezentes Einblenden beim Scrollen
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

  // Sticky-CTA im Kontaktbereich ausblenden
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

  // Kontaktformular: eigene Fehlermeldungen, Absenden per Mailprogramm
  var form = document.getElementById("contact-form");
  if (form) {
    var status = document.getElementById("form-status");
    var errors = {
      "f-name": document.getElementById("err-name"),
      "f-email": document.getElementById("err-email"),
      "f-topic": document.getElementById("err-topic"),
      "err-setting": document.getElementById("err-setting"),
      "f-message": document.getElementById("err-message"),
      "f-privacy": document.getElementById("err-privacy")
    };
    function showError(key, show) {
      var el = errors[key];
      if (el) el.hidden = !show;
    }
    function setInvalid(field, invalid) {
      field.classList.toggle("invalid", invalid);
      if (invalid) field.setAttribute("aria-invalid", "true");
      else field.removeAttribute("aria-invalid");
    }
    function clearField(field) {
      setInvalid(field, false);
      if (field.id && errors[field.id]) showError(field.id, false);
    }
    function validate() {
      var firstInvalid = null;
      function mark(field) {
        setInvalid(field, true);
        if (!firstInvalid) firstInvalid = field;
      }
      var name = document.getElementById("f-name");
      var email = document.getElementById("f-email");
      var topic = document.getElementById("f-topic");
      var message = document.getElementById("f-message");
      var privacy = document.getElementById("f-privacy");
      var radios = form.querySelectorAll('input[name="setting"]');

      var valid = true;
      if (!name.value.trim()) { mark(name); showError("f-name", true); valid = false; } else showError("f-name", false);

      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
      if (!emailOk) { mark(email); showError("f-email", true); valid = false; } else showError("f-email", false);

      if (!topic.value) { mark(topic); showError("f-topic", true); valid = false; } else showError("f-topic", false);

      var settingOk = Array.prototype.some.call(radios, function (r) { return r.checked; });
      radios.forEach(function (r) { setInvalid(r, !settingOk); });
      if (!settingOk) { showError("err-setting", true); if (!firstInvalid) firstInvalid = radios[0]; valid = false; }
      else showError("err-setting", false);

      if (!message.value.trim()) { mark(message); showError("f-message", true); valid = false; } else showError("f-message", false);

      if (!privacy.checked) { mark(privacy); showError("f-privacy", true); valid = false; } else showError("f-privacy", false);

      return { valid: valid, firstInvalid: firstInvalid };
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var result = validate();
      if (!result.valid) {
        status.textContent = "Bitte füllen Sie die markierten Pflichtfelder aus und prüfen Sie Ihre Angaben.";
        status.className = "form-status error";
        if (result.firstInvalid) result.firstInvalid.focus();
        return;
      }
      var name = document.getElementById("f-name").value.trim();
      var email = document.getElementById("f-email").value.trim();
      var phone = document.getElementById("f-phone").value.trim();
      var topic = document.getElementById("f-topic").value;
      var settingEl = form.querySelector('input[name="setting"]:checked');
      var setting = settingEl ? settingEl.value : "";
      var message = document.getElementById("f-message").value.trim();
      var subject = "Anfrage über Website: " + topic;
      var body = [
        "Name: " + name,
        "E-Mail: " + email,
        "Telefon: " + (phone || "nicht angegeben"),
        "Anliegen: " + topic,
        "Bevorzugte Form: " + setting,
        "",
        "Ihre Nachricht:",
        message
      ].join("\n");
      status.textContent = "Ihr Mailprogramm wird mit der vorbereiteten Nachricht geöffnet. Bitte prüfen Sie die Angaben dort und senden Sie die Nachricht ab.";
      status.className = "form-status success";
      window.location.href = "mailto:kontakt@kerstinschulz.de?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    });
    form.addEventListener("input", function (e) {
      var target = e.target;
      if (target.name === "setting") {
        form.querySelectorAll('input[name="setting"]').forEach(function (r) { setInvalid(r, false); });
        showError("err-setting", false);
      } else if (target.classList) {
        clearField(target);
      }
    });
    form.addEventListener("change", function (e) {
      var target = e.target;
      if (target.name === "setting") {
        form.querySelectorAll('input[name="setting"]').forEach(function (r) { setInvalid(r, false); });
        showError("err-setting", false);
      } else if (target.id === "f-topic" || target.id === "f-privacy") {
        clearField(target);
      }
    });
  }
})();
