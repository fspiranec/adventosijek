# Advent u Osijeku 2026 – interaktivna karta

Stanje: 1. 12. 2026. Nastalo kao kopija zagrebačke karte (repozitorij `fspiranec/advent`) s novim podacima i novom kartom.

## Što stranica radi

- **Tri taba: Karta / Program / Cijene.** Na mobitelu je traka s tabovima na dnu ekrana, a na računalu su tabovi ispod naslova. Odabir dana (Danas / 3 dana / Vikend / Tjedan / Sve) zajednički je za Kartu i Program. Program pokazuje sve događaje po satima neovisno o filtrima karte; dodir na događaj otvara lokaciju na karti. „Korisno“, „Izvan karte“ i izvori su sklopljeni na dnu Programa. `#program` i `#cijene` u adresi otvaraju taj tab.
- **2.5D ilustrirana karta središta Osijeka u SVG-u.** Ulice, Drava, parkovi i tramvajske pruge su iz OpenStreetMapa (`geo.js`). Ručno su nacrtane znamenitosti: konkatedrala sv. Petra i Pavla, HNK, Kužni pil, Rektorat (Glavna straža), crkva sv. Mihaela, Školjka, Sokolski dom, Kulturni centar i Pješački most.
- **Adventske lokacije:** 25 kućica na Trgu Svetog Trojstva, bor i adventski vijenac na Trgu Ante Starčevića, klizalište Sokol Centar, lunapark s panoramskim kotačem, Adventski LABUS u Rektoratu, božićni tramvaj.
- **Živi detalji:** panoramski kotač se okreće, božićni tramvaj vozi od Trga Ante Starčevića do Tvrđe i natrag, labudovi plivaju Dravom, klizači kruže. Uz `prefers-reduced-motion` sve stoji.
- **Orašari** uz bor na Trgu Ante Starčevića i u Tvrđi; gumb za glazbu je orašar s trubom. Glazba je uključena prema zadanim postavkama i kreće na prvi dodir.
- **Adventski vijenac u zaglavlju** (licitarska srca, šišarke, zlatne bobice, crvena mašna) pali svijeće adventskim nedjeljama; na Božić se pale lampice na boru.
- Filteri po kategorijama, „Danas / 3 dana / Vikend / Tjedan / Sve“, pretraga, kartica lokacije s cjenikom, uputama i dijeljenjem, `#id` poveznice, `?dan=2026-12-24` za pregled drugog dana.

## Datoteke

| Datoteka | Sadržaj |
|---|---|
| `index.html` | kostur stranice, cijene, „Korisno“, izvori |
| `data.js` | `SEASON`, kategorije, lokacije `L`, koncerti `STAGE`, `OUT` |
| `geo.js` | geometrija iz OpenStreetMapa (© OpenStreetMap contributors, ODbL) |
| `app.js` | karta, znamenitosti, animacije, filteri, popis, detalji |
| `wreath.js` | adventski vijenac |
| `audio.js` | božićne melodije (Web Audio, javno dobro) |
| `style.css` | izgled |

## Lokalno

`python -m http.server 5174` u ovoj mapi, pa http://localhost:5174.

## Objava (Vercel)

Add New → Project → Import `fspiranec/adventosijek`, Framework „Other“, bez build naredbe.

## Dnevno ažuriranje

Vidi `AZURIRANJE.md`.
