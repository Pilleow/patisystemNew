/* patisystem.pl – zgoda na ciasteczka.
   Kodu Google NIE wklejać do HTML, bo ominąłby zgodę. Wystarczy wpisać identyfikatory poniżej.
   Dopóki ktoś nie kliknie „Zgadzam się”, z serwerów Google nic się nie wczytuje. */
(function () {
  var GOOGLE_ADS = '';          // np. 'AW-123456789'
  var ANALYTICS = '';           // np. 'G-ABC123DEF4' (niekoniecznie; po włączeniu dopisać _ga do polityki prywatności)
  var KONWERSJA_TELEFON = '';   // np. 'AW-123456789/AbCdEfGh' (kliknięcie w numer telefonu)

  var d = document, KLUCZ = 'zgoda-ciasteczka', WAZNOSC = 180 * 864e5; // po 180 dniach pytamy ponownie
  var idy = [GOOGLE_ADS, ANALYTICS].filter(Boolean);
  var podglad = /^(localhost|127\.0\.0\.1|)$/.test(location.hostname) || /[?&]baner\b/.test(location.search);
  var baner = d.getElementById('zgoda'), ustawienia = d.getElementById('zgoda-ustawienia');
  // Na działającej stronie bez identyfikatorów nie ma ciasteczek, więc nie ma o co pytać
  if (!baner || (!idy.length && !podglad)) return;

  var wczytane = false, pamiec = null;
  function odczytaj() {
    try { pamiec = JSON.parse(localStorage.getItem(KLUCZ)) || pamiec; } catch (e) {}
    return pamiec && Date.now() - pamiec.kiedy < WAZNOSC ? pamiec.wybor : null;
  }
  function zapisz(w) {
    pamiec = { wybor: w, kiedy: Date.now() };
    try { localStorage.setItem(KLUCZ, JSON.stringify(pamiec)); } catch (e) {}
  }

  function wlaczGoogle() {
    if (wczytane || !idy.length) return;
    wczytane = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    var pola = ['ad_storage', 'ad_user_data', 'ad_personalization', 'analytics_storage'];
    function stan(x) { return pola.reduce(function (o, p) { o[p] = x; return o; }, {}); }
    window.gtag('consent', 'default', stan('denied'));
    // Prosimy tylko o zgodę na mierzenie reklam, więc personalizacja (remarketing) zostaje wyłączona
    var zgoda = stan('granted'); zgoda.ad_personalization = 'denied';
    window.gtag('consent', 'update', zgoda);
    window.gtag('js', new Date());
    idy.forEach(function (id) { window.gtag('config', id); });
    window.patiKonwersjaTelefon = KONWERSJA_TELEFON;
    var s = d.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(idy[0]);
    d.head.appendChild(s);
  }
  function usunCiasteczka() {
    var h = location.hostname.replace(/^www\./, '');
    d.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (!/^(_ga|_gid|_gat|_gcl)/.test(n)) return;
      ['', '; domain=' + h, '; domain=.' + h].forEach(function (x) { d.cookie = n + '=; Max-Age=0; path=/' + x; });
    });
  }

  d.getElementById('zgoda-tak').addEventListener('click', function () { zapisz('tak'); baner.hidden = true; wlaczGoogle(); });
  d.getElementById('zgoda-nie').addEventListener('click', function () {
    zapisz('nie'); baner.hidden = true; usunCiasteczka();
    if (wczytane) location.reload(); // wycofanie zgody: strona wraca już bez kodu Google
  });
  ustawienia.hidden = false;
  ustawienia.addEventListener('click', function () { baner.hidden = false; d.getElementById('zgoda-tak').focus(); });

  var w = odczytaj();
  if (w === 'tak') wlaczGoogle(); else if (w !== 'nie') baner.hidden = false;
})();
