// Adventski vijenac u zaglavlju – licitarska srca, šišarke, zlatne bobice i crvena
// mašna. Svake adventske nedjelje upali se
// jedna svijeća, a na Božić zasvijetle lampice na boru u sredini.
{
const el=document.getElementById('wreath'),cap=document.getElementById('wreathCap');
const d=iso(NOW),lit=ADVENT_SUNDAYS.filter(s=>s<=d).length,xmas=d>='2026-12-25';
let r=48271;const rnd=()=>(r=(r*16807)%2147483647)/2147483647;for(let i=0;i<20;i++)rnd(); // stalan raspored iglica
const f=n=>n.toFixed(1),CX=120,CY=104,RX=84,RY=30;
const at=a=>[CX+Math.cos(a)*RX,CY+Math.sin(a)*RY];

// iglice: kratki potezi uz elipsu; stražnja (gornja) polovica ide prva
function needles(a0,a1){const[sx,sy]=at(a0),[ex,ey]=at(a1);
  let s=`<path d="M${f(sx)},${f(sy)} A${RX},${RY} 0 0 1 ${f(ex)},${f(ey)}" fill="none" stroke="#123f2d" stroke-width="20" stroke-linecap="round"/>`;
  for(let i=0;i<340;i++){const a=a0+(a1-a0)*rnd(),[x,y]=at(a),o=(rnd()-.5)*22,dy=(rnd()-.5)*10;
    const px=x+Math.cos(a)*o*.9,py=y+Math.sin(a)*o*.45+dy,ang=rnd()*6.283,l=4+rnd()*4;
    s+=`<line x1="${f(px)}" y1="${f(py)}" x2="${f(px+Math.cos(ang)*l)}" y2="${f(py+Math.sin(ang)*l*.6)}" stroke="${['#1f6b4c','#195c41','#2a7d58','#14503a'][i%4]}" stroke-width="2.2" stroke-linecap="round"/>`}
  return s}
const heart=(x,y,s=1)=>`<g transform="translate(${f(x)},${f(y)}) scale(${s})"><path d="M0,7 C-9,0 -8,-7 -4,-7 C-2,-7 0,-5 0,-3 C0,-5 2,-7 4,-7 C8,-7 9,0 0,7z" fill="#d42a3a" stroke="#fff" stroke-width=".9" stroke-dasharray="1.6 1"/><circle cx="0" cy="-1" r="1.7" fill="#ffe7a0"/></g>`;
const umb=(x,y,s=1)=>`<g transform="translate(${f(x)},${f(y)}) scale(${s})"><ellipse cx="0" cy="0" rx="3.4" ry="5" fill="#7a4a2a"/>`+[-3,-1,1,3].map(k=>`<path d="M-3,${k} q3,1.6 6,0" fill="none" stroke="#a8703f" stroke-width=".8"/>`).join('')+`<rect x="-.6" y="-7" width="1.2" height="2.4" fill="#5a3a22"/><circle cx="-1" cy="-3" r=".8" fill="#fff" opacity=".6"/></g>`;
const umbOld=(x,y,s=1)=>`<g transform="translate(${f(x)},${f(y)}) scale(${s})"><path d="M-7,0 Q0,-9 7,0 Q5,-1 3.5,0 Q1.7,-1 0,0 Q-1.7,-1 -3.5,0 Q-5,-1 -7,0z" fill="#c8232e"/><path d="M-6,-1 Q0,-7 6,-1" fill="none" stroke="#2f6b3e" stroke-width=".8"/><line x1="0" y1="0" x2="0" y2="6" stroke="#5a3a22" stroke-width="1"/></g>`;
const berry=(x,y)=>`<circle cx="${f(x)}" cy="${f(y)}" r="2.1" fill="#ffc65c"/><circle cx="${f(x-.6)}" cy="${f(y-.6)}" r=".7" fill="#fff6d8"/>`;
function candle(x,y,i){const on=i<lit,c='#c8232e',c2='#8f1620',h=36;
  let s=`<rect x="${f(x-6)}" y="${f(y-h)}" width="12" height="${h}" rx="2" fill="${c}"/><rect x="${f(x+2)}" y="${f(y-h)}" width="4" height="${h}" fill="${c2}" opacity=".6"/><ellipse cx="${f(x)}" cy="${f(y-h)}" rx="6" ry="2" fill="${c2}"/>`;
  s+=`<line x1="${f(x)}" y1="${f(y-h)}" x2="${f(x)}" y2="${f(y-h-4)}" stroke="#2a1d12" stroke-width="1.2"/>`;
  if(on)s+=`<circle cx="${f(x)}" cy="${f(y-h-8)}" r="16" fill="url(#wglow)"/><path class="flame" style="transform-origin:${f(x)}px ${f(y-h-3)}px;animation-delay:${i*.37}s" d="M${f(x)},${f(y-h-15)} Q${f(x+4.6)},${f(y-h-7)} ${f(x)},${f(y-h-2.5)} Q${f(x-4.6)},${f(y-h-7)} ${f(x)},${f(y-h-15)}z" fill="#ffd34d"/><path d="M${f(x)},${f(y-h-10)} Q${f(x+1.8)},${f(y-h-6)} ${f(x)},${f(y-h-3.5)} Q${f(x-1.8)},${f(y-h-6)} ${f(x)},${f(y-h-10)}z" fill="#fff7d6"/>`;
  return s}
function tree(){const x=CX,y=CY+2,H=78;let s=`<rect x="${x-3}" y="${y-10}" width="6" height="10" fill="#5a3a22"/>`;
  for(let i=0;i<4;i++){const t=y-8-i*H*.2,w=30-i*6.5;s+=`<polygon points="${x-w},${t} ${x+w},${t} ${x},${t-H*.36}" fill="${i%2?'#1f6b4c':'#195c41'}"/>`;
    s+=`<path d="M${x-w+3},${t-1} Q${x},${t+4} ${x+w-3},${t-1}" fill="none" stroke="#c9a447" stroke-width=".8" opacity=".7"/>`}
  const cols=['#e0465a','#ffc65c','#8fd3ff','#7df0c8','#ffffff','#b48cff'];
  for(let i=0;i<28;i++){const ti=i%4,tb=y-8-ti*H*.2,tw=30-ti*6.5,u=.3+(i*.37%1)*.65,yy=tb-H*.36*(1-u),xx=x+((i*.618)%1*2-1)*tw*u*.8,c=cols[i%cols.length];
    s+=xmas?`<circle cx="${f(xx)}" cy="${f(yy)}" r="6" fill="${c}" opacity=".22"/><circle class="tl" style="animation-delay:${(i*.29)%2}s" cx="${f(xx)}" cy="${f(yy)}" r="2" fill="${c}"/>`
           :`<circle cx="${f(xx)}" cy="${f(yy)}" r="1.5" fill="#0d2a21" stroke="#3d6a5b" stroke-width=".5"/>`}
  const sy=y-8-H*.6-H*.36+4;
  s+=`<polygon points="${x},${sy-9} ${x+2.6},${sy-2.6} ${x+9},${sy-2.6} ${x+3.8},${sy+1.4} ${x+5.8},${sy+8} ${x},${sy+4} ${x-5.8},${sy+8} ${x-3.8},${sy+1.4} ${x-9},${sy-2.6} ${x-2.6},${sy-2.6}" fill="${xmas?'#ffd34d':'#6f6a4e'}"/>`;
  if(xmas)s+=`<circle cx="${x}" cy="${sy}" r="22" fill="url(#wglow)"/>`;
  return s}
// crvena mašna s naprijed
function ribbon(){const [x,y]=at(Math.PI/2);
  return `<path d="M${f(x)},${f(y+6)} c-9,-8 -16,-3 -14,3 c2,5 9,3 14,-3z M${f(x)},${f(y+6)} c9,-8 16,-3 14,3 c-2,5 -9,3 -14,-3z" fill="#c8232e" stroke="#ffc65c" stroke-width=".7"/>`+
    `<path d="M${f(x-3)},${f(y+8)} l-6,14 4,-2 2,4z M${f(x+3)},${f(y+8)} l6,14 -4,-2 -2,4z" fill="#a81c26"/><circle cx="${f(x)}" cy="${f(y+6)}" r="2.6" fill="#a81c26" stroke="#ffc65c" stroke-width=".6"/>`}

const C=[[Math.PI*1.18,0],[Math.PI*1.82,1],[Math.PI*.3,2],[Math.PI*.7,3]]; // redoslijed paljenja: lijevo straga, desno straga, desno naprijed, lijevo naprijed
let s=`<defs><radialGradient id="wglow"><stop offset="0" stop-color="#ffd34d" stop-opacity=".55"/><stop offset="1" stop-color="#ffd34d" stop-opacity="0"/></radialGradient></defs>`;
s+=`<ellipse cx="${CX}" cy="${CY+8}" rx="${RX+18}" ry="${RY+10}" fill="#000" opacity=".25"/>`;
s+=needles(Math.PI,Math.PI*2);
// ukrasi: licitarska srca, šišarke, zlatne bobice
const DEC=[[.12,'h'],[.55,'u'],[1.02,'b'],[1.32,'h'],[2.1,'b'],[2.45,'u'],[2.95,'h'],[3.3,'b'],[3.75,'u'],[4.1,'b'],[4.75,'h'],[5.2,'b'],[5.6,'u'],[5.95,'b']];
const deco=back=>{let s='';for(const[a,k]of DEC){if((Math.sin(a)<0)!=back)continue;const[x,y]=at(a),sc=back?.85:1.1;s+=k=='h'?heart(x,y-2,sc):k=='u'?umb(x,y-1,sc*1.25):berry(x,y)+berry(x+4,y+2)}return s};
s+=deco(true);
for(const[a,i]of C.filter(c=>Math.sin(c[0])<0)){const[x,y]=at(a);s+=candle(x,y,i)}
s+=tree();
s+=needles(0,Math.PI);
s+=deco(false);
s+=ribbon();
for(const[a,i]of C.filter(c=>Math.sin(c[0])>=0)){const[x,y]=at(a);s+=candle(x,y,i)}
el.innerHTML=s;
const names=['prva','druga','treća','četvrta'];
const txt=xmas?'Sretan Božić! Lampice na boru gore.':lit?`${names[lit-1][0].toUpperCase()+names[lit-1].slice(1)} adventska nedjelja`:'Prva svijeća pali se 29. 11.';
const nx=ADVENT_SUNDAYS.find(s=>s>d);
cap.innerHTML=txt+(nx&&!xmas?`<span>sljedeća ${+nx.slice(8)}. ${+nx.slice(5,7)}.</span>`:'')+(!xmas&&lit==4?'<span>bor se pali na Božić</span>':'');
el.setAttribute('aria-label','Adventski vijenac: '+txt);
}
