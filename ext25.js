'use strict';
/* ---- v31 : cardio plus souple, pas quotidiens dans le calendrier, cardio dans le coach ---- */
if(!SYNC.includes('steps'))SYNC.push('steps');
const st25=document.createElement('style');st25.textContent=".cd.st{box-shadow:inset 0 -3px 0 #4fc3f7}.stp25{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0}.stp25 button{padding:7px 12px;font-size:14px;min-width:52px}";document.head.appendChild(st25);
const STG=()=>LS('forge_steps')||{};
const ptxt=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'\u202f');
/* ---- cardio : durées courtes, ajustements fins ---- */
const cardiov25=cardiov;cardiov=function(){let h=cardiov25();
const stp=(k,arr)=>`<div class=stp25>${arr.map(x=>`<button class='chip' data-a=cdn data-v='${k}:${x}'>${x>0?'+':'−'}${String(Math.abs(x)).replace('.',',')}</button>`).join('')}</div>`,walk=cd.k=='Marche inclinée',on=(v,x)=>String(v)!==''&&+v==x;
const mins=cd.k=='Jiu-jitsu'?[60,75,90,120]:[5,10,15,20,30,45,60,90];
h=h.replace(/(<b>Durée \(minutes\)<\/b>)<div class=chips>[\s\S]*?<\/div>/,(m,a)=>a+`<div class=chips>${mins.map(x=>chip('m',x,x,on(cd.m,x),'cdset')).join('')}</div>`+stp('m',[-5,-1,1,5]));
h=h.replace(/(<b>Inclinaison \(%\)<\/b>)<div class=chips>[\s\S]*?<\/div>/,(m,a)=>a+`<div class=chips>${[0,2,4,5,6,8,10,12,15].map(x=>chip('i',x,x,on(cd.i,x),'cdset')).join('')}</div>`+stp('i',[-1,-0.5,0.5,1]));
h=h.replace(/(<b>Vitesse \(km\/h\)<\/b><div class=chips>[\s\S]*?<\/div>)/,(m,a)=>(walk?a.replace(/<div class=chips>[\s\S]*<\/div>/,`<div class=chips>${[3,3.5,4,4.5,5,5.5,6,6.5,7].map(x=>chip('s',x,x,on(cd.s,x),'cdset')).join('')}</div>`):a)+stp('s',[-0.5,-0.1,0.1,0.5]));
return h.replace('placeholder=Minutes','placeholder=Minutes min=1 step=1').replace(/(id=cd[islnd] class=full type=number)/g,'$1 step=any')};
A.cdn=v=>{cap();const p=String(v).split(':'),k=p[0],d=+p[1],lim={m:[1,600],i:[0,30],s:[0,30]}[k];if(!lim||!isFinite(d))return;let x=+String(cd[k]).replace(',','.');if(!isFinite(x))x=0;x=Math.round((x+d)*10)/10;x=Math.max(lim[0],Math.min(lim[1],x));cd[k]=k=='m'?Math.round(x):x;render()};
/* ---- pas quotidiens ---- */
A.stp=()=>{if(!DY)return;const e=$('#stpi'),x=num7(e?e.value:'',0,100000);if(x==null)return toast('Entre un nombre de pas entre 0 et 100 000');const m=STG();m[DY.date]=Math.round(x);sv('steps',m);render();toast('Pas enregistrés')};
A.stpx=()=>{if(!DY)return;const m=STG();delete m[DY.date];sv('steps',m);render()};
const dayv25=dayv;dayv=function(){const h=dayv25();if(!DY||DY.wait||DY.date>cdDay())return h;const v=STG()[DY.date],
c=`<div class=card><div class=row2><b>Pas</b><span>${v!=null?ptxt(v)+' pas':'—'}</span></div><div class=row><input id=stpi class=full type=number inputmode=numeric min=0 step=1 placeholder='Nombre de pas' value='${v!=null?v:''}'>${B('Enregistrer','stp',null,'pri')}</div>${v!=null?B('Effacer','stpx',null,'ghost'):''}</div>`,i=h.indexOf('<div class=dnav>');return i<0?h+c:h.slice(0,i)+c+h.slice(i)};
const calv25=calv;calv=function(){let h=calv25();if(!calM)return h;const T=cdDay(),m=STG(),pre=calM.y+'-'+String(calM.m+1).padStart(2,'0')+'-';
h=h.replace(/<div class='(cd[^']*)'>(\d+)<\/div>/g,(x,c,d)=>{const k=pre+String(d).padStart(2,'0');return k>T?x:`<button class='${c}${m[k]!=null?' st':''}' data-a=dayo data-v='${k}'>${d}</button>`});
h=h.replace(/<button class='(cd[^']*)' data-a=dayo data-v='(\d{4}-\d\d-\d\d)'>/g,(x,c,k)=>m[k]!=null&&c.indexOf(' st')<0?`<button class='${c} st' data-a=dayo data-v='${k}'>`:x);
const ks=Object.keys(m).filter(k=>k.indexOf(pre)==0),tot=ks.reduce((s,k)=>s+m[k],0);
return ks.length?h+`<div class=card><b>Pas du mois</b><small>${ptxt(tot)} pas au total · moyenne de ${ptxt(tot/ks.length)} par jour saisi (${ks.length} jour${ks.length>1?'s':''}). Les jours soulignés en bleu ont des pas.</small></div>`:h};
/* ---- coach : cardio et pas ---- */
const facts25=facts24;facts24=function(b,nk){const f=facts25(b,nk),mn=wkList().filter(x=>x.cat=='cardio').reduce((t,x)=>t+x.m,0),sm=STG(),v=[];
for(let i=0;i<7;i++){const x=sm[cdDay(Date.now()-i*864e5)];if(x!=null)v.push(x)}
if(!(mn>0||v.length))return f;let t='Cardio cette semaine : '+mn+' min';if(v.length)t+=' · '+ptxt(v.reduce((s,x)=>s+x,0)/v.length)+' pas par jour (7 derniers jours)';return [t+'.'].concat(f).slice(0,3)};
const wrv25=wrv;wrv=function(){const h=wrv25();if(!WR||WR.wait||WR.guest||WR.err||!WR.s)return h;const m=STG(),v=[];
for(let i=0;i<7;i++){const x=m[cdDay(WR.s+i*864e5+43200000)];if(x!=null)v.push(x)}if(!v.length)return h;const tot=v.reduce((s,x)=>s+x,0),
card=`<div class=card><b>Pas de la semaine</b><small>${ptxt(tot)} pas au total · ${ptxt(tot/v.length)} par jour saisi (${v.length} jour${v.length>1?'s':''}).</small></div>`,k='<div class=card><b>Priorités pour la suite</b>',i=h.indexOf(k);return i<0?h+card:h.slice(0,i)+card+h.slice(i)};
const mev25=mev;mev=function(){return mev25().replace(/Forge v\d+/,'Forge v31')};
render();
