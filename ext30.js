'use strict';
/* ---- v36 : séance guidée par le coach (objectif du jour par exercice, alerte de prudence) ---- */
const st30=document.createElement('style');st30.textContent=`
.rc30{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 4px}
.rc30 span{font-size:12.5px;border-radius:10px;padding:5px 9px;background:#1d1d27;color:#c9c9d3;line-height:1.2}
.rc30 .go{background:rgba(255,106,43,.16);color:#ffb48a;font-weight:700}
.rc30 .wn{background:rgba(255,179,71,.14);color:#ffb347}
.cb30{border-left:3px solid #ffb347;background:linear-gradient(135deg,#1d1710,#120f0b);border-radius:14px;padding:10px 12px;margin:10px 0;font-size:13.5px;line-height:1.35;color:#e6e6ee}
.cb30 b{display:block;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:#ffb347;margin-bottom:3px}
`;document.head.appendChild(st30);
const wk30=wk;wk=function(){let h=wk30();if(!cur)return h;
try{const P=gp(cur.p),d=P.d[cur.k],ph=phase(),inc=unit()=='kg'?2.5:5;
d.e.forEach(e=>{const t=target(e[0],e[3]);if(!t)return;const i=h.indexOf('<b>'+esc(e[0])+'</b>');if(i<0)return;const j=h.indexOf('</small>',i);if(j<0)return;
let c='<div class=rc30><span class=go>Objectif : '+esc(t.t).replace('.',',')+'</span><span>Dernière : '+esc(t.last)+'</span>';
if(ph.dl)c+='<span>Semaine légère</span>';else if(ph.t)c+='<span>'+esc(ph.t)+'</span>';
if(plateau(e[0])){const lw=parseFloat(String(t.last).split('\u00d7')[0]);if(lw>0){const w2=Math.round(lw*0.9/inc)*inc;c+='<span class=wn>Stagne : essaie '+String(w2).replace('.',',')+' '+unit()+' (−10 %) puis remonte</span>'}}
c+='</div>';h=h.slice(0,j+8)+c+h.slice(j+8)});
if(S29===null&&!S29L){S29L=1;loadS29().then(()=>{if(view=='wk'&&cur&&!document.querySelector('#app input:focus'))render()}).catch(()=>{})}
const R=ses29(S29),x=R&&R.fl.find(y=>y.st=='lt'||['Charge de séance en forte hausse','Perte de répétitions dans la séance','Pause depuis la dernière séance'].includes(y.t));
if(x){const k=h.indexOf('</small>');if(k>=0)h=h.slice(0,k+8)+'<div class=cb30><b>Le coach</b>'+esc(x.t)+' : '+esc(x.m.split('. ')[0])+'.</div>'+h.slice(k+8)}
}catch(e){}
return h};
const mev30=mev;mev=function(){return mev30().replace(/Forge v\d+/,'Forge v36')};
render();
