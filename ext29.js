'use strict';
/* ---- v35 : analyse par séance (pas par journée), bilan global du coach, menu Progrès sans défilement ---- */
const st29=document.createElement('style');st29.textContent=`
html,body{max-width:100%;overflow-x:hidden}
.sub28{flex-wrap:wrap;overflow:visible;margin:10px 0 6px;padding:0}
.sub28 button{min-height:42px}
.bl29 .it{display:flex;gap:12px;align-items:flex-start;padding:11px 0;border-top:1px solid #22222c}
.bl29 .it:first-of-type{border-top:0}
.bl29 .tg{flex:none;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;border-radius:8px;padding:4px 7px;margin-top:2px;background:#1d1d27;color:#c9c9d3}
.bl29 .tg.lt{background:rgba(255,179,71,.16);color:#ffb347}.bl29 .tg.mid{background:rgba(255,106,43,.14);color:#ffb48a}
.bl29 .tx{flex:1;min-width:0;font-size:14px;line-height:1.35}.bl29 .tx b{display:block;font-size:15px;margin-bottom:2px}
.ss29 .sr{display:grid;grid-template-columns:62px 1fr auto;gap:10px;align-items:center;padding:8px 0;border-top:1px solid #22222c;font-size:13.5px}
.ss29 .sr:first-of-type{border-top:0}
.ss29 .sr .d{color:#8a8a99;font-size:12px}
.ss29 .sr .nm{min-width:0}.ss29 .sr .nm small{margin:2px 0 0;font-size:11.5px}
.ss29 .sr .bb{height:6px;background:#1d1d27;border-radius:6px;margin-top:5px;overflow:hidden}.ss29 .sr .bb i{display:block;height:100%;background:linear-gradient(90deg,#ff6a2b,#ff3d54)}
.ss29 .sr em{font-style:normal;font-weight:650;font-variant-numeric:tabular-nums;font-size:13px;text-align:right}
`;document.head.appendChild(st29);
let S29=null,S29L=0;
const sn29=(d,day,dur,rows)=>({d:String(d),day:day||'Séance',dur:+dur||0,rows:(rows||[]).filter(x=>x&&x.ex&&!x.wu&&x.r>=1&&x.w>=0)});
async function loadS29(){let out=[];
if(user&&SB){try{const r=await SB.from('workouts').select('performed_at,day,duration_min,workout_sets(exercise,muscle,weight,reps,is_warmup,set_number)').order('performed_at',{ascending:false}).limit(14);
if(!r.error&&r.data)out=r.data.map(w=>sn29(w.performed_at,w.day,w.duration_min,(w.workout_sets||[]).map(s=>({ex:s.exercise,mu:s.muscle,w:+s.weight,r:+s.reps,wu:s.is_warmup,n:s.set_number}))))}catch(e){}
(LS('forge_pending')||[]).forEach(h=>out.push(sn29(h.d,h.day,h.dur,h.rows)))}
else(LS('forge_hist')||[]).forEach(h=>out.push(sn29(h.d,h.day,h.dur,h.rows)));
out=out.filter(s=>s.rows.length).sort((a,b)=>a.d<b.d?-1:1);S29=out.slice(-12)}
const med29=a=>{const s=a.slice().sort((x,y)=>x-y),m=Math.floor(s.length/2);return s.length%2?s[m]:(s[m-1]+s[m])/2},avg29=a=>a.length?a.reduce((s,x)=>s+x,0)/a.length:0;
function ses29(S){if(!S||S.length<3)return null;const L=lvlMap(),fm=LS('forge_feel')||{};
const info=S.map(s=>{const t=new Date(s.d).getTime(),byE={},top={},drops=[],mu={};
s.rows.forEach(x=>{(byE[x.ex]=byE[x.ex]||[]).push(x);if(x.mu&&x.mu!='Autre')mu[x.mu]=(mu[x.mu]||0)+1});
Object.keys(byE).forEach(k=>{if(L[k])return;const a=byE[k].slice().sort((p,q)=>(p.n||0)-(q.n||0));top[k]=Math.max(...a.map(x=>x.w*(1+x.r/30)));if(a.length>=3&&a[0].r>0)drops.push(1-a[a.length-1].r/a[0].r)});
return{s:s,t:t,sets:s.rows.length,ton:Math.round(s.rows.reduce((q,x)=>q+(L[x.ex]?0:x.w*x.r),0)),top:top,drop:drops.length?avg29(drops):null,mu:mu,fe:fm[cdDay(t)]||null}});
const n=info.length,rec=info.slice(-3),base=info.slice(Math.max(0,n-8),n-3),fl=[];
const gaps=[];for(let i=1;i<n;i++)gaps.push((info[i].t-info[i-1].t)/864e5);
const span=Math.max(7,(info[n-1].t-info[0].t)/864e5),perW=(n-1)/(span/7),gAvg=avg29(gaps),sinceLast=(Date.now()-info[n-1].t)/864e5;
const ex={up:[],flat:[],down:[]};const names={};info.forEach(i=>Object.keys(i.top).forEach(k=>{(names[k]=names[k]||[]).push(i.top[k])}));
Object.keys(names).forEach(k=>{const a=names[k];if(a.length<3)return;const last=a[a.length-1],prev=med29(a.slice(Math.max(0,a.length-5),a.length-1)),r=last/prev,o={ex:k,r:r,n:a.length};(r>=1.02?ex.up:r<=0.97?ex.down:ex.flat).push(o)});
const lr=avg29(rec.map(i=>i.ton)),br=base.length>=2?avg29(base.map(i=>i.ton)):0,ratio=br>0?lr/br:null;
if(ratio&&ratio>=1.3)fl.push({t:'Charge de séance en forte hausse',st:'mid',m:'Tes 3 dernières séances totalisent en moyenne '+Math.round((ratio-1)*100)+' % de volume de plus que les précédentes. Une montée rapide fatigue plus : garde 1 à 2 reps en réserve et surveille ton sommeil. Repère de l’app.',s:[]});
if(ratio&&ratio<=0.75)fl.push({t:'Charge de séance en baisse',st:'mid',m:'Tes 3 dernières séances ont '+Math.round((1-ratio)*100)+' % de volume en moins que les précédentes. Si ce n’est pas voulu (récupération), reviens à ton volume habituel avant de viser plus lourd.',s:['pel']});
const stag=ex.flat.length+ex.down.length;
if(ex.down.length>=2)fl.push({t:'Plusieurs exercices en recul',st:'lt',m:ex.down.slice(0,3).map(o=>o.ex).join(', ')+' : ta meilleure série récente est sous ta médiane des séances précédentes. Vérifie sommeil, repas et volume avant de changer le programme.',s:['kno','eas']});
else if(stag>=3&&ex.up.length==0)fl.push({t:'Plateau général',st:'mid',m:'Aucun exercice suivi ne progresse sur tes dernières séances. Essaie une semaine de récupération (une série de moins par exercice), puis relance la progression double.',s:['pel']});
const dr=info.map(i=>i.drop).filter(x=>x!=null);
if(dr.length>=3&&avg29(dr)>=0.3)fl.push({t:'Perte de répétitions dans la séance',st:'mid',m:'Entre la première et la dernière série d’un exercice, tu perds en moyenne '+Math.round(avg29(dr)*100)+' % de répétitions. Allonge le repos (2 à 3 min sur les gros mouvements) ou baisse un peu la charge de départ. Repère de l’app.',s:[]});
if(sinceLast>=8)fl.push({t:'Pause depuis la dernière séance',st:'mid',m:'Dernière séance il y a '+Math.round(sinceLast)+' jours. Reprends à environ 90 % de tes charges la première semaine.',s:['acsm']});
else if(gaps.length>=4&&Math.max(...gaps.slice(-5))>=(gAvg*2)&&gAvg>0)fl.push({t:'Rythme irrégulier',st:'mid',m:'Écart moyen entre séances : '+gAvg.toFixed(1).replace('.',',')+' jours, avec une pause de '+Math.round(Math.max(...gaps.slice(-5)))+' jours récemment. La régularité compte plus que le programme parfait.',s:['acsm']});
const last6=info.slice(-6),miss=MU.filter(m=>m!='Abdos'&&m!='Mollets'&&last6.every(i=>!i.mu[m]));
if(last6.length>=4&&info.some(i=>Object.keys(i.mu).length)&&miss.length)fl.push({t:'Muscles oubliés',st:'mid',m:'Aucune série pour '+miss.join(', ')+' sur tes '+last6.length+' dernières séances. Intègre-les dans ton prochain bloc.',s:['pel']});
const fs=info.filter(i=>i.fe&&i.fe.k2!=null);
if(fs.length>=4&&n>=5){const idx=i=>{const v=Object.keys(i.top).map(k=>i.top[k]/avg29(names[k])).filter(x=>isFinite(x));return v.length?avg29(v):null},lo=fs.filter(i=>i.fe.k2<=2).map(idx).filter(x=>x!=null),ok=fs.filter(i=>i.fe.k2>=3).map(idx).filter(x=>x!=null);
if(lo.length>=2&&ok.length>=2&&avg29(ok)-avg29(lo)>=0.04)fl.push({t:'Sommeil et performance',st:'lt',m:'Tes séances après une mauvaise nuit sont en moyenne '+Math.round((avg29(ok)-avg29(lo))*100)+' % sous les autres (sur '+lo.length+' séances). C’est une association, pas une preuve de cause, mais le manque de sommeil peut réduire la force aux mouvements composés.',s:['kno','eas']})}
return{n:n,info:info,fl:fl,ex:ex,perW:perW,gAvg:gAvg,drop:dr.length?avg29(dr):null,ratio:ratio,span:span}}
const fmtD29=t=>new Date(t).toLocaleDateString('fr-CA',{day:'numeric',month:'short'}).replace('.','');
function sesHtml29(){if(S29===null)return `<div class='card an26 ss29'><b>Analyse des dernières séances</b><small>Chargement de tes séances…</small></div>`;
const R=ses29(S29);if(!R)return `<div class='card an26 ss29'><b>Analyse des dernières séances</b><small>Il faut au moins 3 séances enregistrées avec leurs séries pour comparer tes entraînements entre eux.</small></div>`;
const rows=R.info.slice(-6),mx=Math.max(...rows.map(i=>i.ton),1);
let h=`<div class='card an26 ss29'><b>Analyse des dernières séances</b><small>Basée sur tes ${R.n} dernières séances, comparées entre elles (du ${fmtD29(R.info[0].t)} au ${fmtD29(R.info[R.n-1].t)}), et non sur des journées isolées.</small>`;
h+=`<div class=stats3><div class=card><b>${R.perW.toFixed(1).replace('.',',')}</b><small>séances par semaine</small></div><div class=card><b>${R.gAvg.toFixed(1).replace('.',',')} j</b><small>écart moyen</small></div><div class=card><b>${R.drop==null?'—':Math.round(R.drop*100)+' %'}</b><small>perte de reps / séance</small></div></div>`;
h+=rows.map(i=>`<div class=sr><span class=d>${fmtD29(i.t)}</span><div class=nm>${esc(i.s.day)}<small>${i.sets} séries${i.fe&&i.fe.k2!=null?' · sommeil '+i.fe.k2+'/5':''}</small><div class=bb><i style='width:${Math.max(4,Math.round(i.ton/mx*100))}%'></i></div></div><em>${i.ton.toLocaleString('fr-CA')} kg</em></div>`).join('');
const e=R.ex,li=(a,l)=>a.length?`<div class=fact><b>${l}</b> : ${a.slice(0,4).map(o=>esc(o.ex)+' ('+(o.r>=1?'+':'')+Math.round((o.r-1)*100)+' %)').join(', ')}</div>`:'';
if(e.up.length+e.flat.length+e.down.length)h+=`<small style='margin-top:12px'>Ta meilleure série de la dernière séance contre ta médiane des séances précédentes (exercices présents au moins 3 fois).</small>${li(e.up,'En progrès')}${li(e.flat,'Stables')}${li(e.down,'En recul')}`;
h+=R.fl.length?R.fl.map(x=>`<div class=row2><b>${esc(x.t)}</b><span class='stt ${x.st}'>${{ok:'Positif',mid:'À surveiller',lt:'À prioriser'}[x.st]}</span></div><div class=fact>${esc(x.m)}</div>${x.s.length?tg26(x.s):''}`).join(''):`<div class=fact>Aucun signal d’alerte sur tes dernières séances : charge, régularité et progression sont cohérentes.</div>`;
return h+'</div>'}
function bilan29(){const w=lastSeven26(),all=[];ana26(w).forEach(x=>{if(x.st!='ok')all.push({g:'7 jours',t:x.t,st:x.st,m:x.m})});
try{const D=deep27();if(D&&D.act>=3)cross27(D,w).forEach(x=>{if(x.st!='ok')all.push({g:'Croisement',t:x.t,st:x.st,m:x.m})})}catch(e){}
try{const R=ses29(S29);if(R)R.fl.forEach(x=>all.push({g:'Séances',t:x.t,st:x.st,m:x.m}))}catch(e){}
const rk=x=>x.st=='lt'?0:1;all.sort((a,b)=>rk(a)-rk(b));const pick=[];['Séances','Croisement','7 jours'].forEach(g=>{const f=all.find(x=>x.g==g);if(f)pick.push(f)});all.forEach(x=>{if(pick.length<5&&!pick.includes(x))pick.push(x)});return pick.sort((a,b)=>rk(a)-rk(b)).slice(0,5)}
function bilanHtml29(){const b=bilan29();return `<div class='card an26 bl29'><b>Bilan global du coach</b><small>Synthèse de tes 7 derniers jours, de tes tendances sur plusieurs semaines, du croisement des données et de tes dernières séances. Conseils généraux, pas un avis médical.</small>${b.length?b.map(x=>`<div class=it><span class='tg ${x.st}'>${esc(x.g)}</span><div class=tx><b>${esc(x.t)}</b>${esc(x.m.length>170?x.m.slice(0,167).replace(/\s+\S*$/,'')+'…':x.m)}</div></div>`).join(''):'<div class=fact>Aucune priorité : tes données récentes sont cohérentes avec les repères du coach.</div>'}</div>`}
const anav29=anav26;anav26=function(){let h=anav29();const k='<div class=\'card an26\'><b>Principes d\u2019entra\u00eenement</b>';
h=h.replace(/(<div class='card an26'><b>Les 7 derniers jours<\/b>)/,bilanHtml29()+'$1');
const i=h.indexOf(k);return i>=0?h.slice(0,i)+sesHtml29()+h.slice(i):h+sesHtml29()};
const a29=A.ana;A.ana=async function(){loadS29().then(()=>{if(view=='ana')render()}).catch(()=>{});return a29()};
const f29=facts24;facts24=function(b,nk){const f=f29(b,nk);
if(S29===null&&!S29L){S29L=1;loadS29().then(()=>{if(view=='home'&&!cur)render()}).catch(()=>{})}
try{const R=ses29(S29),x=R&&R.fl.find(y=>y.st=='lt')||R&&R.fl[0];if(x)return [esc(x.t)+' : '+esc(x.m.split('. ')[0])+'.'].concat(f).slice(0,3)}catch(e){}return f};
const mev29=mev;mev=function(){return mev29().replace(/Forge v\d+/,'Forge v35')};
render();
