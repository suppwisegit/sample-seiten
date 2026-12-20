// v5 Bild und Weite: Menue, Einblendung und Kontaktformular
(function () {
  "use strict";

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Mobiles Menue unter 960 px
  var btn = document.querySelector(".menu-btn");
  var nav = document.getElementById("main-nav");
  var lastFocus = null;

  function focusableInNav() {
    return Array.prototype.slice.call(nav.querySelectorAll("a[href], button, [tabindex]:not([tabindex='-1'])"));
  }

  function setMenu(open, returnFocus) {
    if (!btn || !nav) return;
    nav.classList.toggle("open", open);
    document.body.classList.toggle("nav-open", open);
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? "Menü schließen" : "Menü öffnen");
    if (open) {
      lastFocus = document.activeElement;
      var items = focusableInNav();
      if (items.length) {
        var firstItem = items[0];
        setTimeout(function () {
          void nav.offsetHeight;
          firstItem.focus();
        }, 0);
      }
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
      if (!nav.classList.contains("open")) btn.focus();
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false, false);
    });
    document.addEventListener("keydown", function (e) {
      if (!nav.classList.contains("open")) return;
      if (e.key === "Escape") {
        setMenu(false, true);
      } else if (e.key === "Tab") {
        var items = focusableInNav();
        if (!items.length) return;
        var first = items[0];
        var last = items[items.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first || !nav.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
    var desktopMq = window.matchMedia("(min-width: 960px)");
    function onDesktopChange() {
      if (desktopMq.matches) {
        nav.classList.remove("open");
        document.body.classList.remove("nav-open");
        btn.setAttribute("aria-expanded", "false");
        btn.setAttribute("aria-label", "Menü öffnen");
      }
    }
    if (desktopMq.addEventListener) desktopMq.addEventListener("change", onDesktopChange);
    window.addEventListener("resize", onDesktopChange);
  }

  // Dezente Einblendung beim Scrollen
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
    }, { threshold: 0.08, rootMargin: "0px 0px -32px 0px" });
    revealEls.forEach(function (el) { observer.observe(el); });
  }

  // Sticky-Aktionsleiste im Kontaktbereich ausblenden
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

  // Kontaktformular mit eigenen Meldungen und Mailprogramm
  var form = document.getElementById("contact-form");
  if (form) {
    var status = document.getElementById("form-status");

    function errorElFor(field) {
      var id = field.getAttribute("aria-describedby");
      if (id) {
        var byId = document.getElementById(id);
        if (byId) return byId;
      }
      if (field.name === "setting") return document.getElementById("err-setting");
      return null;
    }

    function setInvalid(field, invalid) {
      field.classList.toggle("invalid", invalid);
      if (invalid) field.setAttribute("aria-invalid", "true");
      else field.removeAttribute("aria-invalid");
      var err = errorElFor(field);
      if (err) err.hidden = !invalid;
    }

    function clearGroup(name) {
      form.querySelectorAll('input[name="' + name + '"]').forEach(function (f) { setInvalid(f, false); });
    }

    function validate() {
      var firstInvalid = null;
      var handled = {};

      var name = form.querySelector("#f-name");
      var email = form.querySelector("#f-email");
      var topic = form.querySelector("#f-topic");
      var message = form.querySelector("#f-message");
      var privacy = form.querySelector("#f-privacy");
      var settingGroup = form.querySelectorAll('input[name="setting"]');

      function mark(field, invalid) {
        setInvalid(field, invalid);
        if (invalid && !firstInvalid) firstInvalid = field;
      }

      mark(name, !name.value.trim());
      var emailValue = email.value.trim();
      mark(email, !emailValue || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue));
      mark(topic, !topic.value);
      mark(message, !message.value.trim());

      var settingChosen = Array.prototype.some.call(settingGroup, function (f) { return f.checked; });
      settingGroup.forEach(function (f) { setInvalid(f, !settingChosen); });
      if (!settingChosen && !firstInvalid) firstInvalid = settingGroup[0];

      mark(privacy, !privacy.checked);

      return firstInvalid;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var firstInvalid = validate();
      if (firstInvalid) {
        status.textContent = "Bitte füllen Sie die markierten Pflichtfelder aus.";
        status.className = "form-status error";
        firstInvalid.focus();
        return;
      }

      var name = form.querySelector("#f-name").value.trim();
      var email = form.querySelector("#f-email").value.trim();
      var phone = form.querySelector("#f-phone").value.trim();
      var topic = form.querySelector("#f-topic").value;
      var setting = "";
      form.querySelectorAll('input[name="setting"]').forEach(function (f) {
        if (f.checked) setting = f.value;
      });
      var message = form.querySelector("#f-message").value.trim();

      var subject = "Anfrage über die Website: " + topic;
      var lines = [
        "Name: " + name,
        "E-Mail: " + email
      ];
      if (phone) lines.push("Telefon: " + phone);
      lines.push("Anliegen: " + topic);
      lines.push("Bevorzugte Form: " + setting);
      lines.push("");
      lines.push(message);
      var body = lines.join("\n");

      status.textContent = "Ihr Mailprogramm wird mit der vorbereiteten Nachricht geöffnet. Bitte prüfen Sie die Angaben dort und senden Sie die Nachricht ab.";
      status.className = "form-status success";
      window.location.href = "mailto:kontakt@kerstinschulz.de?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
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
