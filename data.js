// Podaci za kartu Adventa u Osijeku 2026. – lokacije, događaji, cjenici.
// Učitava se prije app.js; sve ovdje je globalno (CATS, L, OUT, iso, SEASON).
function iso(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}

// "Sada" – može se zadati u adresi za pregled drugog dana: ?dan=2026-12-25
const NOW=(()=>{const p=new URLSearchParams(location.search).get('dan');return p&&/^\d{4}-\d\d-\d\d$/.test(p)?new Date(p+'T18:00'):new Date()})();
const ADVENT_SUNDAYS=['2026-11-29','2026-12-06','2026-12-13','2026-12-20'];
// sezona: [prvi dan, zadnji dan]; izvan nje "Danas" pokazuje prvi dan
const SEASON=['2026-11-28','2026-12-31'];

const CATS={
  gastro:{n:'Gastro i druženje',c:'#ffc65c'},
  svjetlo:{n:'Svjetla i instalacije',c:'#8fd3ff'},
  glazba:{n:'Koncerti i kultura',c:'#e0465a'},
  djeca:{n:'Djeca i obitelj',c:'#b48cff'},
  klizanje:{n:'Klizanje',c:'#7df0c8'}
};
// e: [od, do (ili 0), vrijeme, opis]; R(...) = svakodnevno u rasponu
const R=(a,b,t,x)=>[a,b,t,x,1];
const many=(ds,t,x)=>ds.map(d=>[d,0,t,x]);
const D=s=>s.split(',').map(x=>{const[d,m]=x.trim().split('.');return '2026-'+m.padStart(2,'0')+'-'+d.padStart(2,'0')});

// Koncerti na pozornici u Tvrđi (TZ grada Osijeka 10. 11., program Dana grada na SiB.hr 28. 11. 2026.):
// petkom i subotom u 20 h, ostalim danima u 19 h. Na Božić nema koncerta.
const tvT=d=>{const w=new Date(d+'T12:00').getDay();return w==5||w==6?'20:00':'19:00'};
const VGP='VGP DJ Collective';
const STAGE=[['28.11','Petar Grašo – otvorenje Adventa'],['29.11','Erika Crnković'],['30.11',VGP],['1.12',VGP],['2.12','Cubismo – Dan Grada Osijeka'],['3.12','Luka Katić'],['4.12','TS Kas'],['5.12','Vatra'],
 ['6.12','Glazbena škola Franje Kuhača'],['7.12',VGP],['8.12',VGP],['9.12',VGP],['10.12','DJ AndyBoy'],['11.12','Kids from the Sky'],['12.12','Vanna'],['13.12','Brevis'],
 ['14.12',VGP],['15.12',VGP],['16.12',VGP],['17.12','DJ PeDJa'],['18.12','Vanja i Nešville Funk'],['19.12','Neno Belan'],['20.12','HPD Lipa'],['21.12',VGP],['22.12',VGP],['23.12',VGP],['24.12',VGP],
 ['26.12','Cambi'],['27.12',VGP],['30.12',VGP]].map(([d,x])=>{const k=D(d)[0];return[k,0,tvT(k),x]});

const L=[
 {id:'tvrda',n:'Advent u Tvrđi – Trg Svetog Trojstva',c:'gastro',la:45.56058,lo:18.69577,
  w:'Glavna lokacija: 25 kućica (14 s hranom i pićem, 10 sa suvenirima i rukotvorinama, jedna sa slatkišima), pozornica s koncertom svaki dan, 10 km blagdanske rasvjete i Kućica dobrih djela. Radno vrijeme pon–pet 16–23, sub, ned i blagdanom 16–24.',
  e:[R('2026-11-28','2026-12-31','','Kućice i koncerti u Tvrđi'),...STAGE,['2026-12-02',0,'8:00','Tradicionalna budnica za Dan Grada (HOPGD Zrinski)'],['2026-12-19',0,'17:00','Prvi Osijek Advent Run (start)'],['2026-12-31',0,'11:00','Dječji doček Nove godine – Jure Brkljača (do 13 h)'],['2026-12-31',0,'21:00','Doček Nove godine: Diktatori'],['2026-12-31',0,'22:00','Doček: Giuliano do ponoći, zatim Grše do 1:30']],
  g:[['Ograničene cijene (svaka kućica s hranom i pićem: najmanje dva pića i jedno jelo s popisa)',''],['Kuhano vino 0,2 l ili čaj','do 2 €'],['Fritule (130 g)','do 3 €'],['Hot dog, langošica','do 3 €'],['Topla čokolada','do 3 €'],['Domaća kobasica u pecivu (80 g)','do 4 €'],['Cijene s terena (28. 11.)',''],
   ['Kuhano vino 0,2 l / 0,3 l','2 / 3 €'],['Kuhano vino (ovisno o kućici)','2–4 €'],['Kuhana rakija','4 €'],['Kuhani gin','4–5 €'],['Fritule s preljevom (nutella, pistacija, karamela…)','3–5 €'],['Hot dog','oko 4 €'],['Kobasica u pecivu','4–7 €'],['Slavonska kobasica','8 €'],['Langošica / s dodacima','3–4 / do 7 €'],['Germknedle','6 €'],['Božićni medenjaci','2 €'],
   ['Sarma','7 €'],['Pljeskavica / Buckova pljeskavica','7–8 / 9 €'],['Hamburger / cheeseburger','8 / 9 €'],['Osječki cheesy','10 €'],['Slavonska pogača','6 €'],['Pohana palačinka','6 €'],['Tiramisu','5 €'],['Čvarci','6 €'],
   ['Baranjski kulen (kg)','45 €'],['Kupinovo vino (boca)','od 12 €'],['Pivo 0,5 l','3–5 €'],['Žestica','oko 3,50 €'],['Čaj, kava, kakao, topla čokolada','oko 2 €'],['Sokovi i voda','oko 3 €'],
   ['Med','5–12 €'],['Božićna šalica','7 €'],['Ukras za bor','8 €'],['Magnet','2,50 €']]},
 {id:'labus',n:'Adventski LABUS – Rektorat u Tvrđi',c:'djeca',la:45.56112,lo:18.69560,
  w:'Interaktivni program za djecu i mlade koji priprema FERIT. Pon–pet 17–19, sub 17–20, nedjeljom nema radionica.',
  e:[R('2026-11-30','2026-12-19','','Adventski LABUS')]},
 {id:'kotac',n:'Lunapark i panoramski kotač – Park kralja Držislava',c:'djeca',la:45.55846,lo:18.69283,
  w:'Lunapark kod Školjke s velikim panoramskim kotačem. Kotač: odrasli 7 €, djeca do 12 godina 5 €, djeca do 3 godine i djeca s invaliditetom besplatno. Igre 1 €, kuća straha 4 €, autodrom (2,5 min) 4 €.',
  e:[R('2026-11-28','2026-12-31','','Lunapark i panoramski kotač')]},
 {id:'sokol',n:'Klizalište Sokol Centar',c:'klizanje',la:45.5592,lo:18.6878,
  w:'Kod Sokola, Park kralja Petra Krešimira IV. Oko 1.000 m² leda. Ulaznica 4 €, najam klizaljki 3 €, karnet za 10 ulaza 35 €, „pingvin” za učenje 5 €, oštrenje klizaljki 7 €. Termini radnim danom 16, 17:40, 19:20 i 21 h; vikendom i od 9:20, 11, 12:40 i 14:20 h. Blagajna radnim danom od 15:30, vikendom od 8:30.',
  e:[R('2026-11-28','2026-12-31','','Klizanje'),['2026-11-28',0,'9:20','Otvorenje klizališta']]},
 {id:'starcevic',n:'Bor i adventski vijenac – Trg Ante Starčevića',c:'svjetlo',la:45.56154,lo:18.67682,
  w:'Božićni bor, adventski vijenac i foto kutak u središtu Gornjeg grada, ispred konkatedrale.',
  e:[R('2026-11-28','2026-12-31','','Bor, vijenac i foto kutak'),['2026-12-05',0,'12:00','Moto Mrazovi – darovi za djecu (oko podne)']]},
 {id:'tram',n:'Božićni tramvaj',c:'djeca',la:45.56125,lo:18.67830,
  w:'„Božićna bajka u osječkom tramvaju” (GPP): polazak s Trga Ante Starčevića ispred BIPE, 1.–30. 12. od 14 do 19 h. Dva programa – lutkarska predstava u radionici Djeda Mraza uz vožnju ili vožnja gradom uz animaciju s Djedom Mrazom; oko 40 min i fotografiranje. 3 € po osobi, rezervacija obavezna: 031/228-351, radnim danom 8–14 h.',
  e:[R('2026-12-01','2026-12-30','14–19','Vožnje božićnog tramvaja (uz rezervaciju)')]},
 {id:'katedrala',n:'Konkatedrala sv. Petra i Pavla',c:'glazba',la:45.56083,lo:18.67559,
  w:'Trg pape Ivana Pavla II. Neogotička katedrala s tornjem od 90 m, drugim najvišim u Hrvatskoj.',e:[]},
 {id:'kc',n:'Kulturni centar Osijek',c:'glazba',la:45.55598,lo:18.69519,
  w:'Ulica kneza Trpimira 2A.',e:[['2026-12-22',0,'','15. humanitarni koncert studenata medicine']]}
];
const OUT=[
 ['Dan Grada Osijeka, 2. 12.','33. lampionada u 18:30 kod Stare pekare (Trg Vatroslava Lisinskog 1); cijeli dan besplatan javni prijevoz (GPP), gradski bazeni 10–18 h i ZOO vrt 9–16 h besplatno; u 19 h Cubismo u Tvrđi'],
 ['Dodjela volonterskih nagrada','3. 12.'],
 ['Adventski rok (Studentski zbor), 3.–18. 12.','pub kviz 8. 12. na FAZOS-u (uz prijavu), koncert S.A.R.S. 10. 12. u 20 h, Božićni Movie Night 15. 12. u 20 h na GRAFOS-u, Studentska čobanijada 17. 12. od podneva, Božićna zabava u Campusu 18. 12.'],
 ['Kombi teatar i pregled čizmica uoči sv. Nikole','5. 12.']
];
