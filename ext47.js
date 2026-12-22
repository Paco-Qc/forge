'use strict';
/* ---- v52 : ajustement des calories selon la tendance du poids + bilan de la semaine ---- */
['nadj','nadz'].forEach(k=>{if(!SYNC.includes(k))SYNC.push(k)});
const NA=()=>LS('forge_nadj')||{off:0,ts:0};
const njTg47=njTg;njTg=function(){const c=njTg47();if(c){const o=NA();if(o.off){c.calLo+=o.off;c.calHi+=o.off}}return c};
const naF=(x,d)=>(Math.round(x*Math.pow(10,d||1))/Math.pow(10,d||1)).toString().replace('.',',');
const naS=x=>(x>0?'+':x<0?'−':'')+naF(Math.abs(x),x&&Math.abs(x)<1?2:1);
function naTrend(){const lim=cdDay(Date.now()-21*864e5),pts=(bw||[]).filter(x=>x&&x.d>=lim&&+x.w>0).map(x=>({t:new Date(x.d+'T12:00:00').getTime()/864e5,w:+x.w}));
if(pts.length<4)return{n:pts.length,ok:false};const t0=Math.min(...pts.map(p=>p.t)),span=Math.max(...pts.map(p=>p.t))-t0;if(span<10)return{n:pts.length,span:span,ok:false};
const n=pts.length,mx=pts.reduce((s,p)=>s+(p.t-t0),0)/n,my=pts.reduce((s,p)=>s+p.w,0)/n;let sxy=0,sxx=0;pts.forEach(p=>{sxy+=(p.t-t0-mx)*(p.w-my);sxx+=(p.t-t0-mx)*(p.t-t0-mx)});
const sl=sxx?sxy/sxx:0;return{n:n,span:span,ok:true,wk:sl*7,pct:sl*7/my*100,mean:my}}
function naIntake(){let s=0,d=0,pd=0,ps=0;const g=njTg();for(let i=0;i<14;i++){const k=cdDay(Date.now()-i*864e5),t=njTot(k);if(t.c>0){s+=t.c;d++}if(t.p>0){ps+=t.p;pd++}}return{days:d,avg:d?Math.round(s/d):0,pDays:pd,pAvg:pd?Math.round(ps/pd):0}}
function naBand(c){if(c.goal=='gain')return c.adv?[.15,.35]:[.25,.5];if(c.goal=='loss')return[.5,1];return[-.15,.15]}
function naSug(){const s=LS('forge_nut');if(!s||!s.w||!s.h||!s.a)return{st:'noset'};let c;try{c=nuCalc43({w:s.w,h:s.h,a:s.a,bf:s.bf,s:s.s||'h',act:s.act==null||s.act===''?2:+s.act,goal:s.goal||'keep',lvl:s.lvl||'nov',u:unit()})}catch(e){return{st:'noset'}}if(c.err)return{st:'noset'};
const tr=naTrend(),it=naIntake(),band=naBand(c),a=NA(),n=Date.now();const o={c:c,tr:tr,it:it,band:band};
if(!tr.ok)return Object.assign(o,{st:'poids'});
if(a.ts&&n<a.ts+14*864e5)return Object.assign(o,{st:'attente'});
if(it.days<8)return Object.assign(o,{st:'journal'});
const tg=(c.calLo+c.calHi)/2+(a.off||0);if(it.avg<tg*.9||it.avg>tg*1.1)return Object.assign(o,{st:'ecart',tg:Math.round(tg)});
const v=c.goal=='loss'?-tr.pct:tr.pct,lo=c.goal=='loss'?band[0]:band[0],hi=band[1],m=.05;let d=0,why='';
if(c.goal=='gain'){if(v<lo-m){d=150;why='Ta prise de poids est plus lente que la cible.'}else if(v>hi+m){d=-150;why='Ta prise de poids est plus rapide que la cible : une part peut être du gras.'}}
else if(c.goal=='loss'){if(v<lo-m){d=-150;why='Ta perte de poids est plus lente que la cible.'}else if(v>hi+m){d=150;why='Ta perte de poids est plus rapide que la cible : tu risques de perdre du muscle.'}}
else{if(tr.pct>hi+m){d=-150;why='Ton poids monte alors que tu vises le maintien.'}else if(tr.pct<lo-m){d=150;why='Ton poids baisse alors que tu vises le maintien.'}}
if(!d)return Object.assign(o,{st:'ok'});
const z=LS('forge_nadz');if(z&&n<z)return Object.assign(o,{st:'snooze',delta:d,why:why});
return Object.assign(o,{st:'ajuster',delta:d,why:why,act:true})}
A.nap=()=>{const s=naSug();if(!s.act)return;const a=NA(),off=Math.max(-600,Math.min(600,(a.off||0)+s.delta));sv('nadj',{off:off,ts:Date.now()});render();toast('Cible ajustée de '+(s.delta>0?'+':'−')+Math.abs(s.delta)+' kcal')};
A.nas=()=>{sv('nadz',Date.now()+7*864e5);render()};
A.nar=()=>{sv('nadj',{off:0,ts:0});render();toast('Ajustement annulé')};
function naBilan(){const s=naSug();if(s.st=='noset')return `<div class=card><b>Bilan et ajustement</b><small>Remplis d’abord le calculateur de nutrition pour obtenir des cibles.</small>${B('Ouvrir le calculateur','nu42',null,'ghost')}</div>`;
const u=unit(),tr=s.tr,it=s.it,c=s.c,a=NA();let h=`<div class=card><b>Bilan et ajustement</b>`;
h+=nuRow43('Protéines','moyenne des jours notés (14 jours)',it.pDays?it.pAvg+' g':'—')+nuRow43('Calories','moyenne des jours notés ('+it.days+' jour'+(it.days>1?'s':'')+')',it.days?it.avg+' kcal':'—');
if(tr.ok)h+=nuRow43('Tendance du poids',(tr.n)+' pesées sur 3 semaines',naS(tr.wk)+' '+u+' par semaine')+nuRow43('En pourcentage','cible : '+(c.goal=='keep'?'−0,15 à +0,15':naF(s.band[0],2)+' à '+naF(s.band[1],2))+' % par semaine'+(c.goal=='loss'?' (perte)':''),naS(tr.pct)+' %');
let msg='';
if(s.st=='poids')msg='Pèse-toi au moins 4 fois sur 3 semaines, sur au moins 10 jours, pour mesurer ta tendance de poids ('+tr.n+' pesée'+(tr.n>1?'s':'')+' pour l’instant).';
else if(s.st=='attente')msg='Dernier ajustement le '+new Date(a.ts).toLocaleDateString('fr-CA',{day:'numeric',month:'long'})+' : laisse 2 semaines pour voir l’effet avant de réajuster.';
else if(s.st=='journal')msg='Note tes calories au moins 8 jours sur 14 pour obtenir une suggestion fiable ('+it.days+' jour'+(it.days>1?'s':'')+' notés).';
else if(s.st=='ecart')msg='Tu notes en moyenne '+it.avg+' kcal, loin de ta cible d’environ '+s.tg+' kcal. Suis d’abord ta cible, puis vois la tendance : changer la cible n’aiderait pas.';
else if(s.st=='ok')msg='Ta tendance est dans la cible : garde tes calories.';
else if(s.st=='snooze')msg='Suggestion en pause pour 7 jours.';
if(msg)h+=`<small>${esc(msg)}</small>`;
if(s.act)h+=`<small>${esc(s.why)} Suggestion : ${s.delta>0?'ajouter':'retirer'} environ ${Math.abs(s.delta)} kcal par jour (de 100 à 200).</small>`+B('Appliquer '+(s.delta>0?'+':'−')+Math.abs(s.delta)+' kcal','nap',null,'pri')+B('Pas maintenant','nas',null,'ghost');
if(a.off)h+=`<small>Cible actuelle ajustée de ${a.off>0?'+':'−'}${Math.abs(a.off)} kcal.</small>`+B('Annuler l’ajustement','nar',null,'ghost');
return h+`<small>Les pesées varient d’un jour à l’autre (eau, digestion) : la tendance est une estimation. Repères : Iraki et coll. (2019) pour la prise, Helms (2014) pour la perte.</small></div>`}
const njv47=njv;njv=function(){if(!(bw||[]).length&&!naBw.t){naBw.t=1;try{loadBw().then(()=>{if(view=='nj44')render()}).catch(()=>{})}catch(e){}}return njv47().replace('<div class=card><b>7 derniers jours</b>',naBilan()+'<div class=card><b>7 derniers jours</b>')};
const naBw={t:0};
const njCard47=njCard;njCard=function(){const h=njCard47();let s;try{s=naSug()}catch(e){return h}return s&&s.act?h.replace(/<\/div>$/,`<small>Ajuster tes calories ? Une suggestion est prête.</small></div>`):h};
const st47=document.createElement('style');st47.textContent='html .na47{margin-top:6px}';document.head.appendChild(st47);
const mev47=mev;mev=function(){return mev47().replace(/Forge v\d+/,'Forge v52')};
