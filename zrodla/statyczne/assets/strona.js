/* patisystem.pl – menu, formularz i mierzenie kliknięć. Bez bibliotek. */
(function () {
  var d = document;

  // Podgląd z dysku (bez serwera): linki do folderów muszą wskazywać index.html
  if (location.protocol === 'file:') {
    d.querySelectorAll('a[href]').forEach(function (a) {
      var h = a.getAttribute('href');
      if (/^(\.|[a-z-]+\/)/.test(h) && !/^[a-z]+:/.test(h)) a.setAttribute('href', h.replace(/\/(#.*)?$/, '/index.html$1'));
    });
  }

  // Menu na telefonie
  var btn = d.querySelector('.menu-btn'), menu = d.getElementById('menu');
  function ustaw(o) { menu.classList.toggle('otwarte', o); btn.setAttribute('aria-expanded', o); }
  btn.addEventListener('click', function () { ustaw(!menu.classList.contains('otwarte')); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) ustaw(false); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.classList.contains('otwarte')) { ustaw(false); btn.focus(); } });

  // Zdarzenia dla Google Ads / Analytics. Działają dopiero po zgodzie użytkownika (zgoda.js)
  function zdarzenie(n) {
    if (!window.gtag) return;
    window.gtag('event', n, { strona: location.pathname });
    if (n === 'klik_telefon' && window.patiKonwersjaTelefon) window.gtag('event', 'conversion', { send_to: window.patiKonwersjaTelefon });
  }
  d.addEventListener('click', function (e) {
    var a = e.target.closest('a[href]'); if (!a) return;
    var h = a.getAttribute('href');
    if (h.indexOf('tel:') === 0) zdarzenie('klik_telefon');
    else if (h.indexOf('sms:') === 0) zdarzenie('klik_sms');
    else if (h.indexOf('mailto:') === 0) zdarzenie('klik_email');
  });

  // Układanie wiadomości z zaznaczonych odpowiedzi
  var f = d.getElementById('zapytanie'); if (!f) return;
  var sms = d.getElementById('sms'), mail = d.getElementById('mail'), kop = d.getElementById('kopiuj'), uwaga = d.getElementById('uwaga');
  function wart(n) { var x = f.elements[n]; return ((x && x.value) || '').trim(); }
  function tresc() {
    var miejsce = [wart('miejsce'), wart('miejscowosc')].filter(Boolean).join(', '), opis = wart('opis');
    var t = 'Dzień dobry, piszę ze strony patisystem.pl.';
    if (wart('temat')) t += ' Temat: ' + wart('temat') + '.';
    if (miejsce) t += ' Miejsce: ' + miejsce + '.';
    if (opis) t += ' ' + opis + (/[.!?]$/.test(opis) ? '' : '.');
    return t + ' Proszę o kontakt.';
  }
  function odswiez() {
    var t = tresc();
    sms.href = 'sms:+48600270771?body=' + encodeURIComponent(t);
    mail.href = 'mailto:info@patisystem.pl?subject=' + encodeURIComponent('Zapytanie ze strony' + (wart('temat') ? ': ' + wart('temat') : '')) + '&body=' + encodeURIComponent(t);
  }
  f.addEventListener('input', odswiez);
  f.addEventListener('submit', function (e) { e.preventDefault(); });
  kop.addEventListener('click', function () {
    var ok = function () { uwaga.textContent = 'Skopiowane. Wklej treść w swojej poczcie i wyślij na info@patisystem.pl.'; zdarzenie('kopiuj_tresc'); };
    var zle = function () { uwaga.textContent = 'Nie udało się skopiować. Zadzwoń: 600 270 771 albo napisz na info@patisystem.pl.'; };
    if (navigator.clipboard) navigator.clipboard.writeText(tresc()).then(ok, zle); else zle();
  });
  odswiez();
})();
