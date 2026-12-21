'use strict';
/* ---- v23 : silhouettes, photo sous l'affiche, record célébré, historique par exercice, progression via vue SQL ---- */
const st17=document.createElement('style');st17.textContent="@keyframes pr17{0%{transform:scale(.96);box-shadow:0 0 0 0 rgba(255,179,71,.55)}60%{transform:scale(1.01);box-shadow:0 0 0 14px rgba(255,179,71,0)}100%{transform:none;box-shadow:0 0 0 0 rgba(255,179,71,0)}}.prc{border-color:#ffb347!important;animation:pr17 1.2s ease-out 2}.prc b:first-child:before{content:'🏆 '}.eh .ex small{white-space:normal}.ehs{display:flex;gap:8px;flex-wrap:wrap}@media(prefers-reduced-motion:reduce){.prc{animation:none}}";document.head.appendChild(st17);
/* silhouettes */
heroSvg=function(i){const C='#07070b',M={sw:25,ww:14,hw:17,bun:0},W={sw:20,ww:12,hw:19,bun:1},sc=[['press',M],['dbpress',W],['bicep',M],['bicep',W]][i%4],pose=sc[0],w=sc[1],cx=180,sw=w.sw,L=cx-sw,R=cx+sw;
const P=(pts,sz)=>`<polyline points='${pts.map(p=>p.map(v=>Math.round(v*10)/10).join(',')).join(' ')}' fill='none' stroke='${C}' stroke-width='${sz}' stroke-linecap='round' stroke-linejoin='round'/>`;
let r='';for(let k=0;k<18;k++){const a0=(k*20-10)*Math.PI/180-Math.PI/2,a1=a0+10*Math.PI/180,Rd=420;r+=`<polygon points='${cx},128 ${Math.round(cx+Rd*Math.cos(a0))},${Math.round(128+Rd*Math.sin(a0))} ${Math.round(cx+Rd*Math.cos(a1))},${Math.round(128+Rd*Math.sin(a1))}' fill='#ffa046' fill-opacity='.13'/>`}
let g=`<svg viewBox='0 0 360 150' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='Silhouette d athlète sur fond de soleil levant'><defs><linearGradient id='sk' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#1a0d18'/><stop offset='1' stop-color='#4a1a22'/></linearGradient><radialGradient id='sn' cx='50%' cy='50%' r='50%'><stop offset='0' stop-color='#ffe29a'/><stop offset='.55' stop-color='#ff8a3d'/><stop offset='1' stop-color='#ff3d54' stop-opacity='.15'/></radialGradient></defs><rect width='360' height='150' fill='url(#sk)'/>${r}<circle cx='180' cy='120' r='58' fill='url(#sn)'/>`;
const torso=`<path d='M${L-3},71 C${L},63 ${cx-13},62 ${cx-6},58 L${cx+6},58 C${cx+13},62 ${R},63 ${R+3},71 L${R+1},84 C${R-2},93 ${cx+w.ww+2},98 ${cx+w.ww+1},104 L${cx+w.hw},116 L${cx-w.hw},116 L${cx-w.ww-1},104 C${cx-w.ww-2},98 ${L+2},93 ${L-1},84 Z' fill='${C}'/>`,
head=`<ellipse cx='${cx}' cy='47' rx='9.5' ry='11' fill='${C}'/><rect x='${cx-6}' y='54' width='12' height='10' fill='${C}'/>`+(w.bun?`<circle cx='${cx}' cy='35' r='5.5' fill='${C}'/>`:''),
legs=P([[cx-w.hw*.5,112],[cx-w.hw*.55-3,127],[cx-w.hw*.55-6,138]],w.bun?17:16)+P([[cx+w.hw*.5,112],[cx+w.hw*.55+3,127],[cx+w.hw*.55+6,138]],w.bun?17:16),
del=`<circle cx='${L}' cy='72' r='${w.bun?9:11}' fill='${C}'/><circle cx='${R}' cy='72' r='${w.bun?9:11}' fill='${C}'/>`;
let arms='',gear='';
if(pose=='press'){arms=P([[L,72],[L-16,54],[L-23,31]],12)+P([[R,72],[R+16,54],[R+23,31]],12);const bx=sw+23+62;gear=`<line x1='${cx-bx}' y1='30' x2='${cx+bx}' y2='30' stroke='${C}' stroke-width='3.5'/>`+[-1,1].map(s=>`<rect x='${cx+s*(bx-8)-4}' y='14' width='8' height='32' rx='2' fill='${C}'/><rect x='${cx+s*(bx-15)-3}' y='19' width='6' height='22' rx='2' fill='${C}'/>`).join('')+`<circle cx='${L-23}' cy='31' r='6' fill='${C}'/><circle cx='${R+23}' cy='31' r='6' fill='${C}'/>`}
else if(pose=='dbpress'){arms=P([[L,72],[L-17,52],[L-13,29]],11)+P([[R,72],[R+17,52],[R+13,29]],11);gear=[-1,1].map(s=>{const x=cx+s*(sw+13);return `<rect x='${x-13}' y='27' width='26' height='4' fill='${C}'/><rect x='${x-15}' y='21' width='6' height='16' rx='2' fill='${C}'/><rect x='${x+9}' y='21' width='6' height='16' rx='2' fill='${C}'/>`}).join('')}
else{const big=w.bun?8:10;arms=P([[L,72],[L-38,70],[L-41,44]],w.bun?11:13)+P([[R,72],[R+38,70],[R+41,44]],w.bun?11:13);gear=`<ellipse cx='${L-20}' cy='${70-big+3}' rx='${big+2}' ry='${big}' fill='${C}'/><ellipse cx='${R+20}' cy='${70-big+3}' rx='${big+2}' ry='${big}' fill='${C}'/><circle cx='${L-41}' cy='40' r='7' fill='${C}'/><circle cx='${R+41}' cy='40' r='7' fill='${C}'/>`}
g+=legs+torso+del+arms+head+gear+`<rect x='0' y='138' width='360' height='12' fill='#08080c'/></svg>`;return g};
/* la photo d'histoire remonte sous l'affiche */
const home17=home;home=function(){let h=home17(),c='';[h,c]=takeCard(h,"<div class='card hh2'>");if(!c)return h;const k="<div class='card hh'>",i=h.indexOf(k);if(i<0)return h+c;const j=endCard(h,i);return h.slice(0,j)+c+h.slice(j)};
/* record célébré */
const sumv17=sumv;sumv=function(){return sumv17().replace("<div class='card hero'><b>Nouve","<div class='card hero prc'><b>Nouve")};
/* historique par exercice */
let EH={q:'',ex:null,rows:null,wait:0};
A.ehs=async()=>{await loadProg();EH={q:'',ex:null,rows:null,wait:0};view='ehist';render()};
async function ehLoad(n){EH.ex=n;EH.rows=null;EH.wait=1;render();let rows=[];
if(user&&SB){try{const r=await fetchAll((a,b)=>SB.from('workout_sets').select('weight,reps,is_warmup,workout_id,workouts(performed_at,notes)').eq('exercise',n).order('id').range(a,b));if(!r.error)rows=r.data.filter(s=>!s.is_warmup&&s.workouts&&(estOn()||!isEst(s.workouts.notes))).map(s=>({d:s.workouts.performed_at,w:+s.weight,r:s.reps}))}catch(e){}}
(LS('forge_hist')||[]).concat(LS('forge_pending')||[]).forEach(h=>(h.rows||[]).forEach(x=>{if(x.ex==n&&!x.wu)rows.push({d:h.d,w:+x.w,r:x.r})}));
const g={};rows.forEach(s=>{const k=dkey(s.d);(g[k]=g[k]||[]).push(s)});EH.rows=Object.keys(g).sort().reverse().map(k=>({d:k,s:g[k]}));EH.wait=0;render()}
A.eho=v=>ehLoad(v);A.ehx=()=>{EH.ex=null;EH.rows=null;render()};
document.addEventListener('input',e=>{const t=e.target;if(t&&t.id=='ehq'){EH.q=t.value;const l=document.querySelector('#ehl');if(l)l.innerHTML=ehList()}});
function ehList(){const L=lvlMap(),q=nrm(EH.q),ks=Object.keys(SR).sort((a,b)=>SR[b].length-SR[a].length).filter(k=>!q||nrm(k).includes(q)).slice(0,60);return ks.length?ks.map(k=>`<button class=chip data-a=eho data-v='${escA(k)}'>${esc(k)}</button>`).join(''):'<small>Aucun exercice trouvé.</small>'}
function ehv(){let h=head('Par exercice');if(!EH.ex)return h+`<div class='card eh'><b>Choisis un exercice</b><input id=ehq class=full placeholder='Chercher' value='${escA(EH.q)}'><div class=chips id=ehl>${ehList()}</div></div>`+B('Retour aux progrès','nav','prog','ghost');
if(EH.wait||!EH.rows)return h+'<div class=card><small>Chargement…</small></div>';const L=lvlMap(),lv=!!L[EH.ex];
return h+`<div class='card eh'><b>${esc(EH.ex)}</b><small>${EH.rows.length} jour${EH.rows.length>1?'s':''} d'entraînement. Touche une ligne pour ouvrir la séance.</small>${EH.rows.slice(0,80).map(x=>`<div class=ex data-a=dayo data-v='${x.d}'><span>${new Date(x.d+'T12:00:00').toLocaleDateString('fr-CA',{weekday:'short',day:'numeric',month:'short',year:'numeric'})}<small>${esc(x.s.map(s=>(lv?'niv. ':'')+s.w+'×'+s.r).join(' · '))}</small></span><em>›</em></div>`).join('')||'<small>Aucune série enregistrée.</small>'}</div>`+B('Autre exercice','ehx',null,'ghost')+B('Retour aux progrès','nav','prog','ghost')}
const prog17=progv;progv=function(){return prog17().replace(/(data-a='recs'>Records<\/button>)/,"$1<button class='' data-a='ehs'>Par exercice</button>")};
const recsv17=recsv;recsv=function(){return recsv17().replace("<div class=card><b>Meilleure","<button class='' data-a='ehs'>Chercher un exercice</button><div class=card><b>Meilleure")};
/* progression via la vue SQL exercise_daily (repli sur les séries brutes) */
const loadProg17=loadProg;loadProg=async function(){if(!(user&&SB))return loadProg17();let rows=null;
try{const r=await fetchAll((a,b)=>SB.from('exercise_daily').select('exercise,muscle,d,est,top,e1,vol,n,bw,br').order('d').order('exercise').order('est').range(a,b));if(!r.error)rows=r.data}catch(e){}
if(!rows)return loadProg17();
const m={},add=(ex,d,top,e1,vol,n,best)=>{const o2=m[ex]=m[ex]||{},q=o2[d]=o2[d]||{d:d,top:0,e1:0,vol:0,n:0,best:''};q.vol+=vol;q.n+=n;if(e1>q.e1){q.e1=e1;q.best=best}if(top>q.top)q.top=top},lim=new Date(Date.now()-7*864e5).toISOString().slice(0,10);SM={};
rows.forEach(x=>{if(x.est&&!estOn())return;add(x.exercise,x.d,+x.top,+x.e1,+x.vol,+x.n,(+x.bw)+'×'+x.br);if(x.muscle&&x.d>=lim)SM[x.muscle]=(SM[x.muscle]||0)+(+x.n)});
(LS('forge_hist')||[]).concat(LS('forge_pending')||[]).forEach(h=>(h.rows||[]).forEach(x=>{if(x.wu||!(x.r>=1)||x.w<0)return;const d=h.d.slice(0,10),e=x.w*(1+x.r/30);add(x.ex,d,x.w,e,x.w*x.r,1,x.w+'×'+x.r);if(x.mu&&d>=lim)SM[x.mu]=(SM[x.mu]||0)+1}));
SR={};Object.keys(m).forEach(k=>{SR[k]=Object.keys(m[k]).map(d=>m[k][d]).sort((a,b)=>a.d<b.d?-1:1)});
const ks=Object.keys(SR).sort((a,b)=>SR[b].length-SR[a].length);if(!SR[ps.ex])ps.ex=ks[0]||'';prg=ks.map(k=>({ex:k,n:SR[k].length,l:SR[k][SR[k].length-1].e1,f:SR[k][0].e1}))};
const render17=render;render=function(){if(view=='ehist'){$('#app').innerHTML=ehv()+(()=>{view='prog';const n=navh();view='ehist';return n})();window.scrollTo(0,0);return}render17()};
render();
