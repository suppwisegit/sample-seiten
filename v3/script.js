// Kerstin Schulz — v3 Modernes Editorial
(function () {
  "use strict";

  // Mobile-Menü
  var toggle = document.getElementById("menuToggle");
  var nav = document.getElementById("mainNav");
  if (toggle && nav) {
    var setMenuState = function (open) {
      nav.classList.toggle("open", open);
      document.body.classList.toggle("menu-open", open);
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

  // Aktiver Navigationspunkt (nur echte Abschnittslinks, nicht die CTA)
  var navLinks = document.querySelectorAll('.main-nav a[href^="#"]:not(.nav-cta)');
  var sections = [];
  navLinks.forEach(function (link) {
    var id = link.getAttribute("href");
    if (id.length > 1) {
      var sec = document.querySelector(id);
      if (sec) sections.push({ link: link, sec: sec });
    }
  });
  if (sections.length) {
    var updateActive = function () {
      var marker = window.scrollY + Math.min(window.innerHeight * 0.35, 260);
      var current = null;
      sections.forEach(function (s) {
        if (s.sec.getBoundingClientRect().top + window.scrollY <= marker) current = s;
      });
      navLinks.forEach(function (link) { link.classList.remove("active"); });
      if (current) current.link.classList.add("active");
    };
    var ticking = false;
    window.addEventListener("scroll", function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(function () {
          updateActive();
          ticking = false;
        });
      }
    }, { passive: true });
    window.addEventListener("resize", updateActive);
    updateActive();
  }

  // Kontaktformular (Entwurf: keine echte Übertragung)
  var form = document.getElementById("contactForm");
  var feedback = document.getElementById("formFeedback");
  if (form && feedback) {
    var fieldMessage = function (field) {
      if (field.type === "checkbox") return "Bitte stimmen Sie der Datenschutzerklärung zu.";
      if (field.type === "email") return "Bitte geben Sie eine gültige E-Mail-Adresse ein.";
      if (field.tagName === "SELECT") return "Bitte wählen Sie ein Format.";
      return "Bitte füllen Sie dieses Pflichtfeld aus.";
    };
    var setFieldState = function (field, invalid) {
      field.classList.toggle("invalid", invalid);
      if (invalid) field.setAttribute("aria-invalid", "true");
      else field.removeAttribute("aria-invalid");
      if (!field.id) return;
      var checkWrap = field.closest(".check");
      var container = field.closest(".field");
      var errorId = field.id + "-error";
      var msg = document.getElementById(errorId);
      if (invalid) {
        if (!msg) {
          msg = document.createElement("span");
          msg.className = "field-error";
          msg.id = errorId;
          msg.textContent = fieldMessage(field);
          if (checkWrap && !container) checkWrap.parentNode.insertBefore(msg, checkWrap.nextSibling);
          else if (container) container.appendChild(msg);
        }
        field.setAttribute("aria-describedby", errorId);
      } else {
        if (msg) msg.remove();
        field.removeAttribute("aria-describedby");
      }
    };
    form.querySelectorAll("input, select, textarea").forEach(function (field) {
      field.addEventListener("input", function () { setFieldState(field, false); });
      field.addEventListener("change", function () { setFieldState(field, false); });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      feedback.className = "form-feedback";
      var firstInvalid = null;
      form.querySelectorAll("input, select, textarea").forEach(function (field) {
        var invalid = !field.checkValidity();
        setFieldState(field, invalid);
        if (invalid && !firstInvalid) firstInvalid = field;
      });
      if (firstInvalid) {
        feedback.classList.add("err");
        feedback.textContent = "Bitte füllen Sie alle Pflichtfelder aus und akzeptieren Sie die Datenschutzerklärung.";
        firstInvalid.focus();
        return;
      }
      var nameField = document.getElementById("f-name");
      var firstName = nameField && nameField.value.trim() ? nameField.value.trim().split(" ")[0] : "";
      feedback.classList.add("ok");
      feedback.textContent = "Vielen Dank" + (firstName ? ", " + firstName : "") + "! Im fertigen Auftritt ginge Ihre Nachricht jetzt an Frau Schulz. In diesem Entwurf wurde nichts übertragen oder gespeichert.";
      form.reset();
      var radio = form.querySelector('input[name="kontaktart"]');
      if (radio) radio.checked = true;
      form.querySelectorAll("input, select, textarea").forEach(function (field) { setFieldState(field, false); });
    });
  }

  // Mobile-Aufklapper (Runde 5)
  document.querySelectorAll(".m-toggle").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var target = null;
      var parentSel = btn.getAttribute("data-toggle-parent");
      if (parentSel) {
        target = btn.closest("." + parentSel);
      } else if (btn.getAttribute("data-toggle")) {
        target = document.getElementById(btn.getAttribute("data-toggle"));
      }
      if (!target) return;
      var open = !target.classList.contains("is-open");
      target.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      var closed = btn.getAttribute("data-label-closed");
      var opened = btn.getAttribute("data-label-open");
      if (open && opened) btn.textContent = opened;
      else if (!open && closed) btn.textContent = closed;
    });
  });

  // Mobile-Karussells (CSS Scroll-Snap + Pfeile)
  document.querySelectorAll(".m-carousel-nav").forEach(function (nav) {
    var car = document.getElementById(nav.getAttribute("data-carousel"));
    if (!car) return;
    var slides = Array.prototype.slice.call(car.children).filter(function (el) { return el.nodeType === 1; });
    if (slides.length < 2) return;
    var prev = nav.querySelector("[data-carousel-prev]");
    var next = nav.querySelector("[data-carousel-next]");
    var count = nav.querySelector(".m-carousel-count");
    var current = 0;
    var raf = null;
    var step = function () { return slides[1].offsetLeft - slides[0].offsetLeft || car.clientWidth; };
    var update = function () {
      var st = step();
      if (!st) return;
      var idx = Math.round(car.scrollLeft / st);
      idx = Math.max(0, Math.min(slides.length - 1, idx));
      current = idx;
      if (count) count.textContent = (idx + 1) + " / " + slides.length;
      if (prev) prev.disabled = idx === 0;
      if (next) next.disabled = idx === slides.length - 1;
    };
    var go = function (i) {
      current = Math.max(0, Math.min(slides.length - 1, i));
      var left = slides[current].offsetLeft - slides[0].offsetLeft;
      car.scrollTo({ left: left, behavior: reduceMotion ? "auto" : "smooth" });
      update();
    };
    if (prev) prev.addEventListener("click", function () { go(current - 1); });
    if (next) next.addEventListener("click", function () { go(current + 1); });
    car.addEventListener("scroll", function () {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function () { raf = null; update(); });
    }, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("load", update);
    update();
  });
})();
