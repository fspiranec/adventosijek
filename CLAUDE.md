# Advent u Osijeku 2026 – upute za Claude

Neslužbena interaktivna karta Adventa u Osijeku (statična stranica, bez builda). Objavljuje se na Vercelu automatski pri svakom pushu na `main`.
Detalji o stranici: `HANDOVER.md`. Postupak dnevnog ažuriranja: `AZURIRANJE.md`.

## Pravila

- **Commit i push na `main` tek nakon izričitog „da“ korisnika** (npr. „Da, commit i push“). Promjene prije toga pokaži: staro → novo, s izvorom.
- **Dnevno ažuriranje** pokreće se porukom „Napravi dnevno ažuriranje za Osijek prema AZURIRANJE.md“. Slijedi `AZURIRANJE.md`, unosi samo ono što izvor jasno navodi (objavljeno nakon 1. 11. 2026.), ništa ne izmišljaj. Advent traje 28. 11. – 31. 12. 2026.
- Kad se izvori ne slažu, prednost ima TZ grada Osijeka (tzosijek.hr), zatim najnoviji izvještaj s terena. Ograničene cijene Grada (kuhano vino 0,2 l ili čaj do 2 €; fritule 130 g, hot dog, langošica i topla čokolada do 3 €; domaća kobasica u pecivu 80 g do 4 €) ostaju dok Grad ne objavi drugačije.
- **Karta nikad ne smije izgledati službeno:** ne piši da je službena, ne koristi logo TZ Osijeka. Napomena „Neslužbena karta…“ i atribucija OpenStreetMapa u podnožju ostaju.
- **Glazba na iPhoneu namjerno poštuje prekidač za tihi način rada.** Ne dodavati zaobilaženje (tihi audio, `navigator.audioSession`) – korisnik je to odbio.
- Stranica se na mobitelu nikad ne smije pomicati lijevo-desno; u stranu se pomiče samo karta unutar svog okvira.
- Komunikacija s korisnikom je na hrvatskom.

## Struktura

- `data.js` – `SEASON`, lokacije `L`, koncerti u Tvrđi `STAGE`, cjenici `g`; jedino mjesto za dnevne izmjene podataka (uz tekstove u `index.html`).
- `geo.js` – ulice, Drava, parkovi i tramvajske pruge iz OpenStreetMapa (© OpenStreetMap contributors, ODbL). Ne uređivati ručno.
- `app.js` – karta (SVG 2.5D), znamenitosti, živi detalji (panoramski kotač, tramvaj, labudovi, klizači, orašari), tabovi Karta / Program / Cijene, filteri, kartica lokacije.
- `wreath.js` – adventski vijenac; `audio.js` – sintetizirane božićne melodije (javno dobro).
- Skripte se učitavaju redom: `data.js` → `geo.js` → `app.js` → `wreath.js` → `audio.js`.

## Lokalno i provjera

- `python -m http.server 5174` u ovoj mapi, pa http://localhost:5174.
- Nakon izmjena: `node --check data.js` i `node --check app.js`, pa provjera u pregledniku (računalo i mobitel, bez grešaka u konzoli).
- `?dan=2026-12-24` u adresi glumi drugi datum; `#program`, `#cijene` i `#<id lokacije>` otvaraju tab ili lokaciju.

## Povezano

Nastalo kao kopija zagrebačke karte: repozitorij `fspiranec/advent` (lokalno mapa `Advent` pored ove). Promjene izgleda i funkcionalnosti radi na obje stranice, osim ako korisnik kaže drugačije.
