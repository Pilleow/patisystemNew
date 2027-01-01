// Składa gotową stronę (czysty HTML) do ../WGRAJ-NA-SERWER.  Uruchomienie: node buduj.mjs
import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import crypto from 'node:crypto'; import { fileURLToPath } from 'node:url'; import { execFileSync } from 'node:child_process';
import { strony, fakty, faqWspolne, sezon, sezony } from './tresci.mjs';
const TU = path.dirname(fileURLToPath(import.meta.url)), CEL = path.join(TU, '..', 'WGRAJ-NA-SERWER'), URL_ = 'https://patisystem.pl/';
const W = JSON.parse(fs.readFileSync(path.join(TU, 'wymiary.json')));
const hash = f => crypto.createHash('md5').update(fs.readFileSync(path.join(TU, 'statyczne/assets', f))).digest('hex').slice(0, 8);
const V = { css: hash('style.css'), js: hash('strona.js'), zg: hash('zgoda.js'), mo: hash('motywy.js'), do: hash('dostep.js'), ru: hash('ruch.js') };

const ik = {
  tel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21.5 16.6v3a2 2 0 0 1-2.2 2 19.6 19.6 0 0 1-8.5-3 19.300 19.300 0 0 1-6-6 19.600 19.600 0 0 1-3-8.600A2 2 0 0 1 3.800 1.800h3a2 2 0 0 1 2 1.700c.12 1 .36 1.900.7 2.800a2 2 0 0 1-.45 2.100L7.800 9.700a16 16 0 0 0 6 6l1.300-1.300a2 2 0 0 1 2.100-.45c.9.34 1.800.58 2.800.7a2 2 0 0 1 1.500 1.950z"/></svg>',
  strz: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16M13 5l7 7-7 7"/></svg>',
  logo: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linejoin="round" aria-hidden="true"><path d="M3 6.500h42" stroke-width="5"/><rect x="4" y="13" width="40" height="28" rx="2.500"/><circle cx="19" cy="27" r="9"/><path d="M11.500 23h15M10.300 27h17.400M11.500 31h15" stroke-width="2.600"/><path d="M10 43.500h4M34 43.500h4" stroke-width="4"/></svg>',
  dostep: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="4.200" r="1.900" fill="currentColor" stroke="none"/><path d="M4.500 8.300c2.400.8 4.900 1.100 7.500 1.100s5.100-.3 7.500-1.100M12 9.400v5M8.300 21l3.700-6.600 3.700 6.600"/></svg>'
};
const img = (n, alt, { sizes = '100vw', lazy = true, pr = false } = {}) => {
  const v = W.img[n]; if (!v) throw Error('brak zdjęcia ' + n); const [t, w, h] = v[v.length - 1];
  return R => `<img src="${R}assets/img/${n}-${t}.webp"${v.length > 1 ? ` srcset="${v.map(x => `${R}assets/img/${n}-${x[0]}.webp ${x[1]}w`).join(', ')}" sizes="${sizes}"` : ''} width="${w}" height="${h}" alt="${alt}"${lazy ? ' loading="lazy"' : ''}${pr ? ' fetchpriority="high"' : ''} decoding="async">`;
};
const tel = (t = '600 270 771', k = 'btn btn-tel') => `<a class="${k}" href="tel:+48600270771">${ik.tel}${t}</a>`;
const NAV = [['klimatyzacja', 'Klimatyzacja'], ['pompy-ciepla', 'Pompy ciepła'], ['wentylacja-rekuperacja', 'Wentylacja'], ['serwis', 'Serwis'], ['dla-firm', 'Dla firm'], ['realizacje', 'Realizacje'], ['kontakt', 'Kontakt']];
const logo = R => `<a class="logo" href="${R}" aria-label="patisystem, strona główna">${ik.logo}<span>patisystem</span></a>`;
const rzf = R => `<a class="rzf" href="https://wizytowka.rzetelnafirma.pl/2RL86GAA" target="_blank" rel="noopener"><img src="${R}assets/logo/rzetelna-firma.webp" width="${W.logo['rzetelna-firma'][0]}" height="${W.logo['rzetelna-firma'][1]}" alt="Rzetelna Firma: zobacz naszą wizytówkę (otwiera się w nowej karcie)"></a>`;
const pas = () => `<section class="pas" aria-label="Najważniejsze informacje"><div class="w"><ul>${fakty.map(f => `<li><b>${f[0]}</b>${f[1]}</li>`).join('')}</ul></div></section>`;

const prz = (n, t) => `<label class="prz"><span>${t}</span><input type="checkbox" role="switch" name="${n}"></label>`;
const dostep = `<button class="dostep-btn" id="dostep-btn" type="button" aria-expanded="false" aria-controls="dostep" aria-label="Ułatwienia dostępu" title="Ułatwienia dostępu">${ik.dostep}</button>
<section class="dostep" id="dostep" aria-labelledby="dostep-tytul" hidden><div class="dostep-gora"><h2 id="dostep-tytul">Ułatwienia dostępu</h2><button type="button" id="dostep-zamknij">Zamknij</button></div>
<fieldset><legend>Wielkość tekstu</legend><div class="opcje">${['100', '115', '130', '150'].map(x => `<label><input type="radio" name="tekst" value="${x}"${x === '100' ? ' checked' : ''}><span>${x}%</span></label>`).join('')}</div></fieldset>
${prz('ruch', 'Animacje')}${prz('kontrast', 'Wysoki kontrast')}${prz('podkreslone', 'Podkreślone linki')}${prz('odstepy', 'Większe odstępy w tekście')}
<button class="btn btn-linia" type="button" id="dostep-reset">Przywróć domyślne</button><p id="dostep-info" role="status"></p></section>`;

const TEMATY = ['klimatyzacja', 'pompa ciepła', 'wentylacja / rekuperacja', 'serwis urządzenia', 'instalacja w lokalu', 'ozonowanie'];
const radia = (n, l, w) => `<div class="opcje">${l.map(x => `<label><input type="radio" name="${n}" value="${x}"${x === w ? ' checked' : ''}><span>${x[0].toUpperCase() + x.slice(1)}</span></label>`).join('')}</div>`;
const zapytaj = (temat = '', h = 'Zadzwoń po bezpłatną wycenę') => `<section class="zapytaj sekcja" id="zapytaj"><div class="w">
<div class="wstep"><h2>${h}</h2><p>Najszybciej ustalimy wszystko przez telefon: czego potrzebujesz, w jakim budynku i co możemy zaproponować.</p>
<a class="numer" href="tel:+48600270771">600 270 771</a><br>${tel('Zadzwoń teraz')}<p class="mniej">E-mail: <a href="mailto:info@patisystem.pl">info@patisystem.pl</a></p></div>
<div class="karta"><p class="bez-js">Napisz do nas na <a href="mailto:info@patisystem.pl">info@patisystem.pl</a> albo wyślij SMS na numer <a href="sms:+48600270771">600 270 771</a>.</p>
<form id="zapytanie"><h3>Nie możesz teraz rozmawiać?</h3><fieldset><legend>Czego dotyczy sprawa?</legend>${radia('temat', TEMATY, temat)}</fieldset>
<fieldset><legend>Jakie to miejsce?</legend>${radia('miejsce', ['dom', 'mieszkanie', 'biuro lub firma', 'lokal handlowy'], temat === 'instalacja w lokalu' ? 'lokal handlowy' : '')}</fieldset>
<div class="pole"><label class="et" for="miejscowosc">Miejscowość</label><input id="miejscowosc" name="miejscowosc" autocomplete="address-level2" placeholder="np. Kraków"></div>
<div class="pole"><label class="et" for="opis">Coś jeszcze? (nieobowiązkowo)</label><textarea id="opis" name="opis" placeholder="np. salon 30 m² i dwie sypialnie na poddaszu"></textarea></div>
<div class="akcje"><a class="btn btn-linia tylko-tel" id="sms" href="sms:+48600270771">Wyślij SMS-em</a><a class="btn btn-linia btn-mail" id="mail" href="mailto:info@patisystem.pl">Wyślij e-mailem</a><button class="btn btn-linia" type="button" id="kopiuj">Kopiuj treść</button></div>
<p class="uwaga" id="uwaga" role="status"></p></form></div>
</div></section>`;
const pytania = l => `<section class="sekcja"><div class="w pytania"><h2>Częste pytania</h2><div>${l.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>`;
const marki = (l = ['panasonic', 'toshiba', 'haier', 'gree', 'aux-logo', 'neoheat']) => `<div class="marki${l.length === 9 ? ' dziewiec' : ''}">${l.map(m => { const [w, h] = W.logo[m], n = { panasonic: 'Panasonic', toshiba: 'Toshiba', haier: 'Haier', gree: 'Gree', 'aux-logo': 'AUX', neoheat: 'Neoheat', lennox: 'Lennox', carrier: 'Carrier', daikin: 'Daikin' }[m]; return `@@LOGO:${m}:${w}:${h}:${n}@@`; }).join('')}</div>`;
const galeria = l => `<div class="galeria${l.length === 3 ? ' trzy' : ''}">${l.map(([n, a, p, sz]) => `<figure${sz ? ' class="szer"' : ''}>@@IMG:${n}|${a}|${sz ? '(min-width:48rem) 60vw, 100vw' : '(min-width:48rem) 30vw, 50vw'}@@${p ? `<figcaption>${p}</figcaption>` : ''}</figure>`).join('')}</div>`;

// twarde spacje po jednoliterowych słowach i w liczbach
const twarde = h => h.split(/(<script[\s\S]*?<\/script>|<svg[\s\S]*?<\/svg>|<[^>]+>)/).map((c, i) => i % 2 ? c : c.replace(/(^|[\s(„])([aiouwzAIOUWZ]) (?=\S)/g, '$1$2\u00a0').replace(/(^|[\s\u00a0(„])([aiouwzAIOUWZ]) (?=\S)/g, '$1$2\u00a0').replace(/(\d) (?=\d{3}\b)/g, '$1\u00a0').replace(/34-400(?: |&nbsp;|\u00a0)Nowy(?: |&nbsp;|\u00a0)Targ/g, '<span class="nw">34-400 Nowy Targ</span>').replace(/(\d) (m²|zł|lat)/g, '$1\u00a0$2')).join('');
const obrazki = (h, R) => h.replace(/@@IMG:([^|]+)\|([^|]*)\|([^@|]*)(\|pilne)?@@/g, (_, n, a, s, p) => img(n, a, { sizes: s, lazy: !p, pr: !!p })(R)).replace(/@@LOGO:([^:]+):(\d+):(\d+):([^@]+)@@/g, (_, m, w, h2, n) => `<img src="${R}assets/logo/${m}.webp" width="${w}" height="${h2}" alt="${n}" loading="lazy">`);

const firma = { '@context': 'https://schema.org', '@type': 'HVACBusiness', name: 'FHU PATI Jacek Zamojski', alternateName: 'patisystem', url: URL_, telephone: '+48600270771', taxID: 'PL7351050429', email: 'info@patisystem.pl', image: URL_ + 'assets/img/podglad-linku.jpg', address: { '@type': 'PostalAddress', streetAddress: 'os. Szuflów 15a', postalCode: '34-400', addressLocality: 'Nowy Targ', addressCountry: 'PL' }, areaServed: 'PL', sameAs: ['https://wizytowka.rzetelnafirma.pl/2RL86GAA'] };

function strona(s) {
  const R = s.adres === '404' ? '/' : s.adres ? '../' : './', kanon = URL_ + (s.adres ? s.adres + '/' : '');
  const pom = { R, tel, ik, pas, zapytaj, pytania, marki, galeria, faqWspolne, NAV };
  const h = `<!DOCTYPE html>
<html lang="pl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${s.tytul}</title>
<meta name="description" content="${s.opis}">
${s.adres === '404' ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${kanon}">
<meta property="og:type" content="website"><meta property="og:locale" content="pl_PL"><meta property="og:site_name" content="patisystem">
<meta property="og:title" content="${s.tytul}"><meta property="og:description" content="${s.opis}"><meta property="og:url" content="${kanon}">
<meta property="og:image" content="${URL_}assets/img/podglad-linku.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">`}
<meta name="theme-color" content="#262c38">
<link rel="icon" href="${R}favicon.ico" sizes="32x32"><link rel="icon" href="${R}favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="${R}apple-touch-icon.png">
<link rel="preload" href="${R}assets/fonts/geist-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${R}assets/style.css?v=${V.css}">
<script>document.documentElement.classList.add('js')</script>
<script src="${R}assets/dostep.js?v=${V.do}"></script>
<script src="${R}assets/motywy.js?v=${V.mo}"></script>
${s.adres === '' || s.adres === 'kontakt' ? `<script type="application/ld+json">${JSON.stringify(firma)}</script>\n` : ''}<!-- Kodu Google (Ads / Analytics) nie wklejać tutaj. Identyfikatory wpisuje się w assets/zgoda.js, żeby działała zgoda na ciasteczka. -->
</head>
<body>
<a class="skok" href="#tresc">Przejdź do treści</a>
${dostep}
<header class="gora"><div class="w">${logo(R)}
${rzf(R)}
<button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu">Menu</button>
<nav class="menu" id="menu" aria-label="Główne menu"><ul>${NAV.map(([a, n]) => `<li><a${sezony(a)} href="${R}${a}/"${a === s.adres ? ' aria-current="page"' : ''}>${n}</a></li>`).join('')}</ul></nav>
${tel()}</div></header>
<main id="tresc" tabindex="-1">
${s.tresc(pom)}
</main>
<footer class="stopka"><div class="w">
<div>${logo(R)}<p>FHU PATI Jacek Zamojski<br>os. Szuflów 15a, 34-400 Nowy Targ<br>NIP 7351050429</p><p><a href="tel:+48600270771">600 270 771</a><br><a href="mailto:info@patisystem.pl">info@patisystem.pl</a></p></div>
<ul>${NAV.slice(0, 5).map(([a, n]) => `<li><a href="${R}${a}/">${n}</a></li>`).join('')}</ul>
<div><ul>${NAV.slice(5).map(([a, n]) => `<li><a href="${R}${a}/">${n}</a></li>`).join('')}</ul></div>
<div class="drobne"><span>© ${new Date().getFullYear()} FHU PATI Jacek Zamojski <a href="${R}polityka-prywatnosci/">Polityka prywatności</a><button type="button" id="dostep-stopka">Ułatwienia dostępu</button><button type="button" id="zgoda-ustawienia" hidden>Ustawienia ciasteczek</button></span></div>
</div></footer>
<div class="dol">${tel('Zadzwoń')}<a class="btn btn-linia" href="${['404', 'polityka-prywatnosci'].includes(s.adres) ? R : ''}#zapytaj">Napisz</a></div>
<section class="zgoda" id="zgoda" aria-labelledby="zgoda-tytul" hidden><h2 id="zgoda-tytul">Pomożesz nam?</h2><p>Zgódź się na ciasteczka Google, a dowiemy się, która reklama Cię do nas przyprowadziła. Dzięki temu łatwiej trafimy do kolejnych osób, które szukają dobrej ekipy. <a href="${R}polityka-prywatnosci/">Polityka prywatności</a></p><div><button class="btn" type="button" id="zgoda-nie">Odrzuć</button><button class="btn" type="button" id="zgoda-tak">Zgadzam się</button></div></section>
<script src="${R}assets/strona.js?v=${V.js}" defer></script>
<script src="${R}assets/ruch.js?v=${V.ru}" defer></script>
<script src="${R}assets/zgoda.js?v=${V.zg}" defer></script>
</body>
</html>
`;
  return obrazki(twarde(h), R);
}

// zdanie i etykieta widoczne w danym motywie (lista w tresci.mjs)
const sezonCss = '\n/* usługa sezonu */\n' + sezon.map(([m]) => `[data-motyw=${m}] .sezon[data-sezon=${m}],[data-motyw=${m}] .etykieta[data-sezon=${m}]{display:inline-block}`).join('\n') + '\n';
V.css = crypto.createHash('md5').update(V.css + sezonCss).digest('hex').slice(0, 8);

fs.rmSync(CEL, { recursive: true, force: true });
fs.cpSync(path.join(TU, 'statyczne'), CEL, { recursive: true, filter: f => !f.endsWith('.DS_Store') });
fs.appendFileSync(path.join(CEL, 'assets/style.css'), sezonCss);
for (const s of strony) {
  const f = s.adres === '' ? 'index.html' : s.adres === '404' ? '404.html' : `${s.adres}/index.html`;
  fs.mkdirSync(path.dirname(path.join(CEL, f)), { recursive: true }); fs.writeFileSync(path.join(CEL, f), strona(s));
}
// stary adres /oferta/ kieruje na stronę główną
fs.mkdirSync(path.join(CEL, 'oferta')); fs.writeFileSync(path.join(CEL, 'oferta/index.html'), `<!DOCTYPE html><html lang="pl"><head><meta charset="utf-8"><title>Oferta – patisystem</title><meta name="robots" content="noindex"><link rel="canonical" href="${URL_}"><meta http-equiv="refresh" content="0; url=../#uslugi"></head><body><p><a href="../#uslugi">Przejdź do oferty</a></p></body></html>\n`);
fs.writeFileSync(path.join(CEL, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${strony.filter(s => s.adres !== '404').map(s => `<url><loc>${URL_}${s.adres ? s.adres + '/' : ''}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(CEL, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${URL_}sitemap.xml\n`);
// paczka dla osoby od hostingu
const GL = path.join(TU, '..'), N = 'patisystem-nowa-strona', T = fs.mkdtempSync(path.join(os.tmpdir(), 'pati-')), Z = path.join(GL, N + '.zip');
fs.cpSync(CEL, path.join(T, N, 'WGRAJ-NA-SERWER'), { recursive: true });
fs.mkdirSync(path.join(T, N, 'OPCJONALNIE')); fs.copyFileSync(path.join(TU, 'dla-hostingu/htaccess.txt'), path.join(T, N, 'OPCJONALNIE/htaccess.txt'));
fs.copyFileSync(path.join(TU, 'dla-hostingu/PRZECZYTAJ-NAJPIERW.txt'), path.join(T, N, 'PRZECZYTAJ-NAJPIERW.txt'));
fs.rmSync(Z, { force: true }); execFileSync('zip', ['-rqX', Z, N, '-x', '*.DS_Store'], { cwd: T }); fs.rmSync(T, { recursive: true });
console.log('Gotowe:', strony.length, 'stron');
