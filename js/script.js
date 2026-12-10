/* ==========================================================
   STUDIO MEDICO – interazioni della pagina
   Creato da Alessandro Rizzoli
   © 2026 Alessandro Rizzoli – Tutti i diritti riservati
   ========================================================== */
(function () {
  'use strict';

  var header = document.getElementById('topbar');
  var nav = document.querySelector('.nav');
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav__link'));
  var indicator = document.querySelector('.nav__indicator');
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasIO = 'IntersectionObserver' in window;

  var sections = links
    .map(function (a) { return document.getElementById(a.getAttribute('data-section')); })
    .filter(Boolean);
  var visible = {};
  var lockSpyUntil = 0;
  var wasAtBottom = false;

  /* Anno corrente nel piè di pagina */
  var anno = document.getElementById('anno');
  if (anno) anno.textContent = String(new Date().getFullYear());

  /* ---------- Voce di menu attiva ---------- */
  function setActive(id) {
    links.forEach(function (a) {
      if (id && a.getAttribute('data-section') === id) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
    moveIndicator();
  }

  function moveIndicator() {
    if (!indicator || !nav) return;
    var label = nav.querySelector('[aria-current="true"] .nav__label');
    if (!label || window.getComputedStyle(indicator).display === 'none') {
      nav.style.setProperty('--ind-o', '0');
      return;
    }
    nav.style.setProperty('--ind-x', label.offsetLeft + 'px');
    nav.style.setProperty('--ind-w', label.offsetWidth + 'px');
    nav.style.setProperty('--ind-o', '1');
  }

  function atBottom() {
    return window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
  }

  function refreshActive() {
    if (Date.now() < lockSpyUntil || !sections.length) return;
    var current = null;
    if (atBottom()) current = sections[sections.length - 1].id;
    else sections.forEach(function (s) { if (visible[s.id]) current = s.id; });
    setActive(current);
  }

  if (hasIO && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { visible[entry.target.id] = entry.isIntersecting; });
      refreshActive();
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
  }

  links.forEach(function (a) {
    a.addEventListener('click', function () {
      setActive(a.getAttribute('data-section'));
      lockSpyUntil = Date.now() + 1000;
      setTimeout(refreshActive, 1050);
    });
  });

  /* ---------- Intestazione: sfondo quando si scorre ---------- */
  function onScroll() {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
    var bottom = atBottom();
    if (bottom !== wasAtBottom) { wasAtBottom = bottom; refreshActive(); }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', moveIndicator);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveIndicator);
  onScroll();

  /* ---------- Comparsa graduale degli elementi ---------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (hasIO && !reduceMotion) {
    var revealer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach(function (el) { revealer.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Logo piccolo nell'intestazione dopo quello grande ---------- */
  var emblem = document.getElementById('emblema');
  if (emblem && hasIO) {
    new IntersectionObserver(function (entries) {
      header.classList.toggle('show-brand', !entries[0].isIntersecting);
    }, { rootMargin: '-64px 0px 0px 0px' }).observe(emblem);
  } else {
    header.classList.add('show-brand');
  }

  /* ---------- Avviso a scomparsa ---------- */
  var toastEl = document.getElementById('toast');
  var toastTimer;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-visible'); }, 4200);
  }

  /* ---------- Pulsante "Prenota qui" ---------- */
  // Se il link di MioDottore non è ancora stato inserito, mostra un avviso invece di una pagina di errore.
  var prenota = document.getElementById('prenota-qui');
  if (prenota) {
    prenota.addEventListener('click', function (ev) {
      if (!/^https:\/\//i.test(prenota.getAttribute('href') || '')) {
        ev.preventDefault();
        showToast('La prenotazione online non è ancora collegata. Riprova più tardi.');
      }
    });
  }

  /* ---------- Informativa privacy ---------- */
  var dialog = document.getElementById('privacy');

  function openPrivacy() {
    if (!dialog) return;
    if (typeof dialog.showModal === 'function') { if (!dialog.open) dialog.showModal(); }
    else dialog.setAttribute('open', '');
  }

  function closePrivacy() {
    if (!dialog) return;
    if (typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
  }

  document.addEventListener('click', function (ev) {
    var target = ev.target;
    if (!target || !target.closest) return;
    if (target.closest('[data-open-privacy]')) { ev.preventDefault(); openPrivacy(); return; }
    if (target.closest('[data-close-privacy]')) closePrivacy();
  });

  if (dialog) {
    // clic sullo sfondo scuro: chiude
    dialog.addEventListener('click', function (ev) { if (ev.target === dialog) closePrivacy(); });
    dialog.addEventListener('close', function () {
      if (location.hash === '#privacy' && window.history && history.replaceState) {
        history.replaceState(null, '', location.pathname + location.search);
      }
    });
  }

  // link diretto (es. dal modulo di prenotazione): https://www.tuosito.it/#privacy
  if (location.hash === '#privacy') openPrivacy();
  window.addEventListener('hashchange', function () { if (location.hash === '#privacy') openPrivacy(); });
})();
