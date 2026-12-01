# Dnevno ažuriranje podataka – Osijek

Pokreće se ručno svako jutro porukom u Claude Codeu:

> Napravi dnevno ažuriranje za Osijek prema AZURIRANJE.md

## Postupak

1. **Datum.** Advent traje od 28. 11. do 31. 12. 2026. Nakon 2. 1. 2027. ne mijenja se ništa.
2. **Provjeri izvore** (vijesti iz zadnja 2–3 dana, samo za sezonu 2026.):
   - **Službeni:** [tzosijek.hr – Advent u Osijeku 2026.](https://www.tzosijek.hr/advent-u-osijeku-2026-1517), [osijek.hr](https://www.osijek.hr) (promet, doček).
   - **Mediji:** glas-slavonije.hr, sib.net.hr, osijek031.com, osijekexpress.com (često blokira automatsko čitanje), komarilos.com, baranjainfo.hr, index.hr.
   - **Ne koristiti kao izvor podataka:** bookiscout.com, putovnica.net, sviportali.com.hr, topdestinacije.hr, eventino.hr, lika-express.hr (agregatori, često stari podaci).
   - **Pretrage:** „Advent Osijek cijene“, „Advent u Osijeku program“, „Tvrđa advent koncert“, „klizalište Sokol Centar“, „panoramski kotač Osijek“, „božićni tramvaj Osijek“, „doček Nove godine Osijek Tvrđa“.
3. **Pravila:**
   - Unosi se samo ono što izvor jasno navodi i što je objavljeno nakon 1. 11. 2026. Ništa se ne izmišlja.
   - Kad se izvori ne slažu, prednost ima TZ grada Osijeka, zatim najnoviji izvještaj s terena.
   - Ograničene cijene (kuhano vino ili čaj do 2 €; fritule, hot dog i langošica do 3 €) ostaju dok Grad ne objavi drugačije.
4. **Gdje se mijenja:**
   - `data.js`: `STAGE` (koncerti po danima), `g` (cjenici), `e` (događaji), `w` (opis i radno vrijeme), nove lokacije.
   - `index.html`: pločice s cijenama, „Korisno“, „Izvori“, datum „Stanje D. M. GGGG.“
   - Ne dirati `app.js`, `geo.js`, `wreath.js`, `audio.js` ni `style.css`.
5. **Provjera:** `node --check data.js` i stranica bez grešaka u konzoli.
6. **Prikaz korisniku:** za svaku promjenu staro → novo s poveznicom i datumom članka; commit i push na `main` tek nakon korisnikova „da“.

## Otvoreno (stanje 1. 12. 2026.)

- Satnica koncerata utorkom i srijedom nije objavljena (prikazuje se „navečer“).
- 28. i 29. 12.: SiB.hr navodi DJ-VGP, TZ nema unos – nije uneseno.
- Točna satnica dočeka Nove godine.
- Radno vrijeme lunaparka i panoramskog kotača.
- Točan položaj klizališta Sokol Centar na karti (sada uz Sokolski dom, približno).
