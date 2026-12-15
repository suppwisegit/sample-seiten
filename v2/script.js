/* Kerstin Schulz — v2 · Natur & Bodenständigkeit */
(function () {
  'use strict';

  var header = document.querySelector('header.site');
  var nav = document.getElementById('main-nav');
  var btn = document.querySelector('.menu-btn');
  var iconOpen = btn ? btn.querySelector('.ic-open') : null;
  var iconClose = btn ? btn.querySelector('.ic-close') : null;

  /* Mobile-Menü */
  function setMenu(open) {
    if (!nav || !btn) return;
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
    if (iconOpen && iconClose) {
      iconOpen.style.display = open ? 'none' : '';
      iconClose.style.display = open ? '' : 'none';
    }
  }
  if (btn && nav) {
    btn.addEventListener('click', function () {
      setMenu(!nav.classList.contains('open'));
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        setMenu(false);
        btn.focus();
      }
    });
    document.addEventListener('click', function (e) {
      if (nav.classList.contains('open') && !e.target.closest('header.site')) setMenu(false);
    });
    window.matchMedia('(min-width: 921px)').addEventListener('change', function (e) {
      if (e.matches) setMenu(false);
    });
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

  /* Kontaktformular (Entwurf, ohne Versand): Zustände sauber führen */
  var form = document.getElementById('contact-form');
  var ok = document.getElementById('form-ok');
  if (form && ok) {
    var fields = Array.prototype.slice.call(form.querySelectorAll('input[required]'));
    var show = function (text, isError) {
      ok.textContent = text;
      ok.classList.add('show');
      ok.classList.toggle('err', !!isError);
    };
    fields.forEach(function (f) {
      f.addEventListener('input', function () {
        if (f.getAttribute('aria-invalid')) f.removeAttribute('aria-invalid');
      });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var missing = fields.filter(function (f) { return !f.validity.valid; });
      if (missing.length) {
        missing.forEach(function (f) { f.setAttribute('aria-invalid', 'true'); });
        show('Bitte fülle noch Name, E-Mail-Adresse und das Einverständnis aus.', true);
        missing[0].focus();
        return;
      }
      var first = form.querySelector('#f-name').value.trim().split(/\s+/)[0];
      show('Danke' + (first ? ', ' + first : '') + '! Im fertigen Auftritt würde deine Nachricht jetzt an mich gehen. In diesem Entwurf wurde nichts übertragen.', false);
      form.querySelector('button[type="submit"]').disabled = true;
      ok.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  /* Jahr im Footer */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
