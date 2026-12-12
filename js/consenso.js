/* ==========================================================
   STUDIO MEDICO – consenso ai cookie
   Creato da Alessandro Rizzoli
   © 2026 Alessandro Rizzoli – Tutti i diritti riservati

   Banner per il consenso ai cookie non tecnici, costruito
   secondo le Linee guida cookie del Garante privacy (10/6/2021):
   - la X chiude il banner SENZA dare il consenso: resta tutto
     disattivato e la scelta viene ricordata;
   - "Rifiuta" e "Accetta tutti" hanno la stessa evidenza;
   - "Personalizza" permette di scegliere servizio per servizio,
     con le caselle non spuntate in partenza;
   - la scelta vale 6 mesi, poi il banner viene riproposto;
   - il link "Preferenze cookie" in fondo alla pagina riapre le scelte.

   OGGI IL SITO NON USA COOKIE: l'elenco CATEGORIE_IN_USO è vuoto,
   quindi non c'è nessun consenso da chiedere. Al suo posto compare
   un semplice avviso informativo, senza nulla da accettare, che si
   chiude con la X (MOSTRA_AVVISO_SENZA_COOKIE).
   Per aggiungere per esempio una mappa di Google: LEGGIMI.md,
   sezione "Banner dei cookie".
   ========================================================== */
(function () {
  'use strict';

  /* ---------- Impostazioni ---------- */

  // Categorie che il sito usa davvero, per esempio ['mappe'].
  // Vuoto = nessun cookie non tecnico = nessun banner.
  var CATEGORIE_IN_USO = [];

  // Testi delle categorie: nel banner compaiono solo quelle in uso.
  var CATEGORIE = {
    mappe: {
      nome: 'Mappe',
      testo: 'la mappa interattiva di Google Maps, che può installare cookie di Google'
    },
    video: {
      nome: 'Video',
      testo: 'i video di YouTube incorporati nelle pagine, che possono installare cookie di Google'
    },
    statistiche: {
      nome: 'Statistiche',
      testo: 'gli strumenti che misurano le visite al sito'
    }
  };

  var VERSIONE = 1;          // aumentarla se cambiano in modo rilevante i servizi: il banner verrà riproposto
  var DURATA_GIORNI = 182;   // dopo circa 6 mesi la scelta scade e il banner ricompare
  var CHIAVE = 'consenso-cookie';
  var INFORMATIVA = 'privacy.html#cookie';

  // Avviso informativo quando il sito non usa cookie: si chiude con la X e
  // non ricompare per DURATA_GIORNI. Con false non compare nulla: in quel caso
  // va aggiornata anche l'informativa (privacy.html, punto 7).
  var MOSTRA_AVVISO_SENZA_COOKIE = true;
  var CHIAVE_AVVISO = 'avviso-cookie-chiuso';

  /* ---------- Che cosa richiede il consenso in questa pagina ---------- */
  // Elementi bloccati finché non c'è il consenso, per esempio:
  //   <iframe data-consenso="mappe" data-src="https://www.google.com/maps/embed?..." title="Mappa"></iframe>
  //   <script type="text/plain" data-consenso="statistiche" data-src="https://..."></script>
  var bloccati = Array.prototype.slice.call(document.querySelectorAll('[data-consenso]'));

  var inUso = CATEGORIE_IN_USO.slice();
  bloccati.forEach(function (el) {
    var c = el.getAttribute('data-consenso');
    // anche se qualcuno dimentica di aggiornare l'elenco, il contenuto resta bloccato
    if (c && inUso.indexOf(c) === -1) inUso.push(c);
  });

  // Nessun cookie non tecnico: nessun consenso da chiedere, al massimo l'avviso informativo.
  if (!inUso.length) {
    if (MOSTRA_AVVISO_SENZA_COOKIE) avvisoInformativo();
    return;
  }
  try { window.localStorage.removeItem(CHIAVE_AVVISO); } catch (e) { /* non serve più */ }

  /* ---------- Avviso informativo (nessun cookie, niente da accettare) ---------- */
  function avvisoInformativo() {
    try {
      var chiuso = JSON.parse(window.localStorage.getItem(CHIAVE_AVVISO));
      if (chiuso && chiuso.v === VERSIONE && typeof chiuso.t === 'number' &&
          Date.now() - chiuso.t <= DURATA_GIORNI * 864e5) return;
    } catch (e) { /* memoria non disponibile: l'avviso compare */ }

    var avviso = document.createElement('section');
    avviso.className = 'consenso consenso--avviso';
    avviso.id = 'consenso';
    avviso.setAttribute('role', 'region');
    avviso.setAttribute('aria-labelledby', 'consenso-titolo');
    avviso.innerHTML =
      '<button class="consenso__chiudi" type="button" aria-label="Chiudi l\'avviso" title="Chiudi l\'avviso">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>' +
      '</button>' +
      '<h2 class="consenso__titolo" id="consenso-titolo">Niente cookie su questo sito</h2>' +
      '<div class="consenso__testo">' +
        '<p>Il sito non usa cookie né strumenti di tracciamento, quindi non c\'è nulla da accettare. ' +
        'Puoi chiudere questo avviso con la X. <a href="' + INFORMATIVA + '">Informativa privacy e cookie</a></p>' +
      '</div>';

    function chiudi() {
      // si ricorda solo che l'avviso è stato chiuso (strumento tecnico, resta nel browser)
      try { window.localStorage.setItem(CHIAVE_AVVISO, JSON.stringify({ v: VERSIONE, t: Date.now() })); } catch (e) { /* pazienza */ }
      if (avviso.parentNode) avviso.parentNode.removeChild(avviso);
    }
    avviso.querySelector('.consenso__chiudi').addEventListener('click', chiudi);
    avviso.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') { ev.preventDefault(); chiudi(); }
    });
    document.body.insertBefore(avviso, document.body.firstChild);
  }

  function info(c) {
    return CATEGORIE[c] || { nome: c, testo: 'contenuti di servizi esterni (' + c + ')' };
  }

  function testoSicuro(s) {
    return String(s).replace(/[&<>"]/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch];
    });
  }

  function maiuscola(s) {
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  // "Se accetti, carica anche la mappa…" oppure, con più servizi, "…anche: la mappa…; i video…"
  function elenco(parti) {
    return parti.length < 2 ? ' ' + parti.join('') : ': ' + parti.join('; ');
  }

  /* ---------- Memoria della scelta (strumento tecnico, non serve consenso) ---------- */
  function leggi() {
    try {
      var s = JSON.parse(window.localStorage.getItem(CHIAVE));
      if (!s || s.v !== VERSIONE || typeof s.t !== 'number' || !s.scelte) return null;
      if (Date.now() - s.t > DURATA_GIORNI * 864e5) return null;
      for (var i = 0; i < inUso.length; i++) {
        if (typeof s.scelte[inUso[i]] !== 'boolean') return null; // servizio nuovo: si chiede di nuovo
      }
      return s.scelte;
    } catch (e) {
      return null;
    }
  }

  function salva(scelte) {
    try {
      window.localStorage.setItem(CHIAVE, JSON.stringify({ v: VERSIONE, t: Date.now(), scelte: scelte }));
    } catch (e) { /* memoria non disponibile: il banner verrà riproposto */ }
  }

  function tutte(valore) {
    var s = {};
    inUso.forEach(function (c) { s[c] = valore; });
    return s;
  }

  /* ---------- Attivare o bloccare i contenuti ---------- */
  function attiva(el) {
    if (el.getAttribute('data-consenso-attivo')) return;
    el.setAttribute('data-consenso-attivo', '1');

    if (el.tagName === 'SCRIPT') {
      var s = document.createElement('script');
      Array.prototype.forEach.call(el.attributes, function (a) {
        if (a.name === 'type' || a.name === 'data-src' || a.name.indexOf('data-consenso') === 0) return;
        s.setAttribute(a.name, a.value);
      });
      if (el.getAttribute('data-src')) s.src = el.getAttribute('data-src');
      else s.text = el.text;
      el.parentNode.insertBefore(s, el.nextSibling);
      return;
    }

    var segnaposto = el.previousElementSibling;
    if (segnaposto && segnaposto.classList.contains('consenso-segnaposto')) segnaposto.parentNode.removeChild(segnaposto);
    if (el.getAttribute('data-src')) el.setAttribute('src', el.getAttribute('data-src'));
    el.hidden = false;
  }

  function blocca(el) {
    if (el.tagName === 'SCRIPT') return;
    el.hidden = true;
    var prima = el.previousElementSibling;
    if (prima && prima.classList.contains('consenso-segnaposto')) return;

    var c = el.getAttribute('data-consenso');
    var nome = info(c).nome.toLowerCase();
    var box = document.createElement('div');
    box.className = 'consenso-segnaposto';

    var p = document.createElement('p');
    p.textContent = 'Questo contenuto (' + nome + ') si carica solo con il tuo consenso.';
    box.appendChild(p);

    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn btn--ghost';
    b.textContent = 'Attiva ' + nome;
    b.addEventListener('click', function () {
      var s = leggi() || tutte(false);
      s[c] = true;
      conferma(s);
    });
    box.appendChild(b);

    // link facoltativo che apre il servizio in una nuova scheda (es. "Apri in Google Maps")
    var alt = el.getAttribute('data-alternativa');
    if (alt) {
      var a = document.createElement('a');
      a.href = alt;
      a.target = '_blank';
      a.rel = 'noopener';
      a.textContent = el.getAttribute('data-alternativa-testo') || 'Apri in una nuova scheda';
      box.appendChild(a);
    }
    el.parentNode.insertBefore(box, el);
  }

  function applica(scelte) {
    bloccati.forEach(function (el) {
      if (scelte[el.getAttribute('data-consenso')]) attiva(el);
      else blocca(el);
    });
  }

  /* ---------- Il banner ---------- */
  var banner = document.createElement('section');
  banner.className = 'consenso';
  banner.id = 'consenso';
  banner.hidden = true;
  banner.setAttribute('role', 'dialog');
  banner.setAttribute('aria-modal', 'false');
  banner.setAttribute('aria-labelledby', 'consenso-titolo');
  banner.setAttribute('aria-describedby', 'consenso-testo');

  var voci = inUso.map(function (c) {
    return '<label class="consenso__voce">' +
      '<input type="checkbox" name="' + testoSicuro(c) + '">' +
      '<span><strong>' + testoSicuro(info(c).nome) + '</strong><br>' + testoSicuro(maiuscola(info(c).testo)) + '.</span>' +
      '</label>';
  }).join('');

  banner.innerHTML =
    '<button class="consenso__chiudi" type="button" data-azione="chiudi">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>' +
    '</button>' +
    '<h2 class="consenso__titolo" id="consenso-titolo" tabindex="-1">Cookie e contenuti esterni</h2>' +
    '<div class="consenso__testo" id="consenso-testo">' +
      '<p>Senza il tuo consenso il sito usa solo strumenti tecnici, necessari al suo funzionamento. ' +
      'Se accetti, carica anche' + testoSicuro(elenco(inUso.map(function (c) { return info(c).testo; }))) + '.</p>' +
      '<p>Chiudendo questo avviso con la X continui a navigare senza accettare. ' +
      'Puoi cambiare scelta in ogni momento da “Preferenze cookie” in fondo alla pagina. ' +
      '<a href="' + INFORMATIVA + '">Informativa privacy e cookie</a></p>' +
    '</div>' +
    '<div class="consenso__pannello" id="consenso-pannello" hidden>' +
      '<p class="consenso__fisso"><strong>Strumenti tecnici</strong> · sempre attivi: fanno funzionare il sito e ricordano la tua scelta.</p>' +
      voci +
      '<button type="button" class="btn btn--ghost consenso__salva" data-azione="salva">Salva le scelte</button>' +
    '</div>' +
    '<div class="consenso__azioni">' +
      '<button type="button" class="btn btn--primary" data-azione="rifiuta">Rifiuta</button>' +
      '<button type="button" class="btn btn--primary" data-azione="accetta">Accetta tutti</button>' +
    '</div>' +
    '<button type="button" class="consenso__personalizza" data-azione="personalizza" aria-expanded="false" aria-controls="consenso-pannello">Personalizza</button>';

  var pannello = banner.querySelector('#consenso-pannello');
  var personalizza = banner.querySelector('[data-azione="personalizza"]');
  var chiudi = banner.querySelector('[data-azione="chiudi"]');
  var riaperto = false; // true se aperto da "Preferenze cookie" con una scelta già fatta

  function apriPannello(aperto) {
    pannello.hidden = !aperto;
    personalizza.setAttribute('aria-expanded', aperto ? 'true' : 'false');
    personalizza.textContent = aperto ? 'Nascondi le opzioni' : 'Personalizza';
  }

  function mostra(daPreferenze) {
    var scelte = leggi();
    riaperto = !!(daPreferenze && scelte);
    inUso.forEach(function (c) {
      var box = banner.querySelector('input[name="' + c + '"]');
      if (box) box.checked = !!(scelte && scelte[c]);
    });
    var etichetta = riaperto ? 'Chiudi senza modificare le scelte' : 'Chiudi e continua senza accettare';
    chiudi.setAttribute('aria-label', etichetta);
    chiudi.setAttribute('title', etichetta);
    apriPannello(!!daPreferenze);
    banner.hidden = false;
    if (daPreferenze) banner.querySelector('#consenso-titolo').focus();
  }

  function nascondi() {
    banner.hidden = true;
  }

  function conferma(scelte) {
    var prima = leggi();
    var nuove = {};
    if (prima) for (var k in prima) if (Object.prototype.hasOwnProperty.call(prima, k)) nuove[k] = prima[k];
    for (var c in scelte) if (Object.prototype.hasOwnProperty.call(scelte, c)) nuove[c] = scelte[c];
    salva(nuove);
    nascondi();
    // consenso revocato per qualcosa già caricato: si ricarica la pagina per scaricarlo
    var revocato = prima && inUso.some(function (cat) { return prima[cat] && !nuove[cat]; });
    if (revocato) { window.location.reload(); return; }
    applica(nuove);
  }

  function chiudiConX() {
    if (riaperto) nascondi();          // dalle preferenze: si chiude senza cambiare nulla
    else conferma(tutte(false));       // primo avviso: la X equivale a non dare il consenso
  }

  banner.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-azione]');
    if (!b) return;
    var azione = b.getAttribute('data-azione');
    if (azione === 'chiudi') chiudiConX();
    else if (azione === 'rifiuta') conferma(tutte(false));
    else if (azione === 'accetta') conferma(tutte(true));
    else if (azione === 'personalizza') apriPannello(pannello.hidden);
    else if (azione === 'salva') {
      var s = {};
      inUso.forEach(function (c) {
        var box = banner.querySelector('input[name="' + c + '"]');
        s[c] = !!(box && box.checked);
      });
      conferma(s);
    }
  });

  banner.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') { ev.preventDefault(); chiudiConX(); }
  });

  // il banner è il primo elemento della pagina: con la tastiera si raggiunge subito
  document.body.insertBefore(banner, document.body.firstChild);

  /* ---------- "Preferenze cookie" in fondo alla pagina ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('[data-preferenze-cookie]'), function (el) {
    el.hidden = false;
  });
  document.addEventListener('click', function (ev) {
    var link = ev.target.closest && ev.target.closest('a[href="#preferenze-cookie"]');
    if (!link) return;
    ev.preventDefault();
    mostra(true);
  });

  /* ---------- Avvio ---------- */
  var scelte = leggi();
  if (scelte) {
    applica(scelte);
  } else {
    applica(tutte(false));   // finché non scegli, resta tutto bloccato (non viene salvato nulla)
    mostra(false);
  }
})();
