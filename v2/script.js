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
    document.body.classList.toggle('menu-open', open);
    document.documentElement.classList.toggle('menu-open', open);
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
  /* Sicherheitsnetz: Falls ein Element im Sichtbereich nach 2,5 s noch unsichtbar ist
     (z. B. Beobachter feuert nicht), wird es ohne Umweg eingeblendet. */
  window.setTimeout(function () {
    var vh = window.innerHeight || document.documentElement.clientHeight;
    Array.prototype.forEach.call(items, function (el) {
      if (el.classList.contains('visible')) return;
      var r = el.getBoundingClientRect();
      if (r.top < vh && r.bottom > 0) el.classList.add('visible');
    });
  }, 2500);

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
