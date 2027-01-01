/* patisystem.pl – motywy sezonowe (zima, wiosna, lato, upały, jesień).
   Motyw zmienia usługę, która jest podświetlana, i zdanie pod przyciskami na stronie głównej.
   Motyw wybiera się sam według dzisiejszej daty. Podgląd innego: dopisz do adresu ?motyw=zima (wiosna, lato, upaly, jesien, brak).

   Daty wynikają z 30 lat pomiarów (1996–2025, średnia: Nowy Targ, Kraków, Warszawa, Wrocław, Gdańsk):
   zima = średnio najwyżej 2°C, lato = średnio co najmniej 15°C, upały = co najmniej co czwarty dzień ma 25°C lub więcej. */
(function () {
  var OD = [            // [miesiąc i dzień, od którego obowiązuje, motyw]
    [101, 'zima'],
    [311, 'wiosna'],
    [601, 'lato'],
    [621, 'upaly'],
    [901, 'lato'],
    [911, 'jesien'],
    [1121, 'zima']
  ];

  var d = document, html = d.documentElement, NAZWY = ['zima', 'wiosna', 'lato', 'upaly', 'jesien'];
  function zDaty(dzis) {
    var n = (dzis.getMonth() + 1) * 100 + dzis.getDate(), m = OD[0][1];
    OD.forEach(function (o) { if (n >= o[0]) m = o[1]; });
    return m;
  }
  var par = /[?&]motyw=([a-z]+)/.exec(location.search), motyw = par ? par[1] : zDaty(new Date());
  if (NAZWY.indexOf(motyw) < 0) motyw = '';
  if (motyw) html.setAttribute('data-motyw', motyw); // od razu, żeby zdanie sezonu nie doskakiwało przy wczytywaniu

  // Usługa sezonu zapala się dopiero, gdy ktoś zacznie przewijać: OPOZNIENIE ms później i tylko, gdy karta jest na ekranie.
  var OPOZNIENIE = 1500;
  function podswietl(lista, glowna) {
    if (!lista.length) return;
    function zapal(e) { e.classList.add('swieci'); if (!glowna) e.classList.add('spokojnie'); } // na podstronach bez animacji
    function start() {
      window.removeEventListener('scroll', start);
      setTimeout(function () {
        lista.forEach(function (e) {
          if (!e.classList.contains('usluga') || !window.IntersectionObserver) return zapal(e);
          var io = new IntersectionObserver(function (w) { if (w[w.length - 1].isIntersecting) { io.disconnect(); zapal(e); } }, { threshold: .6 });
          io.observe(e);
        });
      }, OPOZNIENIE);
    }
    window.addEventListener('scroll', start, { passive: true });
  }
  if (motyw) d.addEventListener('DOMContentLoaded', function () {
    podswietl(d.querySelectorAll('[data-sezony~="' + motyw + '"]'), !!d.querySelector('.start'));
  });
  window.patiMotywZDaty = zDaty; // do testów
})();
