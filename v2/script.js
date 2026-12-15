/* Kerstin Schulz — v2 · Natur & Bodenständigkeit */
(function () {
  'use strict';

  var desktopQuery = window.matchMedia('(min-width: 1024px)');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var header = document.querySelector('header.site');
  var nav = document.getElementById('main-nav');
  var btn = document.querySelector('.menu-btn');
  var iconOpen = btn ? btn.querySelector('.ic-open') : null;
  var iconClose = btn ? btn.querySelector('.ic-close') : null;

  /* Menü: Vollbild-Overlay auf dem Handy, Fokus bleibt drin */
  function setMenu(open, focus) {
    if (!nav || !btn) return;
    var wasOpen = nav.classList.contains('open');
    nav.classList.toggle('open', open);
    document.documentElement.classList.toggle('menu-open', open);
    document.body.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
    if (iconOpen && iconClose) {
      iconOpen.style.display = open ? 'none' : '';
      iconClose.style.display = open ? '' : 'none';
    }
    if (open && !wasOpen && focus !== false) {
      var first = nav.querySelector('a');
      if (first) first.focus();
    } else if (!open && wasOpen && focus !== false) {
      btn.focus();
    }
  }
  if (btn && nav) {
    btn.addEventListener('click', function () {
      setMenu(!nav.classList.contains('open'));
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false, false);
    });
    document.addEventListener('keydown', function (e) {
      if (!nav.classList.contains('open')) return;
      if (e.key === 'Escape') { setMenu(false); return; }
      if (e.key === 'Tab') {
        var focusables = [btn].concat(Array.prototype.slice.call(nav.querySelectorAll('a, button')));
        var first = focusables[0], last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    var onDesktop = function (e) { if (e.matches) setMenu(false, false); };
    if (desktopQuery.addEventListener) desktopQuery.addEventListener('change', onDesktop);
  }

  /* Header-Schatten nach dem Scrollen */
  function onScroll() {
    if (header) header.classList.toggle('scrolled', window.scrollY > 12);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Dezente Einblendungen */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('visible'); });
  }
  /* Sicherheitsnetz: Was nach 2,5 s im Sichtbereich noch unsichtbar ist, wird direkt eingeblendet. */
  window.setTimeout(function () {
    var vh = window.innerHeight || document.documentElement.clientHeight;
    Array.prototype.forEach.call(items, function (el) {
      if (el.classList.contains('visible')) return;
      var r = el.getBoundingClientRect();
      if (r.top < vh && r.bottom > 0) el.classList.add('visible');
    });
  }, 2500);

  /* Aufklapper: Über mich, Angebotsdetails, Ablauf */
  function setExpanded(toggle, target, open) {
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (target) target.hidden = !open;
    var card = toggle.closest('.offer');
    if (card) card.classList.toggle('is-open', open);
  }
  Array.prototype.forEach.call(document.querySelectorAll('.more-btn, .offer-toggle'), function (toggle) {
    var target = document.getElementById(toggle.getAttribute('aria-controls'));
    if (!target) return;
    if (toggle.classList.contains('steps-more')) {
      /* Ablauf: Sätze werden nur ein-/ausgeblendet, die Liste bleibt stehen */
      toggle.addEventListener('click', function () {
        var open = toggle.getAttribute('aria-expanded') !== 'true';
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        document.getElementById('steps').classList.toggle('show-all', open);
      });
      return;
    }
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') !== 'true';
      if (open && toggle.classList.contains('offer-toggle')) {
        /* Akkordeon: immer nur eine Karte offen */
        Array.prototype.forEach.call(document.querySelectorAll('.offer-toggle[aria-expanded="true"]'), function (other) {
          if (other !== toggle) setExpanded(other, document.getElementById(other.getAttribute('aria-controls')), false);
        });
      }
      setExpanded(toggle, target, open);
    });
  });
  var collapseAll = function () {
    if (!desktopQuery.matches) return;
    Array.prototype.forEach.call(document.querySelectorAll('.offer-toggle[aria-expanded="true"]'), function (t) {
      setExpanded(t, document.getElementById(t.getAttribute('aria-controls')), false);
    });
  };
  if (desktopQuery.addEventListener) desktopQuery.addEventListener('change', collapseAll);

  /* Stimmen: Wisch-Karussell mit Punkten */
  var track = document.getElementById('testi-track');
  var dots = document.querySelectorAll('.testi-dots button');
  if (track && dots.length) {
    var cards = Array.prototype.slice.call(track.querySelectorAll('.testi'));
    var markDot = function (index) {
      Array.prototype.forEach.call(dots, function (d, i) {
        if (i === index) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
      });
    };
    Array.prototype.forEach.call(dots, function (dot, i) {
      dot.addEventListener('click', function () {
        var card = cards[i];
        if (!card) return;
        var pad = parseFloat(getComputedStyle(track).scrollPaddingLeft) || 0;
        var left = card.getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft - pad;
        track.scrollTo({ left: left, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
      });
    });
    track.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      var current = cards.findIndex(function (c) { var r = c.getBoundingClientRect(); return r.left >= -4 && r.left < window.innerWidth * 0.5; });
      if (current < 0) current = 0;
      var next = e.key === 'ArrowRight' ? Math.min(current + 1, cards.length - 1) : Math.max(current - 1, 0);
      if (next !== current) { e.preventDefault(); dots[next].click(); }
    });
    if ('IntersectionObserver' in window) {
      var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) markDot(cards.indexOf(entry.target));
        });
      }, { root: track, threshold: 0.6 });
      cards.forEach(function (c) { spy.observe(c); });
    }
    track.addEventListener('scroll', function () {
      var best = 0, bestDist = Infinity;
      cards.forEach(function (c, i) { var d = Math.abs(c.getBoundingClientRect().left - track.getBoundingClientRect().left - parseFloat(getComputedStyle(track).scrollPaddingLeft || 0)); if (d < bestDist) { bestDist = d; best = i; } });
      markDot(best);
    }, { passive: true });
    var syncTab = function () { if (desktopQuery.matches) track.removeAttribute('tabindex'); else track.setAttribute('tabindex', '0'); };
    syncTab();
    if (desktopQuery.addEventListener) desktopQuery.addEventListener('change', syncTab);
  }

  /* Aktionsleiste: erst nach dem Hero, nicht im Kontakt-Formular, nicht bei offenem Menü */
  var bar = document.getElementById('actionbar');
  var hero = document.querySelector('.hero');
  var contact = document.getElementById('kontakt');
  if (bar && 'IntersectionObserver' in window) {
    var heroVisible = true, contactVisible = false;
    var update = function () {
      bar.classList.toggle('show', !heroVisible && !contactVisible && !document.documentElement.classList.contains('menu-open'));
    };
    new IntersectionObserver(function (entries) {
      heroVisible = entries[0].isIntersecting && entries[0].intersectionRatio > 0.25;
      update();
    }, { threshold: [0, 0.25, 0.5] }).observe(hero);
    new IntersectionObserver(function (entries) {
      contactVisible = entries[0].isIntersecting && entries[0].intersectionRatio > 0.04;
      update();
    }, { threshold: [0, 0.05] }).observe(contact);
    var syncBar = function () {
      if (desktopQuery.matches) bar.classList.remove('show');
      else update();
    };
    if (desktopQuery.addEventListener) desktopQuery.addEventListener('change', syncBar);
    new MutationObserver(function () { update(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  }

  /* Kontaktformular (Entwurf, ohne Versand): Zustände sauber führen */
  var form = document.getElementById('contact-form');
  var ok = document.getElementById('form-ok');
  if (form && ok) {
    var fields = Array.prototype.slice.call(form.querySelectorAll('input[required]'));
    var nameF = form.querySelector('#f-name');
    var mailF = form.querySelector('#f-mail');
    var boxF = form.querySelector('#f-dsgvo');
    var show = function (text, isError) {
      ok.setAttribute('role', isError ? 'alert' : 'status');
      ok.textContent = text;
      ok.classList.add('show');
      ok.classList.toggle('err', !!isError);
    };
    var clearMark = function (f) {
      f.removeAttribute('aria-invalid');
      f.removeAttribute('aria-errormessage');
    };
    fields.forEach(function (f) {
      f.addEventListener('input', function () { clearMark(f); });
      f.addEventListener('change', function () { clearMark(f); });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var problems = [];
      var first = null;
      fields.forEach(function (f) {
        if (f.validity.valid) { clearMark(f); return; }
        f.setAttribute('aria-invalid', 'true');
        f.setAttribute('aria-errormessage', 'form-ok');
        if (!first) first = f;
        if (f === mailF && f.value.trim() && f.validity.typeMismatch) problems.push('eine gültige E-Mail-Adresse');
        else if (f === nameF) problems.push('deinen Namen');
        else if (f === mailF) problems.push('deine E-Mail-Adresse');
        else problems.push('das Einverständnis mit der Datenschutzerklärung');
      });
      if (first) {
        var list = problems.length > 1 ? problems.slice(0, -1).join(', ') + ' und ' + problems[problems.length - 1] : problems[0];
        show('Bitte prüfe noch ' + list + '.', true);
        first.focus();
        return;
      }
      var first_ = nameF.value.trim().split(/\s+/)[0];
      show('Danke' + (first_ ? ', ' + first_ : '') + '! Im fertigen Auftritt würde deine Nachricht jetzt an mich gehen. In diesem Entwurf wurde nichts übertragen.', false);
      form.querySelector('button[type="submit"]').disabled = true;
      ok.focus({ preventScroll: false });
    });
  }

  /* Jahr im Footer */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
