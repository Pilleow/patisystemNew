/* patisystem.pl – ułatwienia dostępu: wielkość tekstu, animacje, kontrast, linki, odstępy.
   Wczytuje się w <head>, żeby ustawienia działały od pierwszej chwili. Wybór zostaje w pamięci przeglądarki.
   Klasa „ruch” na <html> włącza wszystkie animacje na stronie. Bez niej nic się nie rusza. */
(function () {
  var d = document, html = d.documentElement, KLUCZ = 'ulatwienia-dostepu';
  function system(q) { return !!window.matchMedia && window.matchMedia(q).matches; }
  // Na start słuchamy ustawień telefonu lub komputera
  function domyslne() { return { tekst: '100', ruch: !system('(prefers-reduced-motion: reduce)'), kontrast: system('(prefers-contrast: more)'), podkreslone: false, odstepy: false }; }
  var wybor = {};
  function wczytaj() { try { wybor = JSON.parse(localStorage.getItem(KLUCZ)) || {}; } catch (e) {} }
  function zapisz() {
    try { if (Object.keys(wybor).length) localStorage.setItem(KLUCZ, JSON.stringify(wybor)); else localStorage.removeItem(KLUCZ); } catch (e) {}
  }
  function stan() { var s = domyslne(); Object.keys(s).forEach(function (k) { if (k in wybor) s[k] = wybor[k]; }); return s; }
  var PRZELACZNIKI = ['ruch', 'kontrast', 'podkreslone', 'odstepy'], panel, btn;

  function zastosuj() {
    var s = stan();
    PRZELACZNIKI.forEach(function (k) { html.classList.toggle(k, !!s[k]); });
    if (/^(115|130|150)$/.test(s.tekst)) html.setAttribute('data-tekst', s.tekst); else html.removeAttribute('data-tekst');
    if (panel) {
      PRZELACZNIKI.forEach(function (k) { panel.querySelector('[name=' + k + ']').checked = !!s[k]; });
      panel.querySelectorAll('[name=tekst]').forEach(function (r) { r.checked = r.value === s.tekst; });
    }
    d.dispatchEvent(new Event('pati:ruch'));
  }
  wczytaj(); zastosuj();
  // Zmiana w systemie przy otwartej stronie działa od razu
  ['(prefers-reduced-motion: reduce)', '(prefers-contrast: more)'].forEach(function (q) {
    var m = window.matchMedia && window.matchMedia(q);
    if (m && m.addEventListener) m.addEventListener('change', zastosuj);
  });
  window.addEventListener('storage', function (e) { if (e.key === KLUCZ) { wybor = {}; wczytaj(); zastosuj(); } });
  window.addEventListener('pageshow', function (e) { if (e.persisted) { wybor = {}; wczytaj(); zastosuj(); } });

  d.addEventListener('DOMContentLoaded', function () {
    panel = d.getElementById('dostep'); btn = d.getElementById('dostep-btn');
    if (!panel || !btn) return;
    var wroc = btn, info = d.getElementById('dostep-info');
    function pokaz(o) { panel.hidden = !o; btn.setAttribute('aria-expanded', o); info.textContent = ''; }
    function zamknij() { pokaz(false); wroc.focus(); }
    btn.addEventListener('click', function () { wroc = btn; pokaz(panel.hidden); });
    d.getElementById('dostep-stopka').addEventListener('click', function () { wroc = this; pokaz(true); panel.querySelector('button').focus(); });
    d.getElementById('dostep-zamknij').addEventListener('click', zamknij);
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) zamknij(); });
    d.addEventListener('click', function (e) { if (!panel.hidden && !e.target.closest('#dostep,#dostep-btn,#dostep-stopka')) pokaz(false); });
    panel.addEventListener('change', function (e) {
      var t = e.target; wybor[t.name] = t.type === 'checkbox' ? t.checked : t.value;
      info.textContent = ''; zapisz(); zastosuj();
    });
    d.getElementById('dostep-reset').addEventListener('click', function () { wybor = {}; zapisz(); zastosuj(); info.textContent = 'Przywrócono ustawienia domyślne.'; });
    zastosuj();
  });
})();
