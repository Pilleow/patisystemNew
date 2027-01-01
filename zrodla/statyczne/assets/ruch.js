/* patisystem.pl – animacje przy przewijaniu: zdjęcia się odsłaniają, teksty podjeżdżają, liczby się naliczają.
   Działają tylko z klasą „ruch” na <html> (dostep.js). Bez tego skryptu cała treść jest po prostu widoczna.
   Numer telefonu i formularz celowo się nie animują. */
(function () {
  var d = document, html = d.documentElement;
  if (!window.IntersectionObserver) return;
  var ma = function () { return html.classList.contains('ruch'); };
  var ZDJECIA = '.duo .foto,.wawel .foto,.usluga .kadr,.galeria figure',
      TEKSTY = '.sekcja h2,.duo p,.duo .liczby,.duo .akcje,.wawel p,.wawel .btn,.usluga>div:last-child,.zakres li,.lista>*,.marki img,.marki+p,.pytania details,.linki .btn',
      KROKI = '.kroki li', CZAS = 2800;

  // To, co już widać po wejściu, zostaje na miejscu. Ukrywamy tylko elementy poniżej ekranu.
  function przygotuj(sel, klasa) {
    d.querySelectorAll(sel).forEach(function (e) {
      if (e.closest('.zapytaj,.dokument') || e.getBoundingClientRect().top < window.innerHeight) return;
      e.classList.add('czeka', klasa); io.observe(e);
    });
  }
  function sprzatnij(e) { e.classList.remove('czeka', 'widac', 'w-zdjecie', 'w-tekst', 'w-krok'); e.style.removeProperty('--i'); }
  // Górny margines jest ogromny, żeby po skoku w dół strony wszystko powyżej też było odsłonięte
  var io = new IntersectionObserver(function (w) {
    var nr = {}; // osobna kolejność dla zdjęć, tekstów i kroków; to, co już minęliśmy, nie opóźnia reszty
    w.filter(function (x) { return x.isIntersecting; }).forEach(function (x) {
      var e = x.target, k = /w-\w+/.exec(e.className)[0], minelo = x.boundingClientRect.bottom < 0; io.unobserve(e);
      if (!minelo) nr[k] = (nr[k] || 0) + 1;
      e.style.setProperty('--i', minelo ? 0 : Math.min(nr[k] - 1, 8)); e.classList.add('widac');
      setTimeout(function () { sprzatnij(e); }, CZAS);
    });
  }, { rootMargin: '100000px 0px -7% 0px' });

  // Liczby. Czytnik ekranu cały czas dostaje prawdziwą wartość.
  var wToku = [];
  function licz(e) {
    var tekst = e.textContent, m = /\d[\d\s\u00a0]*\d|\d/.exec(tekst); if (!m) return;
    var cel = +m[0].replace(/\D/g, ''), krok = cel > 1e5 ? 1e4 : 1, t0 = 0;
    var html0 = e.innerHTML, widok = d.createElement('span'), prawda = d.createElement('span');
    e.style.minWidth = Math.ceil(e.getBoundingClientRect().width) + 'px';
    widok.setAttribute('aria-hidden', 'true'); prawda.className = 'tylko-czytnik'; prawda.textContent = tekst;
    e.textContent = ''; e.append(widok, prawda);
    var z = { stop: function () { cancelAnimationFrame(z.r); e.innerHTML = html0; e.style.minWidth = ''; wToku.splice(wToku.indexOf(z), 1); } };
    wToku.push(z);
    function klatka(t) {
      t0 = t0 || t; var p = Math.min((t - t0) / 1500, 1), n = Math.round(cel * (1 - Math.pow(1 - p, 4)) / krok) * krok;
      widok.textContent = tekst.replace(m[0], String(n).replace(/\B(?=(\d{3})+$)/g, '\u00a0'));
      if (p < 1) z.r = requestAnimationFrame(klatka); else z.stop();
    }
    klatka(performance.now());
  }
  var ioL = new IntersectionObserver(function (w) {
    w.forEach(function (x) { if (x.isIntersecting) { ioL.unobserve(x.target); if (ma()) licz(x.target); } });
  }, { threshold: .6 });

  if (ma()) { przygotuj(ZDJECIA, 'w-zdjecie'); przygotuj(TEKSTY, 'w-tekst'); przygotuj(KROKI, 'w-krok'); }
  d.querySelectorAll('.pas b,.liczby dd').forEach(function (e) { ioL.observe(e); });

  // Wyłączenie animacji w trakcie: wszystko od razu na swoim miejscu
  d.addEventListener('pati:ruch', function () {
    if (ma()) return;
    wToku.slice().forEach(function (z) { z.stop(); });
    d.querySelectorAll('.czeka').forEach(function (e) { io.unobserve(e); sprzatnij(e); });
  });
})();
