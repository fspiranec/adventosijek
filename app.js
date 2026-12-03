{
document.getElementById('outer').innerHTML=OUT.map(o=>`<li><b>${o[0]}:</b> ${o[1]}</li>`).join('');

const LO0=18.669,LA0=45.5672,KX=77900,KY=111200,SQ=.62,W=(18.7025-LO0)*KX,H=(LA0-45.5535)*KY*SQ;
const P=(la,lo)=>[(lo-LO0)*KX,(LA0-la)*KY*SQ];
const pts=a=>a.map(([la,lo])=>P(la,lo).map(v=>v.toFixed(0)).join(',')).join(' ');
const MOV=!matchMedia('(prefers-reduced-motion: reduce)').matches;

// Tvrđa (približni obris utvrde)
const TVRDA=[[45.5629,18.6918],[45.5631,18.6990],[45.5618,18.7013],[45.5596,18.7012],[45.5589,18.6990],[45.5590,18.6922],[45.5610,18.6912]];
// nazivi ulica koje se ispisuju (najdulji odsječak; t = položaj uz odsječak)
const LBLS=['Europska avenija','Kapucinska ulica','Županijska ulica','Ulica kneza Trpimira','Ulica Josipa Jurja Strossmayera','Gornjodravska obala','Ulica cara Hadrijana','Vukovarska cesta','Reisnerova ulica','Ulica Stjepana Radića','Ulica Franje Kuhača','Trg Ljudevita Gaja'];

const svg=document.getElementById('map');
let g='';
g+=`<defs><radialGradient id="halo"><stop offset="0" stop-color="#ffc65c" stop-opacity=".55"/><stop offset="1" stop-color="#ffc65c" stop-opacity="0"/></radialGradient>
<radialGradient id="warm"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".5"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient>
<linearGradient id="ice" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e6f7fb"/><stop offset="1" stop-color="#9fd3e3"/></linearGradient>
<linearGradient id="brick" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b5523d"/><stop offset="1" stop-color="#8c3a2b"/></linearGradient>
<pattern id="snowdots" width="23" height="17" patternUnits="userSpaceOnUse"><circle cx="3" cy="4" r=".7" fill="#dfeee8"/><circle cx="14" cy="11" r=".5" fill="#dfeee8"/><circle cx="19" cy="2" r=".4" fill="#dfeee8"/></pattern>
<linearGradient id="glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d5f6b"/><stop offset="1" stop-color="#1b3138"/></linearGradient></defs>`;
g+=`<rect x="-2000" y="-2000" width="${W+4000}" height="${H+4000}" fill="#0a1d17"/>`;
// Drava
for(const r of GEO.river){g+=`<polyline points="${pts(r)}" fill="none" stroke="#0e2f3a" stroke-width="190" stroke-linejoin="round" stroke-linecap="round"/><polyline points="${pts(r)}" fill="none" stroke="#123b48" stroke-width="150" stroke-linejoin="round" stroke-linecap="round"/><polyline points="${pts(r)}" fill="none" stroke="#2b6276" stroke-width="2" stroke-dasharray="14 40" opacity=".5"/>`}
g+=`<polygon points="${pts(TVRDA)}" fill="#13362c" stroke="#2f5d4f" stroke-width="3"/>`;
for(const[n,p]of GEO.parks)g+=`<polygon points="${pts(p)}" fill="var(--park)" stroke="#1f5446" stroke-width="1.5"/>`;
const stw=c=>c>=6?14:c==5?11:c==4?8:6;
for(const s of GEO.st)g+=`<polyline class="street" points="${pts(s[2])}" stroke-width="${stw(s[1])+5}" stroke="#1a3a31"/>`;
for(const s of GEO.st)g+=`<polyline class="street" points="${pts(s[2])}" stroke-width="${stw(s[1])}"/>`;
for(const t of GEO.tram)g+=`<polyline points="${pts(t)}" fill="none" stroke="#5d7a70" stroke-width="3" opacity=".35"/><polyline points="${pts(t)}" fill="none" stroke="#14302a" stroke-width="1.4"/>`;
g+=`<rect x="-2000" y="-2000" width="${W+4000}" height="${H+4000}" fill="url(#snowdots)" opacity=".22" pointer-events="none"/>`;

// ---------- 3D scena ----------
let seed=11;const rnd=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const S=[];const add=(y,s)=>S.push([y,s]);
const f=n=>n.toFixed(1);
function box(x0,y0,x1,y1,h,top,front,o={}){
  let s=`<polygon points="${f(x0)},${f(y0-h)} ${f(x1)},${f(y0-h)} ${f(x1)},${f(y1-h)} ${f(x0)},${f(y1-h)}" fill="${top}"/>`;
  if(o.snow)s+=`<polygon points="${f(x0+1)},${f(y0-h+1)} ${f(x1-1)},${f(y0-h+1)} ${f(x1-1)},${f(y1-h-1)} ${f(x0+1)},${f(y1-h-1)}" fill="#e9f1ec" opacity="${o.snow}"/>`;
  s+=`<rect x="${f(x0)}" y="${f(y1-h)}" width="${f(x1-x0)}" height="${f(h)}" fill="${front}"/>`;
  if(o.win){for(let yy=y1-h+4;yy<y1-4;yy+=7)for(let xx=x0+3;xx<x1-4;xx+=6){const r=rnd();if(r<o.win)s+=`<rect x="${f(xx)}" y="${f(yy)}" width="2.6" height="3.4" fill="#ffd27a" opacity="${f(.45+r)}"/>`;else if(r<o.win+.3)s+=`<rect x="${f(xx)}" y="${f(yy)}" width="2.6" height="3.4" fill="#0e2620"/>`}}
  return s;
}
const pip=(pt,poly)=>{let c=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const[a,b]=P(...poly[i]),[cc,d]=P(...poly[j]);if(((b>pt[1])!=(d>pt[1]))&&(pt[0]<(cc-a)*(pt[1]-b)/(d-b)+a))c=!c}return c};
// segmenti ulica (da kućice ne stoje na cesti)
const SEG=[];for(const s of GEO.st){const q=s[2].map(a=>P(...a));for(let i=1;i<q.length;i++)SEG.push([q[i-1],q[i],stw(s[1])/2])}
const dseg=(p,[a,b])=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=dx*dx+dy*dy||1;let t=((p[0]-a[0])*dx+(p[1]-a[1])*dy)/l;t=Math.max(0,Math.min(1,t));return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)};
const offStreet=(p,m)=>SEG.every(s=>dseg(p,s)>s[2]+m);
// kuće (barokne kućice u Tvrđi, niske zgrade u središtu)
function house(x,y,w,h,wall){const d=7;
  return `<rect x="${f(x-w/2)}" y="${f(y-h)}" width="${f(w)}" height="${f(h)}" fill="${wall}"/>`+
   `<polygon points="${f(x-w/2-1.5)},${f(y-h)} ${f(x+w/2+1.5)},${f(y-h)} ${f(x+w/2-2)},${f(y-h-d)} ${f(x-w/2+2)},${f(y-h-d)}" fill="#e6eee9"/>`+
   `<rect x="${f(x-1.5)}" y="${f(y-h+3)}" width="3" height="3.4" fill="#ffd27a" opacity="${rnd()<.6?.9:.0}"/>`}
const avoid=[[45.56058,18.69577],[45.56092,18.69588],[45.56105,18.69387],[45.56083,18.67559],[45.55968,18.67673],[45.56154,18.67682]].map(a=>P(...a));
function scatter(poly,n,cols,hmin=7){const q=poly.map(a=>P(...a));const mx=Math.min(...q.map(v=>v[0])),Mx=Math.max(...q.map(v=>v[0])),my=Math.min(...q.map(v=>v[1])),My=Math.max(...q.map(v=>v[1]));
  let c=0,t=0;while(c<n&&t<3000){t++;const p=[mx+rnd()*(Mx-mx),my+rnd()*(My-my)];if(!pip(p,poly))continue;if(avoid.some(a=>Math.hypot(a[0]-p[0],(a[1]-p[1])*1.6)<34))continue;if(!offStreet(p,6))continue;
   add(p[1],house(p[0],p[1],12+rnd()*9,hmin+rnd()*5,cols[c%cols.length]));c++}}
scatter(TVRDA,44,['#e2c98f','#d9b878','#ecd7a6','#cfae72','#e8cf9a']);
scatter([[45.5630,18.6725],[45.5628,18.6835],[45.5600,18.6860],[45.5580,18.6840],[45.5570,18.6740],[45.5590,18.6705]],60,['#c9b48f','#b9a27c','#d6c4a0','#a88f6d','#cdb28a'],9);
// ulična rasvjeta uz glavne ulice
function lamp(x,y){return `<ellipse cx="${f(x)}" cy="${f(y)}" rx="11" ry="4.2" fill="url(#warm)"/><line x1="${f(x)}" y1="${f(y)}" x2="${f(x)}" y2="${f(y-7)}" stroke="#22322d" stroke-width=".9"/><circle cx="${f(x)}" cy="${f(y-7.4)}" r="1.15" fill="#ffe6a8"/>`}
for(const st of GEO.st){if(st[1]<5)continue;const q=st[2].map(a=>P(...a)),off=stw(st[1])/2+3;
  for(let i=0;i<q.length-1;i++){const[ax,ay]=q[i],[bx,by]=q[i+1],L2=Math.hypot(bx-ax,by-ay),nx=-(by-ay)/L2,ny=(bx-ax)/L2;
    for(let t2=30;t2<L2;t2+=80){const x=ax+(bx-ax)*t2/L2,y=ay+(by-ay)*t2/L2;add(y+ny*off,lamp(x+nx*off,y+ny*off));add(y-ny*off,lamp(x-nx*off,y-ny*off))}}}
// drveće
function tree(x,y,s=1){return `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${6*s}" ry="${2.4*s}" fill="#000" opacity=".25"/><rect x="${f(x-1)}" y="${f(y-6*s)}" width="2" height="${6*s}" fill="#3b2a1e"/>`+
  `<circle cx="${f(x)}" cy="${f(y-10*s)}" r="${6*s}" fill="#1e4a3d"/>`+Array.from({length:7},()=>`<circle cx="${f(x+(rnd()-.5)*10*s)}" cy="${f(y-10*s+(rnd()-.5)*9*s)}" r=".9" fill="#ffe3a0"/>`).join('')}
function xtree(x,y,h){let s=`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${h*.28}" ry="${h*.09}" fill="#000" opacity=".3"/><rect x="${f(x-1.5)}" y="${f(y-h*.12)}" width="3" height="${h*.12}" fill="#4a3020"/>`;
  for(let i=0;i<3;i++){const t=y-h*.1-i*h*.26,w=h*(.3-i*.07);s+=`<polygon points="${f(x-w)},${f(t)} ${f(x+w)},${f(t)} ${f(x)},${f(t-h*.42)}" fill="${i%2?'#1f6b4c':'#195c41'}"/>`}
  const c=['#e0465a','#ffc65c','#8fd3ff','#ffffff'];for(let i=0;i<h*.5;i++){const yy=y-h*.12-rnd()*h*.75,wd=(y-yy)/h*.3*h*.8;s+=`<circle cx="${f(x+(rnd()-.5)*wd)}" cy="${f(yy)}" r="${f(h*.03+.6)}" fill="${c[i%4]}"/>`}
  s+=`<polygon points="${f(x)},${f(y-h-4)} ${f(x+2)},${f(y-h+1)} ${f(x-2.6)},${f(y-h-2)} ${f(x+2.6)},${f(y-h-2)} ${f(x-2)},${f(y-h+1)}" fill="#ffd34d"/><circle cx="${f(x)}" cy="${f(y-h-1)}" r="${h*.35}" fill="url(#warm)"/>`;return s}
// drveće u parkovima (osim Držislavova, gdje je lunapark)
for(const[n,p]of GEO.parks){if(n=='Park kralja Držislava'||n=='Park lijeva obala Drave')continue;const q=p.map(a=>P(...a));const mx=Math.min(...q.map(v=>v[0])),Mx=Math.max(...q.map(v=>v[0])),my=Math.min(...q.map(v=>v[1])),My=Math.max(...q.map(v=>v[1]));
  const k=Math.min(14,Math.round((Mx-mx)*(My-my)/900));for(let i=0,t=0;i<k&&t<200;t++){const pt=[mx+rnd()*(Mx-mx),my+rnd()*(My-my)];if(!pip(pt,p)||!offStreet(pt,4))continue;add(pt[1],tree(pt[0],pt[1],.75+rnd()*.35));i++}}
// adventska kućica
function hut(x,y){const w=11,h=7;let s=`<ellipse cx="${f(x)}" cy="${f(y+.5)}" rx="8" ry="2" fill="#000" opacity=".3"/><rect x="${f(x-w/2)}" y="${f(y-h)}" width="${w}" height="${h}" fill="#7a4a2a"/><rect x="${f(x-w/2+1.5)}" y="${f(y-h+1.6)}" width="${w-3}" height="3.2" fill="#ffcf7a"/>`+
  `<polygon points="${f(x-w/2-2)},${f(y-h)} ${f(x+w/2+2)},${f(y-h)} ${f(x+w/2-1)},${f(y-h-6)} ${f(x-w/2+1)},${f(y-h-6)}" fill="#f1f5f2"/><rect x="${f(x-w/2-2)}" y="${f(y-h)}" width="${w+4}" height="1" fill="#c9d6cf"/>`;
  for(let i=0;i<5;i++)s+=`<circle cx="${f(x-w/2+i*w/4)}" cy="${f(y-h+.6)}" r=".75" fill="${['#ffc65c','#e0465a','#7df0c8'][i%3]}"/>`;return s}
const huts=[];
const rowH=(la,lo0,lo1,n)=>{const[a,y]=P(la,lo0),[b]=P(la,lo1);for(let i=0;i<n;i++)huts.push([a+(b-a)*i/(n-1||1),y])};
const rowV=(lo,la0,la1,n)=>{const[x,a]=P(la0,lo),[,b]=P(la1,lo);for(let i=0;i<n;i++)huts.push([x,a+(b-a)*i/(n-1||1)])};
const CL={};const cluster=(id,fn)=>{huts.length=0;fn();CL[id]=huts.slice()};
// 25 kućica na Trgu Svetog Trojstva
cluster('tvrda',()=>{rowH(45.56085,18.69505,18.69655,8);rowH(45.56025,18.69505,18.69655,8);rowV(18.6948,45.5607,45.5603,3);rowV(18.69675,45.56075,45.56035,3);rowH(45.56005,18.6953,18.6962,3)});
for(const[id,hs]of Object.entries(CL))for(const[x,y]of hs)add(y,`<g data-id="${id}" class="hut">${hut(x,y)}</g>`);
// borovi
for(const[la,lo,h]of[[45.56154,18.67682,44],[45.5607,18.6962,24],[45.5600,18.6948,18],[45.5596,18.6877,18]]){const[x,y]=P(la,lo);add(y,xtree(x,y,h))}
// orašari – stražari uz bor na Trgu Ante Starčevića i na Trgu Svetog Trojstva
function nutc(x,y,s=1){const k=v=>f(v*s);const X=v=>f(x+v*s),Y=v=>f(y+v*s);
  return `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${k(5)}" ry="${k(1.6)}" fill="#000" opacity=".35"/>`+
  `<rect x="${X(-3)}" y="${Y(-8)}" width="${k(2.6)}" height="${k(8)}" fill="#1d3f8a"/><rect x="${X(.4)}" y="${Y(-8)}" width="${k(2.6)}" height="${k(8)}" fill="#1d3f8a"/><rect x="${X(-3.4)}" y="${Y(-1.8)}" width="${k(6.8)}" height="${k(1.8)}" fill="#111"/>`+
  `<rect x="${X(-4)}" y="${Y(-17)}" width="${k(8)}" height="${k(9.5)}" rx="${k(1)}" fill="#c8232e"/><rect x="${X(-4)}" y="${Y(-10.4)}" width="${k(8)}" height="${k(1.3)}" fill="#f2f2f2"/><circle cx="${X(0)}" cy="${Y(-14)}" r="${k(.6)}" fill="#ffc65c"/>`+
  `<rect x="${X(-5.4)}" y="${Y(-16.6)}" width="${k(1.6)}" height="${k(7)}" rx="${k(.8)}" fill="#a81c26"/><rect x="${X(3.8)}" y="${Y(-16.6)}" width="${k(1.6)}" height="${k(7)}" rx="${k(.8)}" fill="#a81c26"/>`+
  `<line x1="${X(4.6)}" y1="${Y(-9)}" x2="${X(4.6)}" y2="${Y(-23)}" stroke="#d9a634" stroke-width="${k(.7)}"/>`+
  `<rect x="${X(-3)}" y="${Y(-23)}" width="${k(6)}" height="${k(6)}" rx="${k(.8)}" fill="#f3d6c0"/><circle cx="${X(-1.2)}" cy="${Y(-21)}" r="${k(.45)}" fill="#111"/><circle cx="${X(1.2)}" cy="${Y(-21)}" r="${k(.45)}" fill="#111"/>`+
  `<path d="M${X(-3)},${Y(-19.6)} q${k(1)},${k(3.6)} ${k(3)},${k(3.6)} q${k(2)},0 ${k(3)},${k(-3.6)}z" fill="#f2f2f2"/>`+
  `<rect x="${X(-3.4)}" y="${Y(-29.5)}" width="${k(6.8)}" height="${k(6.8)}" rx="${k(.8)}" fill="#111"/><rect x="${X(-3.4)}" y="${Y(-24.4)}" width="${k(6.8)}" height="${k(1.2)}" fill="#ffc65c"/><circle cx="${X(0)}" cy="${Y(-27)}" r="${k(.9)}" fill="#ffc65c"/>`}
for(const[la,lo,s]of[[45.56142,18.67640,.9],[45.56142,18.67724,.9],[45.56000,18.69500,.8],[45.56000,18.69660,.8]]){const[x,y]=P(la,lo);add(y,nutc(x,y,s))}
// --- znamenitosti ---
const LM=[];const lm=(la,lo,fn,name,dy=0)=>{const[x,y]=P(la,lo);add(y,fn(x,y));if(name)LM.push([x,y+dy,name])};
// Konkatedrala sv. Petra i Pavla – neogotika od crvene opeke, toranj 90 m
lm(45.56083,18.67559,(x,y)=>{let s=`<ellipse cx="${x}" cy="${y+2}" rx="44" ry="8" fill="#000" opacity=".3"/>`;
  s+=box(x-30,y-20,x+18,y,30,'#7a3326','url(#brick)');
  s+=`<polygon points="${x-31},${y-30} ${x+19},${y-30} ${x+15},${y-46} ${x-27},${y-46}" fill="#3e4a47"/>`;
  for(let i=0;i<5;i++)s+=`<path d="M${x-26+i*8.5},${y-6} v-14 a2.2,2.2 0 0 1 4.4,0 v14z" fill="#ffd27a" opacity=".7"/>`;
  s+=`<rect x="${x+16}" y="${y-110}" width="16" height="112" fill="url(#brick)"/><rect x="${x+16}" y="${y-110}" width="16" height="3" fill="#d9c7a0"/>`;
  s+=`<polygon points="${x+15},${y-110} ${x+33},${y-110} ${x+24},${y-176}" fill="#3e4a47"/>`;
  for(const dx of[16,32])s+=`<polygon points="${x+dx-2.5},${y-110} ${x+dx+2.5},${y-110} ${x+dx},${y-122}" fill="#6b2c21"/>`;
  for(let k=0;k<4;k++)s+=`<path d="M${x+21},${y-30-k*19} v-9 a3,3 0 0 1 6,0 v9z" fill="#ffd27a" opacity=".8"/>`;
  s+=`<circle cx="${x+24}" cy="${y-62}" r="4" fill="#f2e8c8"/><circle cx="${x+24}" cy="${y-178}" r="1.6" fill="#ffd34d"/><path d="M${x+20},${y} v-9 a4,4 0 0 1 8,0 v9z" fill="#3a2418"/>`;return s},'Konkatedrala',4);
// HNK Osijek – mletačko-maurski stil
lm(45.55968,18.67673,(x,y)=>{let s=box(x-22,y-16,x+22,y,26,'#a98f63','#e6cf9a',{win:.4});
  for(let i=0;i<5;i++)s+=`<path d="M${x-17+i*8},${y-2} v-10 q2.2,-4 4.4,0 v10z" fill="#8c3a2b"/>`;
  s+=`<rect x="${x-22}" y="${y-28}" width="44" height="2.4" fill="#c9a447"/>`;return s},'HNK',3);
// Kužni pil (zavjetni stup Presvetog Trojstva, 1729.)
lm(45.56049,18.69575,(x,y)=>`<ellipse cx="${x}" cy="${y+1}" rx="9" ry="3" fill="#000" opacity=".35"/><rect x="${x-6}" y="${y-7}" width="12" height="7" fill="#d8cfbf"/><rect x="${x-2.2}" y="${y-30}" width="4.4" height="23" fill="#e6dccb"/><circle cx="${x}" cy="${y-33}" r="3.4" fill="#e6dccb"/><path d="M${x-4},${y-36} l4,-6 4,6z" fill="#ffd34d"/><circle cx="${x}" cy="${y-24}" r="12" fill="url(#warm)"/>`,'Kužni pil',2);
// Glavna straža (Rektorat) s tornjićem
lm(45.56105,18.69590,(x,y)=>{let s=box(x-18,y-10,x+18,y,16,'#b49a5e','#ead39a',{win:.5});
  s+=`<rect x="${x-4}" y="${y-36}" width="8" height="20" fill="#ead39a"/><polygon points="${x-5},${y-36} ${x+5},${y-36} ${x},${y-46}" fill="#4f6b5c"/><circle cx="${x}" cy="${y-29}" r="2.2" fill="#fff6d8"/>`;
  for(let i=0;i<4;i++)s+=`<path d="M${x-14+i*8},${y} v-6 a2,2 0 0 1 4,0 v6z" fill="#7a5a3a"/>`;return s},'Rektorat',2);
// Crkva sv. Mihaela – dva barokna tornja
lm(45.56105,18.69387,(x,y)=>{let s=box(x-14,y-18,x+14,y,22,'#b4a07a','#efe2c4');
  for(const dx of[-10,10]){s+=`<rect x="${x+dx-4}" y="${y-48}" width="8" height="26" fill="#efe2c4"/><path d="M${x+dx-5},${y-48} q5,-10 10,0z" fill="#4f6b5c"/><rect x="${x+dx-.5}" y="${y-62}" width="1" height="6" fill="#ffd34d"/><circle cx="${x+dx}" cy="${y-55}" r="2.6" fill="#4f6b5c"/>`}
  s+=`<path d="M${x-3},${y} v-8 a3,3 0 0 1 6,0 v8z" fill="#5a4630"/><circle cx="${x}" cy="${y-14}" r="2.4" fill="#ffd27a"/>`;return s},'Sv. Mihael',2);
// Školjka – ljetna pozornica u Parku kralja Držislava
lm(45.55871,18.69301,(x,y)=>`<ellipse cx="${x}" cy="${y+1}" rx="16" ry="4" fill="#000" opacity=".3"/><path d="M${x-15},${y} a15,15 0 0 1 30,0z" fill="#e9e2cf"/>`+[0,1,2,3].map(i=>`<path d="M${x},${y} L${x-13+i*8.7},${y-9+Math.abs(1.5-i)*3}" stroke="#c9bfa6" stroke-width=".8"/>`).join('')+`<rect x="${x-15}" y="${y-1.5}" width="30" height="2" fill="#bfb497"/>`,'Školjka',2);
// Sokolski dom
lm(45.55815,18.68845,(x,y)=>box(x-14,y-10,x+14,y,18,'#9c8a6a','#d8c49c',{win:.45}),'Sokol',2);
// Kulturni centar
lm(45.55598,18.69519,(x,y)=>box(x-20,y-14,x+20,y,16,'#4b5e5a','#7f9690',{win:.5}),'Kulturni centar',2);
// klizalište Sokol Centar
{const[x,y]=P(45.5592,18.6878);let s=`<ellipse cx="${x}" cy="${y}" rx="30" ry="12" fill="#cfe9f2" opacity=".2"/><ellipse cx="${x}" cy="${y}" rx="26" ry="10" fill="url(#ice)" stroke="#fff" stroke-width="1.4" opacity=".92"/>`;
  const sk=['#e0465a','#2f5fa8','#ffc65c','#7a4a2a','#b48cff'];for(let i=0;i<8;i++){const t=rnd()*6.283,cx2=x+Math.cos(t)*18,cy2=y+Math.sin(t)*6;s+=`<rect x="${f(cx2-.9)}" y="${f(cy2-4)}" width="1.8" height="4" fill="${sk[i%5]}"/><circle cx="${f(cx2)}" cy="${f(cy2-5)}" r="1" fill="#f3d6c0"/>`}
  add(y+10,`<g data-id="sokol">${s}</g>`);LM.push([x,y+18,'Klizalište'])}
// adventski vijenac na Trgu Ante Starčevića
{const[x,y]=P(45.56128,18.67745);const sun=ADVENT_SUNDAYS.filter(d=>d<=iso(NOW)).length;
  let s=`<ellipse cx="${x}" cy="${y}" rx="18" ry="6" fill="#000" opacity=".3"/><ellipse cx="${x}" cy="${y-1}" rx="16" ry="5.5" fill="none" stroke="#1f6b4c" stroke-width="4.5"/>`;
  const pos=[[-12,-1],[-4,-5],[5,-5],[12,-1]];pos.forEach(([dx,dy],i)=>{s+=`<rect x="${f(x+dx-1.6)}" y="${f(y+dy-12)}" width="3.2" height="12" fill="#c8232e"/>`;if(i<sun)s+=`<path d="M${f(x+dx)},${f(y+dy-17)} q2,3 0,4.5 q-2,-1.5 0,-4.5z" fill="#ffd34d"/><circle cx="${f(x+dx)}" cy="${f(y+dy-14)}" r="9" fill="url(#warm)"/>`});
  add(y+3,s);LM.push([x,y+12,`Adventski vijenac (${sun}/4)`])}
// Pješački most preko Drave (viseći most)
{const[x,a]=P(45.56285,18.68528),[,b]=P(45.56470,18.68528);
  let s=`<rect x="${f(x-4)}" y="${f(a-2)}" width="8" height="${f(b-a+4)}" fill="#cfd8d4" transform="skewX(0)"/>`;
  s=`<line x1="${f(x)}" y1="${f(a)}" x2="${f(x)}" y2="${f(b)}" stroke="#dfe7e3" stroke-width="7"/><line x1="${f(x)}" y1="${f(a)}" x2="${f(x)}" y2="${f(b)}" stroke="#9fb0a9" stroke-width="1" stroke-dasharray="3 3"/>`;
  const mid=(a+b)/2;for(const yy of[a+30,b-30])s+=`<rect x="${f(x-6)}" y="${f(yy-40)}" width="3" height="40" fill="#f2f5f3"/><rect x="${f(x+3)}" y="${f(yy-40)}" width="3" height="40" fill="#e1e8e4"/><rect x="${f(x-6)}" y="${f(yy-40)}" width="12" height="2.4" fill="#f2f5f3"/>`;
  s+=`<path d="M${f(x)},${f(a)} L${f(x)},${f(a-12)} Q${f(x)},${f(mid-8)} ${f(x)},${f(b-12)} L${f(x)},${f(b)}" fill="none"/>`;
  s+=`<path d="M${f(x-4)},${f(a)} L${f(x-4)},${f(a-10)} L${f(x-4)},${f(a+30-40)} Q${f(x-12)},${f(mid)} ${f(x-4)},${f(b-30-40)}" fill="none" stroke="#c9d2ce" stroke-width=".8"/>`;
  for(let i=0;i<10;i++)s+=`<circle cx="${f(x+5.5)}" cy="${f(a+(b-a)*(i+.5)/10)}" r="1" fill="${['#ffc65c','#e0465a','#8fd3ff'][i%3]}"/>`;
  add(b,s);LM.push([x+30,(a+b)/2,'Pješački most'])}
// lunapark: mali vrtuljak uz kotač
{const[x,y]=P(45.55800,18.69180);add(y,`<ellipse cx="${x}" cy="${y}" rx="12" ry="4" fill="#3a2a4a"/><rect x="${x-.8}" y="${y-16}" width="1.6" height="16" fill="#d9a634"/><path d="M${x-13},${y-14} q13,-10 26,0z" fill="#e0465a"/><path d="M${x-13},${y-14} q6.5,-3 13,0 q6.5,-3 13,0" fill="#f2f2f2"/>`+[-9,-3,3,9].map((d,i)=>`<rect x="${x+d-1.6}" y="${y-8}" width="3.2" height="4" rx="1" fill="${['#ffc65c','#7df0c8','#8fd3ff','#b48cff'][i]}"/>`).join(''))}
S.sort((a,b)=>a[0]-b[0]);
g+=S.map(a=>a[1]).join('');
// ---------- živi detalji ----------
{const D=a=>'M'+a.map(p=>p.map(f).join(',')).join(' L');
 let s='<g class="live" pointer-events="none">';
 // panoramski kotač (rotira)
 {const[x,y]=P(45.55840,18.69225),R=30,cx=x,cy=y-R-6;let w=`<g>`;
  for(let i=0;i<12;i++){const a=i/12*6.283;w+=`<line x1="0" y1="0" x2="${f(Math.cos(a)*R)}" y2="${f(Math.sin(a)*R)}" stroke="#d8dee0" stroke-width=".6"/>`}
  w+=`<circle r="${R}" fill="none" stroke="#e9eef0" stroke-width="1.6"/><circle r="${R-3}" fill="none" stroke="#ffc65c" stroke-width=".8" stroke-dasharray="1.5 3"/>`;
  const cabs=[];for(let i=0;i<12;i++){const a=i/12*6.283;cabs.push([Math.cos(a)*R,Math.sin(a)*R,['#e0465a','#ffc65c','#7df0c8','#8fd3ff'][i%4]])}
  const rot=MOV?`<animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="60s" repeatCount="indefinite"/>`:'';
  // kabine ostaju uspravne: svaka se okreće suprotno
  const crot=MOV?`<animateTransform attributeName="transform" type="rotate" from="0" to="-360" dur="60s" repeatCount="indefinite"/>`:'';
  w+=cabs.map(([cx2,cy2,c])=>`<g transform="translate(${f(cx2)},${f(cy2)})"><g>${crot}<rect x="-2.6" y="0" width="5.2" height="4.6" rx="1.2" fill="${c}"/><rect x="-1.6" y=".9" width="3.2" height="1.8" fill="#fff6d8"/></g></g>`).join('')+rot+'</g>';
  s+=`<g transform="translate(${f(cx)},${f(cy)})"><circle r="${R+12}" fill="url(#warm)" opacity=".6"/><line x1="-14" y1="${R+6}" x2="0" y2="0" stroke="#9aa6a9" stroke-width="2"/><line x1="14" y1="${R+6}" x2="0" y2="0" stroke="#9aa6a9" stroke-width="2"/>${w}<circle r="2.4" fill="#ffd34d"/></g>`;
  LM.push([cx,y+4,'Panoramski kotač'])}
 // klizači
 if(MOV){const[x,y]=P(45.5592,18.6878),sk=['#e0465a','#2f5fa8','#ffc65c','#b48cff','#7df0c8'];
  for(let i=0;i<5;i++){const rx=20-i*2.5,ry=7-i*.8,dir=i%2;const p=`M${f(x-rx)},${f(y)} a${rx},${ry} 0 1,${dir} ${f(2*rx)},0 a${rx},${ry} 0 1,${dir} ${f(-2*rx)},0`;
   s+=`<g><rect x="-.9" y="-4" width="1.8" height="4" fill="${sk[i]}"/><circle cy="-5" r="1" fill="#f3d6c0"/><animateMotion dur="${10+i*1.4}s" begin="-${i*2}s" repeatCount="indefinite" path="${p}"/></g>`}}
 // labudovi na Dravi
 {const sw=`<ellipse cx="0" cy="0" rx="4" ry="1.8" fill="#f4f7f5"/><path d="M2.6,-.6 q1.4,-4.2 -.2,-6 q1.6,-.4 2.4,.6" fill="none" stroke="#f4f7f5" stroke-width="1.1" stroke-linecap="round"/><path d="M4.6,-5.6 l1.6,.5 -1.4,.6z" fill="#e8812e"/><ellipse cx="0" cy="1.6" rx="5" ry="1" fill="#2b6276" opacity=".5"/>`;
  for(const[la,lo0,lo1,dur,b]of[[45.5644,18.6800,18.6900,90,0],[45.5641,18.6810,18.6880,70,-20],[45.5647,18.6930,18.7000,80,-35]]){const[a,y]=P(la,lo0),[c]=P(la,lo1);
   s+=MOV?`<g>${sw}<animateMotion dur="${dur}s" begin="${b}s" repeatCount="indefinite" calcMode="linear" keyPoints="0;1;1;0;0" keyTimes="0;.45;.5;.95;1" path="M${f(a)},${f(y)} L${f(c)},${f(y)}"/></g>`:`<g transform="translate(${f(a)},${f(y)})">${sw}</g>`}}
 // božićni tramvaj: Trg Ante Starčevića – Europska avenija – Tvrđa i natrag
 {let w=GEO.tram.find(t=>Math.abs(t[0][0]-45.5614)<.0002&&Math.abs(t[0][1]-18.67724)<.0002)||GEO.tram[0];
  const cut=w.findIndex(p=>p[1]>18.7005);if(cut>0)w=w.slice(0,cut);
  const R=w.map(a=>P(...a)),path=[...R,...R.slice(0,-1).reverse()];let L2=0;for(let i=1;i<path.length;i++)L2+=Math.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]);
  const cols=['#e0465a','#ffc65c','#7df0c8','#8fd3ff'];
  let tr=`<ellipse cx="17" cy="0" rx="9" ry="5" fill="url(#warm)"/><rect x="-15" y="-4.2" width="30" height="8.4" rx="3" fill="#000" opacity=".35" transform="translate(1,1.5)"/><rect x="-15" y="-4.2" width="30" height="8.4" rx="3" fill="#c8232e"/><rect x="-13" y="-2.2" width="26" height="4.4" rx="1.5" fill="#f2ead8"/><line x1="0" y1="-4.2" x2="0" y2="4.2" stroke="#8c1820" stroke-width=".8"/>`;
  for(let i=0;i<9;i++)for(const yy of[-4.2,4.2])tr+=`<circle class="tl" style="animation-delay:${((i*.41+(yy>0?.7:0))%2).toFixed(2)}s" cx="${f(-13+i*3.25)}" cy="${yy}" r="1.1" fill="${cols[(i+(yy>0?2:0))%4]}"/>`;
  tr+=`<path d="M-4,0 l3,-1.8 v3.6z M6,0 l-2.4,-1.6 v3.2z" fill="#1f6b4c"/><circle cx="-1" cy="0" r=".7" fill="#ffd34d"/><circle cx="15" cy="-2.4" r=".9" fill="#fff6d8"/><circle cx="15" cy="2.4" r=".9" fill="#fff6d8"/>`;
  s+=MOV?`<g>${tr}<animateMotion dur="${Math.round(L2/40)}s" repeatCount="indefinite" rotate="auto" path="${D(path)}"/></g>`:`<g transform="translate(${f(R[2][0])},${f(R[2][1])})">${tr}</g>`}
 g+=s+'</g>'}
// nazivi
// nazivi ulica: na sredini najduljeg odsječka, položeni uz ulicu (uvijek uspravno čitljivo)
const ST=LBLS.map(n=>{let best=null,bl=0;for(const s of GEO.st){if(s[0]!=n)continue;const q=s[2].map(a=>P(...a));for(let i=0;i<q.length-1;i++){const l=Math.hypot(q[i+1][0]-q[i][0],q[i+1][1]-q[i][1]);if(l>bl){bl=l;best=[s[2][i],s[2][i+1]]}}}return best&&bl>60?[n.replace(/^Ulica /,''),best]:null}).filter(Boolean);
for(const s of ST){const q=s[1].map(a=>P(...a));let bi=0,bl=0;
  for(let i=0;i<q.length-1;i++){const l=Math.hypot(q[i+1][0]-q[i][0],q[i+1][1]-q[i][1]);if(l>bl){bl=l;bi=i}}
  const[ax,ay]=q[bi],[bx,by]=q[bi+1];let ang=Math.atan2(by-ay,bx-ax)*180/Math.PI;if(ang>90)ang-=180;if(ang<-90)ang+=180;
  const t=s[4]??.5,x=ax+(bx-ax)*t,y=ay+(by-ay)*t;
  g+=`<text class="sname" x="${f(x)}" y="${f(y)}" dy=".35em" text-anchor="middle" transform="rotate(${f(ang)} ${f(x)} ${f(y)})">${s[0]}</text>`}
for(const[x,y,n]of LM)if(n)g+=`<text class="lmname" x="${f(x)}" y="${f(y+8)}" text-anchor="middle">${n}</text>`;
const AREA=[['Gornji grad',45.5627,18.6760],['Tvrđa',45.5626,18.6968],['Drava',45.5652,18.6770],['Lijeva obala',45.5668,18.6930]];
for(const a of AREA){const[x,y]=P(a[1],a[2]);g+=`<text class="area" x="${x}" y="${y}" text-anchor="middle">${a[0]}</text>`}
g+=`<g id="bulbs"></g>`;
svg.innerHTML=g;

// stanje
const on=new Set(Object.keys(CATS));let day=null,day2=null,mode='all',sel=null,q='';
// odabrani dani: day (početak) .. day2 (kraj, ili isti dan)
const addD=(d,n)=>{const x=new Date(d+'T12:00');x.setDate(x.getDate()+n);return iso(x)};
const days=()=>{if(!day)return[];const r=[];for(let d=day;d<=(day2||day);d=addD(d,1))r.push(d);return r};
const rangeTxt=()=>!day?'':!day2||day2==day?fmt(day):day.slice(5,7)==day2.slice(5,7)?`${+day.slice(8)}. – ${fmt(day2)}`:`${fmt(day)} – ${fmt(day2)}`;
const today=iso(NOW),todayIn=today>=SEASON[0]&&today<=SEASON[1]?today:SEASON[0];
const dIn=document.getElementById('date');
function evOn(l,d){
  const r=l.e.filter(e=>e[1]?(d>=e[0]&&d<=e[1]):e[0]==d);
  if(l.wk&&d>=SEASON[0]&&d<=SEASON[1]){const w=new Date(d).getDay();if(l.wk[w])r.push(['','',l.wk[w][0],l.wk[w][1]]);}
  return r;
}
function visible(){
  return L.filter(l=>on.has(l.c)&&(!day||days().some(d=>evOn(l,d).length))&&(!q||(l.n+' '+l.w+' '+l.e.map(e=>e[3]).join(' ')+' '+(l.g||[]).map(r=>r[0]).join(' ')).toLowerCase().includes(q)));
}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tkey=t=>t=='podne'?'12:00':/^\d/.test(t)?t.padStart(5,'0'):'99'+t;
function fmt(d){const[y,m,dd]=d.split('-');return `${+dd}. ${+m}.`}
let lastK=0;
let lastV=[];
function renderMap(v=visible()){
  lastV=v;const ids=new Set(v.map(l=>l.id)),K=vb.w/(svg.clientWidth||800);lastK=K;
  let b='';
  for(const l of L){
    const[x,y]=P(l.la,l.lo),act=ids.has(l.id),s=sel==l.id,col=CATS[l.c].c;
    b+=`<g data-id="${l.id}" style="cursor:pointer;opacity:${act?1:.12};pointer-events:${act?"auto":"none"}" tabindex="${act?0:-1}" role="button" aria-label="${esc(l.n)}"><title>${esc(l.n)}</title>`;
    if(act)b+=`<circle class="glow" cx="${x}" cy="${y}" r="${(s?46:30)*K}" fill="url(#halo)"/>`;
    b+=`<circle class="bulb" cx="${x}" cy="${y}" r="${(s?9:6.5)*K}" fill="${col}" stroke="${s?'#fff':'#0a1d17'}" stroke-width="${2*K}"/>`;
    b+=`<circle cx="${x}" cy="${y}" r="${16*K}" fill="transparent"/></g>`;
  }
  // oznake samo za aktivne, s jednostavnim izbjegavanjem preklapanja
  // nazivi znamenitosti (vidljivi na bližem zumu) su prepreke za oznake lokacija
  const placed=K>1.05?[]:LM.filter(m=>m[2]).map(([lx,ly,n])=>{const w=n.length*6.2*K;return[lx-w/2,ly+8*K-10*K,lx+w/2,ly+8*K+3*K]});
  for(const l of v){const[x,y]=P(l.la,l.lo);const t=l.n.split(' – ')[0];const w=t.length*7*K;
    let ok=null;for(const[dx,dy,a]of[[12*K,5*K,'start'],[-12*K,5*K,'end'],[0,-14*K,'middle'],[0,22*K,'middle']]){
      const x0=a=='start'?x+dx:a=='end'?x+dx-w:x-w/2,y0=y+dy-12*K,box=[x0,y0,x0+w,y0+16*K];
      if(!placed.some(p=>box[0]<p[2]&&box[2]>p[0]&&box[1]<p[3]&&box[3]>p[1])&&!L.some(o=>{const[ox,oy]=P(o.la,o.lo);return ox>box[0]-6*K&&ox<box[2]+6*K&&oy>box[1]-6*K&&oy<box[3]+6*K})){ok=[x+dx,y+dy,a,box];break}}
    if(ok||sel==l.id){if(!ok)ok=[x+12*K,y+5*K,'start',[0,0,0,0]];placed.push(ok[3]);b+=`<text class="lbl" x="${ok[0]}" y="${ok[1]}" text-anchor="${ok[2]}" data-zoomlbl>${esc(t)}</text>`}}
  document.getElementById('bulbs').innerHTML=b;
  scaleLabels();edges();
}
// strelice uz rub karte za aktivne lokacije koje su izvan prikaza (npr. Kvatrić)
function edges(){const box=document.getElementById('edges'),cw=svg.clientWidth,ch=svg.clientHeight;if(!cw)return;
  const cx=vb.x+vb.w/2,cy=vb.y+vb.h/2,pad=8*vb.w/cw,used=[];let h='';
  for(const l of lastV){const[x,y]=P(l.la,l.lo);if(x>vb.x+pad&&x<vb.x+vb.w-pad&&y>vb.y+pad&&y<vb.y+vb.h-pad)continue;
    const dx=x-cx,dy=y-cy,s=Math.min(Math.abs((vb.w/2)/(dx||1e-9)),Math.abs((vb.h/2)/(dy||1e-9)));
    let px=(cx+dx*s-vb.x)/vb.w*cw,py=(cy+dy*s-vb.y)/vb.h*ch;px=Math.max(70,Math.min(cw-70,px));py=Math.max(70,Math.min(ch-26,py));
    if(used.some(u=>Math.abs(u[0]-px)<120&&Math.abs(u[1]-py)<34))continue;used.push([px,py]);
    const ang=Math.atan2(dy,dx)*180/Math.PI,nm=l.n.includes(' – ')?l.n.split(' – ')[1]:l.n;
    h+=`<button class="edge" data-id="${l.id}" style="left:${px}px;top:${py}px" title="${esc(l.n)}"><i style="background:${CATS[l.c].c}"></i>${esc(nm)}<b style="transform:rotate(${ang.toFixed(0)}deg)">➜</b></button>`}
  box.innerHTML=h}
function render(){
  const v=visible();renderMap(v);
  const hint=(day||on.size<Object.keys(CATS).length||q)&&v.length<L.length?`<li class="lhint"><span>Prikazano ${v.length} od ${L.length} lokacija${day?' za '+rangeTxt():''}</span><button id="showall">Prikaži sve</button></li>`:'';
  document.getElementById('list').innerHTML=hint+(v.length?v.map(l=>{
    let ev=l.w;
    if(day&&!day2)ev=evOn(l,day).map(e=>`${e[2]?e[2]+' ':''}${e[3]}`).join(' · ');
    else if(day){const ds=days(),one=ds.flatMap(d=>evOn(l,d).filter(e=>!e[4]&&!(e[0]==='')).map(e=>`${fmt(d)} ${e[2]?e[2]+' ':''}${e[3]}`));
      ev=one.length?one.slice(0,3).join(' · ')+(one.length>3?` · +${one.length-3}`:''):[...new Set(ds.flatMap(d=>evOn(l,d).map(e=>(e[2]&&e[0]===''?e[2]+' ':'')+e[3])))].join(' · ')}
    return `<li><button data-id="${l.id}"><span class="dot" style="background:${CATS[l.c].c}"></span><span><b>${esc(l.n)}</b>${l.g?'<span class="tag">cjenik</span>':''}<small>${esc(ev)}</small></span></button></li>`}).join('')
    :'<li class="mut" style="padding:10px 0">Nema lokacija za odabrane filtre.</li>');
  // Program: neovisno o filtrima karte – svi događaji za odabrane dane
  const out=document.getElementById('dayout');
  if(day){const multi=day2&&day2!=day,pv=L.filter(l=>days().some(d=>evOn(l,d).length));let h='';
    for(const d of days()){const sp=pv.flatMap(l=>evOn(l,d).filter(e=>!e[4]).map(e=>[e[2]||'tijekom dana',e[3],l.n,l.id])).sort((a,b)=>tkey(a[0]).localeCompare(tkey(b[0])));
      if(multi&&sp.length)h+=`<div class="dhead">${['Nedjelja','Ponedjeljak','Utorak','Srijeda','Četvrtak','Petak','Subota'][new Date(d+'T12:00').getDay()]}, ${fmt(d)}${d==today?'<span class="today">danas</span>':''}</div>`;
      h+=sp.map(e=>`<button class="ev" data-id="${e[3]}"><time>${esc(e[0])}</time><span>${esc(e[1])}<small>${esc(e[2])} ›</small></span></button>`).join('')}
    const allday=pv.filter(l=>days().some(d=>evOn(l,d).some(e=>e[4])));
    out.innerHTML=`<p class="psum"><b>${rangeTxt()}</b>${!multi&&day==today?'<span class="today">danas</span>':''} · ${pv.length} aktivnih lokacija</p>`+(h||'<p class="mut">Nema događanja s točnim satom.</p>')+
      (allday.length?`<div class="dhead">Otvoreno cijeli dan</div><div class="allday">${allday.map(l=>`<button data-id="${l.id}"><i style="background:${CATS[l.c].c}"></i>${esc(l.n.split(' – ')[0])}</button>`).join('')}</div>`:'')}
  else out.innerHTML='<p class="mut">Odaberi <b>Danas</b>, <b>Vikend</b>, <b>Tjedan</b> ili datum gore i ovdje se pojavi program po satima.</p>';
  document.getElementById('chips').innerHTML=Object.entries(CATS).map(([k,c])=>`<button class="chip" data-cat="${k}" aria-pressed="${on.has(k)}"><i style="background:${c.c}"></i>${c.n}</button>`).join('');
  for(const b of document.querySelectorAll('.seg [data-mode]'))b.setAttribute('aria-pressed',b.dataset.mode==mode);
}
function menu(g){return `<table class="menu">${g.map(r=>`<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join('')}</table>`}
document.getElementById('gastro').innerHTML=L.filter(l=>l.g).map(l=>`<details class="gz"><summary>${esc(l.n)} <span class="mut" style="font:14px Figtree,sans-serif">${l.g.length} stavki</span></summary>${menu(l.g)}</details>`).join('');
function show(id){
  const jump=tab!='karta';if(jump)setTab('karta',{hash:false});
  ensureFit();
  sel=id;const l=L.find(x=>x.id==id),d=document.getElementById('detail');
  const evs=l.e.filter(e=>!e[4]).sort((a,b)=>a[0].localeCompare(b[0]));
  const runs=l.e.filter(e=>e[4]);
  d.hidden=false;
  const maps=`https://www.google.com/maps/dir/?api=1&destination=${l.la},${l.lo}&travelmode=walking`;
  d.innerHTML=`<div class="grab" aria-hidden="true"></div><button class="close" aria-label="Zatvori">×</button><span class="dot" style="display:inline-block;background:${CATS[l.c].c}"></span> <span class="meta">${CATS[l.c].n}</span><h2>${esc(l.n)}</h2><p>${esc(l.w)}</p>`+
   `<div class="acts"><a href="${maps}" target="_blank" rel="noopener">Upute do lokacije ↗</a><button class="share">Podijeli</button></div>`+
   (runs.length?`<p class="meta">${runs.map(e=>`${esc(e[3])}: ${fmt(e[0])} – ${fmt(e[1])}`).join('<br>')}</p>`:'')+
   (l.wk?`<p class="meta">${Object.values(l.wk).map(w=>esc(w[1])+' ('+esc(w[0])+')').join(' · ')}</p>`:'')+
   (evs.length?evs.map(e=>`<div class="ev"><time>${fmt(e[0])}</time><span>${e[2]?'<b>'+esc(e[2])+'</b> ':''}${esc(e[3])}</span></div>`).join(''):'')+
   (l.g?`<h3 style="font-size:19px;margin-top:14px">Cjenik</h3>`+menu(l.g)+`<button class="tocij">Sve cijene ›</button>`:'');
  render();
  const[x,y]=P(l.la,l.lo),mob=matchMedia('(max-width:900px)').matches;
  if(mob){vb.x=x-vb.w/2;vb.y=y-vb.h*.28;setVB();document.getElementById('mapbox').scrollIntoView({behavior:jump?'auto':'smooth',block:'start'})}
  else if(x<vb.x||x>vb.x+vb.w||y<vb.y||y>vb.y+vb.h){vb.x=x-vb.w/2;vb.y=y-vb.h/2;setVB()}
  if(location.hash.slice(1)!==id)history.replaceState(null,'','#'+id);
  if(!mob)d.scrollIntoView({block:'nearest'});
  d.querySelector('.close').focus({preventScroll:true});
}
// tabovi: Karta / Program / Cijene (#program i #cijene u adresi)
const TABS=['karta','program','cijene'];let tab='karta';
// karta skrivena pri učitavanju nema veličinu: namjesti prikaz čim postane vidljiva
function ensureFit(){if(!fit.done&&svg.clientWidth&&svg.clientHeight){fit();fit.done=1;renderMap()}}
function setTab(t,o={}){tab=t;document.body.dataset.tab=t;
  for(const b of document.querySelectorAll('.tabs [data-tab]'))b.setAttribute('aria-selected',b.dataset.tab==t);
  for(const p of document.querySelectorAll('[data-pane]'))p.hidden=!p.dataset.pane.split(' ').includes(t);
  if(t=='karta')ensureFit();
  if(t!='karta'&&sel){sel=null;document.getElementById('detail').hidden=true;renderMap()}
  if(o.hash!==false){const h=t=='karta'?'':'#'+t;if(location.hash!=h)history.replaceState(null,'',location.pathname+location.search+h)}
  if(o.scroll){const tb=document.querySelector('.toolbar'),y=tb.getBoundingClientRect().top+scrollY-8;if(scrollY>y||matchMedia('(max-width:900px)').matches)scrollTo({top:Math.max(0,y),behavior:'smooth'})}}
document.querySelector('.tabs').addEventListener('click',e=>{const b=e.target.closest('[data-tab]');if(b)setTab(b.dataset.tab,{scroll:true})});
document.getElementById('dayout').addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(b)show(b.dataset.id)});
function hide(){const d=document.getElementById('detail');if(d.hidden)return;sel=null;d.hidden=true;history.replaceState(null,'',location.pathname+location.search);render()}
// pan/zoom
const vb={x:0,y:0,w:W,h:H};
let rq=0;function setVB(){svg.setAttribute('viewBox',`${vb.x} ${vb.y} ${vb.w} ${vb.h}`);if(!rq)rq=requestAnimationFrame(()=>{rq=0;if(!window.__r)return;if(Math.abs(vb.w/(svg.clientWidth||800)-lastK)>1e-6)renderMap();else edges()})}
function scaleLabels(){const k=vb.w/(svg.clientWidth||800);svg.style.setProperty('--k',k);
  for(const t of svg.querySelectorAll('.lbl,.sname,.area,.lmname'))t.style.fontSize=(t.classList.contains('area')?16:t.classList.contains('sname')?11:t.classList.contains('lmname')?11:13)*k+'px';
  for(const t of svg.querySelectorAll('.lmname')){t.style.strokeWidth=3*k+'px';t.style.display=k>1.05?'none':''}
  for(const t of svg.querySelectorAll('.lbl'))t.style.strokeWidth=4*k+'px';}
function zoom(f,cx=vb.x+vb.w/2,cy=vb.y+vb.h/2){const nw=Math.min(W*1.4,Math.max(160,vb.w*f));const r=nw/vb.w;vb.x=cx-(cx-vb.x)*r;vb.y=cy-(cy-vb.y)*r;vb.w=nw;vb.h*=r;setVB()}
function fit(){if(!svg.clientWidth||!svg.clientHeight)return;const a=svg.clientWidth/svg.clientHeight;
  // centar na jezgru (Gornji grad – Tomislavac)
  const narrow=a<1;
  const[x1,y1]=narrow?P(45.5640,18.6880):P(45.5660,18.6720),[x2,y2]=narrow?P(45.5575,18.7000):P(45.5552,18.7010);let w=x2-x1,h=y2-y1;
  if(w/h<a)w=h*a;else h=w/a;vb.x=(x1+x2-w)/2;vb.y=(y1+y2-h)/2;vb.w=w;vb.h=h;setVB()}
const pt=e=>{const r=svg.getBoundingClientRect();return[vb.x+(e.clientX-r.left)/r.width*vb.w,vb.y+(e.clientY-r.top)/r.height*vb.h]};
svg.addEventListener('wheel',e=>{e.preventDefault();const dy=e.deltaMode?e.deltaY*40:e.deltaY;zoom(Math.exp(Math.max(-1,Math.min(1,dy*.0025))),...pt(e))},{passive:false});
const ptrs=new Map();let last=null,moved=0,pinch=0;
svg.addEventListener('pointerdown',e=>{svg.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,[e.clientX,e.clientY]);last=[e.clientX,e.clientY];moved=0;svg.classList.add('drag')});
svg.addEventListener('pointermove',e=>{if(!ptrs.has(e.pointerId))return;ptrs.set(e.pointerId,[e.clientX,e.clientY]);const r=svg.getBoundingClientRect();
  if(ptrs.size==2){const[a,b]=[...ptrs.values()];const d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)zoom(pinch/d,...pt({clientX:(a[0]+b[0])/2,clientY:(a[1]+b[1])/2}));pinch=d;moved=99;return}
  const dx=e.clientX-last[0],dy=e.clientY-last[1];moved+=Math.abs(dx)+Math.abs(dy);vb.x-=dx/r.width*vb.w;vb.y-=dy/r.height*vb.h;last=[e.clientX,e.clientY];setVB()});
const up=e=>{ptrs.delete(e.pointerId);if(ptrs.size<2)pinch=0;if(!ptrs.size)svg.classList.remove('drag');
  if(e.type=='pointerup'&&moved<6){const t=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-id]');if(t)show(t.dataset.id)}};
svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);
svg.addEventListener('keydown',e=>{const t=e.target.closest('[data-id]');if(t&&(e.key=='Enter'||e.key==' ')){e.preventDefault();show(t.dataset.id)}});
document.getElementById('edges').addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(b)show(b.dataset.id)});
document.getElementById('zin').onclick=()=>zoom(1/1.4);document.getElementById('zout').onclick=()=>zoom(1.4);document.getElementById('zre').onclick=fit;
// kontrole
document.getElementById('chips').addEventListener('click',e=>{const b=e.target.closest('[data-cat]');if(!b)return;const k=b.dataset.cat,all=on.size==Object.keys(CATS).length;
  if(all){on.clear();on.add(k)}else if(on.has(k)){on.delete(k);if(!on.size)Object.keys(CATS).forEach(c=>on.add(c))}else on.add(k);render()});
document.getElementById('list').addEventListener('click',e=>{if(e.target.closest('#showall')){day=day2=null;mode='all';dIn.value='';q='';document.getElementById('search').value='';Object.keys(CATS).forEach(c=>on.add(c));render();return}const b=e.target.closest('[data-id]');if(b)show(b.dataset.id)});
// napomena o shematskom prikazu nestaje nakon prvog dodira karte ili 8 s
{const n=document.querySelector('.note'),go=()=>n.classList.add('gone');svg.addEventListener('pointerdown',go,{once:true});svg.addEventListener('wheel',go,{once:true});setTimeout(go,8000)}
document.getElementById('detail').addEventListener('click',async e=>{
  if(e.target.closest('.close'))hide();
  if(e.target.closest('.tocij')){setTab('cijene',{scroll:true});return}
  const sb=e.target.closest('.share');if(sb){const l=L.find(x=>x.id==sel),url=location.href;
    try{if(navigator.share)await navigator.share({title:l.n,text:'Advent u Osijeku: '+l.n,url});else{await navigator.clipboard.writeText(url);sb.textContent='Poveznica kopirana ✓'}}catch(err){}}
});
addEventListener('keydown',e=>{if(e.key=='Escape')hide()});
addEventListener('hashchange',()=>{const id=location.hash.slice(1);if(TABS.includes(id))setTab(id,{hash:false});else if(L.some(l=>l.id==id))show(id);else{setTab('karta',{hash:false});hide()}});
document.getElementById('search').addEventListener('input',e=>{q=e.target.value.trim().toLowerCase();render()});
const setDay=d=>{day=d;day2=null;mode=!d?'all':d==todayIn?'today':null;dIn.value=d||'';render()};
dIn.addEventListener('change',()=>setDay(dIn.value||null));
const step=n=>{const d=new Date(day||today);d.setDate(d.getDate()+n);setDay(iso(d))};
document.getElementById('prev').onclick=()=>step(-1);document.getElementById('next').onclick=()=>step(1);
// predefinirani rasponi (računaju se od danas; izvan sezone od 28. 11.)
const clampD=d=>d<SEASON[0]?SEASON[0]:d>SEASON[1]?SEASON[1]:d;
function setMode(m){const t=todayIn,wd=new Date(t+'T12:00').getDay();
  if(m=='all'){setDay(null);return}
  if(m=='today'){setDay(t);return}
  let a=t,b=t;
  if(m=='3')b=addD(t,2);
  if(m=='wknd'){if(wd==0){a=b=t}else if(wd==6){b=addD(t,1)}else{a=addD(t,6-wd);b=addD(a,1)}}
  if(m=='week')b=addD(t,wd==0?0:7-wd);
  day=clampD(a);day2=clampD(b);mode=m;dIn.value=day;render()}
document.querySelector('.seg').addEventListener('click',e=>{const b=e.target.closest('[data-mode]');if(b)setMode(b.dataset.mode)});
if(svg.clientWidth&&svg.clientHeight){fit();fit.done=1}
new ResizeObserver(()=>{if(!svg.clientWidth||!svg.clientHeight)return;if(!fit.done){fit();fit.done=1}else{vb.h=vb.w*svg.clientHeight/svg.clientWidth;setVB()}}).observe(svg);
// girlanda
{const gs=document.getElementById('garland');const draw=()=>{const W2=gs.clientWidth,n=Math.max(8,Math.round(W2/56));const cols=['#ffc65c','#e0465a','#7df0c8','#8fd3ff','#ffc65c'];
 let d=`<path d="M0,8 ${Array.from({length:n},(_,i)=>{const x0=i*W2/n,x1=(i+1)*W2/n;return `Q${(x0+x1)/2},34 ${x1},8`}).join(' ')}" fill="none" stroke="#2f5d4f" stroke-width="2"/>`;
 for(let i=0;i<n;i++){const x=(i+.5)*W2/n,y=21,c=cols[i%cols.length];d+=`<rect x="${x-2.5}" y="${y-4}" width="5" height="5" fill="#2f5d4f"/><ellipse class="b" style="animation-delay:${(i*0.37)%2.4}s" cx="${x}" cy="${y+8}" rx="5.5" ry="8" fill="${c}"/><circle cx="${x}" cy="${y+10}" r="14" fill="${c}" opacity=".12"/>`}
 gs.innerHTML=d};const gro=new ResizeObserver(draw);gro.observe(gs)}
// odbrojavanje
{const c=document.getElementById('count'),now=NOW,x=new Date(2026,11,25),n=Math.ceil((x-now)/864e5);
 c.innerHTML=n>1?`još <b>${n}</b> dana do Božića`:n==1?'sutra je <b>Božić</b>':n>-13?'<b>Sretan Božić</b> i Nova godina!':'Vidimo se na <b>Adventu 2027.</b>'}
// snijeg
{const cv=document.getElementById('snow'),cx2=cv.getContext('2d');let fl=[],w2,h2;
 const size=()=>{w2=cv.width=innerWidth;h2=cv.height=innerHeight;fl=Array.from({length:Math.round(w2*h2/14000)},()=>({x:Math.random()*w2,y:Math.random()*h2,r:Math.random()*2.2+.6,s:Math.random()*.6+.25,o:Math.random()*6.28}))};
 size();addEventListener('resize',size);
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){const tick=t=>{cx2.clearRect(0,0,w2,h2);cx2.fillStyle='rgba(255,255,255,.75)';
  for(const f of fl){f.y+=f.s;f.x+=Math.sin(t/1500+f.o)*.3;if(f.y>h2){f.y=-4;f.x=Math.random()*w2}cx2.beginPath();cx2.arc(f.x,f.y,f.r,0,6.283);cx2.fill()}
  requestAnimationFrame(tick)};requestAnimationFrame(tick)}}
window.__r=1;setDay(today>=SEASON[0]&&today<=SEASON[1]?today:null);
{const id=location.hash.slice(1);if(TABS.includes(id))setTab(id,{hash:false});else if(L.some(l=>l.id==id))requestAnimationFrame(()=>show(id))}
}
