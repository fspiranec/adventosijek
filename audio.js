// Božićne melodije u pozadini – sintetizirane u pregledniku (Web Audio API).
// Nema audio datoteka ni licenci: sve su skladbe javno dobro (Jingle Bells 1857,
// Deck the Halls, We Wish You a Merry Christmas, Tiha noć 1818, Joy to the World,
// Adeste Fideles, Hark! The Herald Angels Sing, Good King Wenceslas, O Tannenbaum),
// pjesme se vrte nasumičnim redom, a zvuk se
// generira u kodu kao glazbena kutija.
// Uključena je prema zadanim postavkama i kreće na prvi dodir stranice (preglednici ne dopuštaju zvuk prije toga).
{
const SONGS=[
 {n:'Jingle Bells',bpm:132,bar:4,bells:1,
  m:'E4 1,E4 1,E4 2,E4 1,E4 1,E4 2,E4 1,G4 1,C4 1.5,D4 .5,E4 4,F4 1,F4 1,F4 1.5,F4 .5,F4 1,E4 1,E4 1,E4 .5,E4 .5,E4 1,D4 1,D4 1,E4 1,D4 2,G4 2,'+
    'E4 1,E4 1,E4 2,E4 1,E4 1,E4 2,E4 1,G4 1,C4 1.5,D4 .5,E4 4,F4 1,F4 1,F4 1.5,F4 .5,F4 1,E4 1,E4 1,E4 .5,E4 .5,G4 1,G4 1,F4 1,D4 1,C4 4',
  b:'C C C C F C D G C C C C F C G C'},
 {n:'Deck the Halls',bpm:120,bar:4,
  m:'G4 1.5,F4 .5,E4 1,D4 1,C4 1,D4 1,E4 1,C4 1,D4 .5,E4 .5,F4 .5,D4 .5,E4 1.5,D4 .5,C4 1,B3 1,C4 2,'+
    'G4 1.5,F4 .5,E4 1,D4 1,C4 1,D4 1,E4 1,C4 1,D4 .5,E4 .5,F4 .5,D4 .5,E4 1.5,D4 .5,C4 1,B3 1,C4 2,'+
    'D4 1.5,E4 .5,F4 1,D4 1,E4 1.5,F4 .5,G4 1,D4 1,E4 .5,F#4 .5,G4 1,A4 .5,B4 .5,C5 1,B4 1,A4 1,G4 2,'+
    'G4 1.5,F4 .5,E4 1,D4 1,C4 1,D4 1,E4 1,C4 1,A4 .5,A4 .5,A4 .5,A4 .5,G4 1.5,F4 .5,E4 1,D4 1,C4 2',
  b:'C C G C C C G C G C D G C C F C'},
 {n:'We Wish You a Merry Christmas',bpm:150,bar:3,pick:1,
  m:'D4 1,G4 1,G4 .5,A4 .5,G4 .5,F#4 .5,E4 1,E4 1,E4 1,A4 1,A4 .5,B4 .5,A4 .5,G4 .5,F#4 1,D4 1,D4 1,'+
    'B4 1,B4 .5,C5 .5,B4 .5,A4 .5,G4 1,E4 1,D4 .5,D4 .5,E4 1,A4 1,F#4 1,G4 3',
  b:'G C A D B E D G'},
 {n:'Tiha noć',bpm:96,bar:6,
  m:'G4 1.5,A4 .5,G4 1,E4 3,G4 1.5,A4 .5,G4 1,E4 3,D5 2,D5 1,B4 3,C5 2,C5 1,G4 3,'+
    'A4 2,A4 1,C5 1.5,B4 .5,A4 1,G4 1.5,A4 .5,G4 1,E4 3,A4 2,A4 1,C5 1.5,B4 .5,A4 1,G4 1.5,A4 .5,G4 1,E4 3,'+
    'D5 2,D5 1,F5 1.5,D5 .5,B4 1,C5 3,E5 3,C5 1,G4 1,E4 1,G4 1.5,F4 .5,D4 1,C4 6',
  b:'C C G C F C F C G C C C'},
 {n:'Joy to the World',bpm:104,bar:4,
  m:'C5 1,B4 .75,A4 .25,G4 1.5,F4 .5,E4 1,D4 1,C4 1.5,G4 .5,A4 1.5,A4 .5,B4 1.5,B4 .5,C5 3,'+
    'C5 .5,C5 .5,B4 .5,A4 .5,G4 .5,G4 .75,F4 .25,E4 .5,C5 .5,C5 .5,B4 .5,A4 .5,G4 .5,G4 .75,F4 .25,E4 .5,'+
    'E4 .5,E4 .5,E4 .5,E4 .5,E4 .25,F4 .25,G4 1.5,F4 .25,E4 .25,D4 .5,D4 .5,D4 .5,D4 .25,E4 .25,F4 1.5,E4 .25,D4 .25,'+
    'C4 .5,C5 1,A4 .5,G4 .75,F4 .25,E4 .5,F4 .5,E4 1,D4 1,C4 3'},
 {n:'O Come All Ye Faithful',bpm:108,bar:4,
  m:'G4 1,G4 2,D4 1,G4 1,A4 2,D4 2,B4 1,A4 1,B4 1,C5 1,B4 2,A4 1,G4 1,G4 2,F#4 1,E4 1,F#4 1,G4 1,A4 1,B4 1,F#4 2,E4 1.5,D4 .5,D4 4,'+
    'D5 2,C5 1,B4 1,C5 2,B4 2,A4 1,B4 1,G4 1,A4 1,F#4 1.5,E4 .5,D4 2,'+
    'G4 1,G4 1,F#4 1,G4 1,A4 1,G4 2,D4 1,B4 1,B4 1,A4 1,B4 1,C5 1,B4 2,A4 1,B4 1,C5 1,B4 1,A4 1,G4 1,F#4 2,G4 1,C5 1,B4 2,A4 1.5,G4 .5,G4 4'},
 {n:'Hark! The Herald Angels Sing',bpm:112,bar:4,
  m:'D4 1,G4 1,G4 1.5,F#4 .5,G4 1,B4 1,B4 1,A4 1,D5 1,D5 1,D5 1.5,C5 .5,B4 1,A4 1,B4 2,'+
    'D4 1,G4 1,G4 1.5,F#4 .5,G4 1,B4 1,B4 1,A4 1,D5 1,A4 1,A4 1.5,F#4 .5,F#4 1,E4 1,D4 2,'+
    'D5 1,D5 1,D5 1,G4 1,C5 1,B4 1,B4 2,D5 1,D5 1,D5 1,G4 1,C5 1,B4 1,B4 2,'+
    'E5 1,E5 1,E5 1,D5 1,C5 1,B4 1,C5 2,A4 1,B4 .5,C5 .5,D5 1.5,G4 .5,G4 1,A4 1,B4 2,'+
    'E5 1.5,E5 .5,E5 1,D5 1,C5 1,B4 1,C5 2,A4 1,B4 .5,C5 .5,D5 1.5,G4 .5,G4 1,A4 1,G4 3'},
 {n:'Good King Wenceslas',bpm:120,bar:4,
  m:'G4 1,G4 1,G4 1,A4 1,G4 1,G4 1,D4 2,E4 1,D4 1,E4 1,F#4 1,G4 2,G4 2,'+
    'G4 1,G4 1,G4 1,A4 1,G4 1,G4 1,D4 2,E4 1,D4 1,E4 1,F#4 1,G4 2,G4 2,'+
    'D5 1,C5 1,B4 1,A4 1,B4 1,A4 1,G4 2,E4 1,D4 1,E4 1,F#4 1,G4 2,G4 2,'+
    'D4 1,D4 1,E4 1,F#4 1,G4 1,G4 1,A4 2,D5 1,C5 1,B4 1,A4 1,G4 2,C5 2,G4 4',
  b:'G G G G G G G G G G C G G D G C G'},
 {n:'O Tannenbaum',bpm:100,bar:3,pick:1,
  m:'G4 1,C5 .75,C5 .25,C5 1.5,D5 .5,E5 .75,E5 .25,E5 1.5,E5 .5,D5 .5,E5 .5,F5 1,B4 1,D5 1,C5 2,'+
    'G5 .5,G5 .5,E5 .5,A5 1.5,G5 .5,G5 .5,F5 .5,F5 1.5,F5 .5,F5 .5,D5 .5,G5 1.5,F5 .5,F5 .5,E5 .5,E5 2,'+
    'G4 1,C5 .75,C5 .25,C5 1.5,D5 .5,E5 .75,E5 .25,E5 1.5,E5 .5,D5 .5,E5 .5,F5 1,B4 1,D5 1,C5 3'}
];
const SEMI={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
const hz=n=>{const m=n.match(/^([A-G])(#?)(\d)$/);return 440*Math.pow(2,(SEMI[m[1]]+(m[2]?1:0)+12*(+m[3]+1)-69)/12)};
const parse=s=>s.split(',').map(t=>{const[n,d]=t.trim().split(' ');return[hz(n),+d]});
for(const s of SONGS){s.notes=parse(s.m);s.bass=s.b?s.b.split(' ').map(r=>hz(r+'2')):[]}
// nasumičan redoslijed: promiješaj sve pjesme, odsviraj ih redom, pa ponovno promiješaj (bez iste pjesme dvaput zaredom)
let queue=[];
function pick(last){if(!queue.length){queue=SONGS.map((_,i)=>i);for(let i=queue.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[queue[i],queue[j]]=[queue[j],queue[i]]}if(queue[0]===last)queue.push(queue.shift())}return queue.shift()}

let ac=null,master=null,playing=false,timer=0,si=pick(-1),ni=0,t=0,beat=0,onSong=()=>{};
function setup(){
  ac=new (window.AudioContext||window.webkitAudioContext)();
  master=ac.createGain();master.gain.value=0;
  const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=5200;
  // jednostavna jeka za prostor
  const dl=ac.createDelay(1);dl.delayTime.value=.27;const fb=ac.createGain();fb.gain.value=.28;const wet=ac.createGain();wet.gain.value=.22;
  master.connect(lp);lp.connect(ac.destination);lp.connect(dl);dl.connect(fb);fb.connect(dl);dl.connect(wet);wet.connect(ac.destination);
}
// glazbena kutija: osnovni ton + viši harmonici s brzim gašenjem
function chime(f,at,len,vol){
  for(const[mul,v,dec]of[[1,1,1.6],[2,.32,.7],[3.01,.12,.35],[4.2,.05,.2]]){
    const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=f*mul;
    g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(vol*v,at+.006);g.gain.exponentialRampToValueAtTime(.0001,at+Math.max(dec,len*.9));
    o.connect(g);g.connect(master);o.start(at);o.stop(at+Math.max(dec,len)+.1);
  }
}
function bassNote(f,at,len){const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=f;
  g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(.16,at+.02);g.gain.exponentialRampToValueAtTime(.0001,at+len);o.connect(g);g.connect(master);o.start(at);o.stop(at+len+.05)}
let noise=null;
function sleigh(at,vol){ // praporci
  if(!noise){noise=ac.createBuffer(1,ac.sampleRate*.25,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,3)}
  const s=ac.createBufferSource(),hp=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noise;hp.type='highpass';hp.frequency.value=7000;g.gain.value=vol;
  s.connect(hp);hp.connect(g);g.connect(master);s.start(at);
}
function schedule(){
  const ahead=ac.currentTime+.4;
  while(t<ahead){
    const s=SONGS[si],spb=60/s.bpm;
    if(ni>=s.notes.length){ // pauza pa sljedeća pjesma
      t+=2.2;si=pick(si);ni=0;beat=0;onSong(SONGS[si].n);continue;
    }
    const[f,d]=s.notes[ni];
    chime(f,t,d*spb,.22);
    // bas na početku svakog takta
    const b0=beat-(s.pick||0);
    if(b0>=0&&Math.abs(b0/s.bar-Math.round(b0/s.bar))<1e-6){const bi=Math.round(b0/s.bar);if(s.bass[bi])bassNote(s.bass[bi],t,s.bar*spb*.95)}
    if(s.bells)for(let k=0;k<d;k+=1)if(Math.abs((beat+k)%1)<1e-6)sleigh(t+k*spb,(beat+k)%2?.05:.09);
    t+=d*spb;beat+=d;ni++;
  }
}
function start(){
  if(!ac)setup();
  ac.resume();playing=true;
  if(!t||t<ac.currentTime)t=ac.currentTime+.15;
  master.gain.cancelScheduledValues(ac.currentTime);master.gain.setTargetAtTime(.55,ac.currentTime,.4);
  onSong(SONGS[si].n);clearInterval(timer);timer=setInterval(schedule,120);schedule();
}
function stop(){
  playing=false;clearInterval(timer);
  if(ac){master.gain.cancelScheduledValues(ac.currentTime);master.gain.setTargetAtTime(0,ac.currentTime,.15);
    setTimeout(()=>{if(!playing){ac.suspend();t=0;ni=0;beat=0}},700)}
}

function skip(){if(!playing)return;master.gain.cancelScheduledValues(ac.currentTime);master.gain.setValueAtTime(0,ac.currentTime);master.gain.setTargetAtTime(.55,ac.currentTime+.25,.2);
  si=pick(si);ni=0;beat=0;t=ac.currentTime+.3;onSong(SONGS[si].n)}
// gumb
const btn=document.getElementById('music'),lbl=document.getElementById('musicName'),nextB=document.getElementById('musicNext');
nextB.addEventListener('click',skip);
const KEY='advent-glazba';
const save=v=>{try{localStorage.setItem(KEY,v)}catch(e){}};
onSong=n=>{lbl.textContent=n};
function ui(){btn.setAttribute('aria-pressed',playing);btn.classList.toggle('on',playing);
  btn.querySelector('.mi').textContent=playing?'Ugasi glazbu':armed?'Glazba kreće na dodir':'Upali glazbu';
  btn.setAttribute('aria-label',playing?'Ugasi božićnu glazbu':'Upali božićnu glazbu');lbl.hidden=!playing;nextB.hidden=!playing}
btn.addEventListener('click',()=>{disarm();playing?stop():start();save(playing?'1':'0');ui()});
// glazba je uključena prema zadanim postavkama, osim ako ju je korisnik ugasio.
// Preglednici ne puštaju zvuk prije prve interakcije, pa kreće na prvi dodir, klik ili tipku.
let pref=null;try{pref=localStorage.getItem(KEY)}catch(e){}
let armed=pref!=='0';
const EV=['pointerup','keydown','touchend'];
function disarm(){if(!armed)return;armed=false;for(const e of EV)removeEventListener(e,go,true)}
function go(e){if(e.target.closest&&e.target.closest('#music,#musicNext'))return;if(e.type=='keydown'&&['Tab','Shift','Control','Alt','Meta'].includes(e.key))return;disarm();if(!playing){start();ui()}}
if(armed){for(const e of EV)addEventListener(e,go,true);
  // ako preglednik ipak dopušta zvuk odmah (npr. nakon ranijih posjeta), kreni odmah
  try{const t=new (window.AudioContext||window.webkitAudioContext)();if(t.state==='running'){t.close();disarm();start()}else t.close()}catch(e){}}
ui();
}
