# patisystem.pl

Strona firmy FHU PATI Jacek Zamojski (klimatyzacja, wentylacja, pompy ciepła). Statyczny HTML, CSS i JavaScript, bez frameworka, bazy danych i zależności z npm.

**Podgląd:** https://pilleow.github.io/patisystemNew/ (buduje się sam po każdej zmianie na `main`, ukryty przed wyszukiwarkami)

## Uruchomienie

Potrzebny jest Node.js 18 lub nowszy i polecenie `zip` (macOS i Linux; w Windows najprościej przez WSL).

```bash
npm run build
```

Powstają:

- `WGRAJ-NA-SERWER/`: gotowa strona,
- `patisystem-nowa-strona.zip`: paczka dla osoby od hostingu, z instrukcją.

Oba są generowane, więc nie ma ich w repozytorium i nie edytuje się ich ręcznie. Podgląd pod adresem http://localhost:4178 (wymaga Pythona 3):

```bash
npm start
```

## Gdzie co jest

| Plik | Zawartość |
|---|---|
| `zrodla/tresci.mjs` | wszystkie teksty i podstrony, usługa podświetlana w danym sezonie |
| `zrodla/buduj.mjs` | szablon strony i budowanie paczki |
| `zrodla/statyczne/assets/style.css` | wygląd |
| `zrodla/statyczne/assets/strona.js` | menu, formularz, zdarzenia kliknięć |
| `zrodla/statyczne/assets/dostep.js` | panel „Ułatwienia dostępu” i zapamiętywanie ustawień |
| `zrodla/statyczne/assets/ruch.js` | animacje przy przewijaniu (działają tylko z klasą `ruch` na `<html>`) |
| `zrodla/statyczne/assets/motywy.js` | motywy sezonowe i ich daty |
| `zrodla/statyczne/assets/zgoda.js` | zgoda na ciasteczka i identyfikatory Google |
| `zrodla/wymiary.json` | wymiary zdjęć (uzupełnić po dodaniu nowego) |
| `zrodla/dla-hostingu/` | instrukcja wgrania i opcjonalny `.htaccess` |

Oryginały zdjęć (`zrodla/oryginaly/`) są tylko lokalnie. Część z nich zawiera w metadanych lokalizację GPS miejsc montażu, dlatego nie trafiają do repozytorium. Do budowania nie są potrzebne.

## Motywy sezonowe

Motyw zmienia podświetlaną usługę i zdanie pod przyciskami na stronie głównej. Kolory strony są takie jak w reklamach: pomarańcz (`#f9a43a`), błękit (`#bfe0f3`), granat (`#262c38`) i biel. Góra każdej strony jest błękitna. Wybiera się według daty w przeglądarce. Daty wynikają z danych pogodowych z lat 1996–2025 ([Open-Meteo](https://open-meteo.com/)) dla pięciu miast w Polsce.

| Motyw | Od | Podświetlona usługa |
|---|---|---|
| `zima` | 21.11 | pompy ciepła |
| `wiosna` | 11.03 | klimatyzacja |
| `lato` | 1.06 i 1.09 | klimatyzacja |
| `upaly` | 21.06 | klimatyzacja |
| `jesien` | 11.09 | pompy ciepła |

Usługa zapala się w menu i na liście usług 1,5 s po rozpoczęciu przewijania (`OPOZNIENIE` w `motywy.js`). Podgląd: `?motyw=zima` w adresie. `?motyw=brak` wyłącza motyw.

## Google Ads i Analytics

Identyfikatory wpisuje się na górze `zgoda.js`. Kod Google ładuje się dopiero po zgodzie użytkownika, więc nie należy wklejać go do HTML. Baner pojawia się na serwerze dopiero po wpisaniu identyfikatora; wcześniej można go zobaczyć, dodając do adresu `?baner`. Po włączeniu Analytics trzeba uzupełnić politykę prywatności.

## Licencja

Kod jest na licencji MIT. Zdjęcia, teksty, logo i znaki towarowe nie są nią objęte, a czcionka Geist ma licencję SIL OFL 1.1. Szczegóły w pliku [LICENSE](LICENSE).

Wykonanie: [Igor Zamojski](https://github.com/Pilleow)
