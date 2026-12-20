'use strict';
const AK=[['Marche inclinée','cardio','is'],['StairMaster','cardio','l'],['Rameur','cardio','ld'],['Vélo','cardio','l'],['Elliptique','cardio','l'],['Course','cardio','si'],['Natation','cardio',''],['Jiu-jitsu','bjj','t'],['Séance libre','muscu',''],['Sport','sport',''],['Autre','autre','']];
const ADEF={'Marche inclinée':{m:30,i:10,s:5.5},'StairMaster':{m:20,l:8},'Rameur':{m:20,l:5},'Vélo':{m:30,l:8},'Elliptique':{m:30,l:8},'Course':{m:30,s:9},'Natation':{m:30},'Jiu-jitsu':{m:90,t:'Technique'},'Séance libre':{m:45},'Sport':{m:60},'Autre':{m:30}};
const BJT=['Technique','Drills','Sparring'];
let cdl=[],cd={k:'Marche inclinée',m:30,i:10,s:5.5,l:'',d:'',n:'',t:'',r:'',x:'',ret:''},cdBase=false;
const cdDay=t=>{const d=t?new Date(t):new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const num7=(v,lo,hi)=>{if(v===''||v==null)return null;const x=+String(v).replace(',','.');return isFinite(x)&&x>=lo&&x<=hi?x:null};
const akOf=k=>AK.find(a=>a[0]==k)||AK[AK.length-1];
function kgNow(){const w=bw&&bw[0]?+bw[0].w:0;if(w>0)return unit()=='lb'?w*0.45359:w;return 80}
function metOf(e){const k=e.k0||e.k,r=+e.rpe||0;
if(k=='Marche inclinée'){const sp=(e.s||5)*1000/60,g=(e.i||0)/100;return (0.1*sp+1.8*sp*g+3.5)/3.5}
if(k=='Course'){const sp=(e.s||9)*1000/60,g=(e.i||0)/100;return (0.2*sp+0.9*sp*g+3.5)/3.5}
if(k=='StairMaster')return 9.3;if(k=='Rameur')return r>=6?7.3:5;if(k=='Vélo')return 6.8;if(k=='Elliptique')return 5;if(k=='Natation')return 6;
if(k=='Jiu-jitsu')return e.sub=='Sparring'?10.3:5.3;if(k=='Séance libre')return 5;return 5}
const kcalOf=e=>Math.round(metOf(e)*kgNow()*(e.m/60));
const catOf=k=>akOf(k)[1];
const ROWS='id,performed_on,kind,cat,sub,minutes,incline,speed,level,distance,rpe,kcal,notes',ROWS0='id,performed_on,kind,minutes,incline,speed,distance,notes';
const mapRow=x=>({id:x.id,d:x.performed_on,k:x.kind,cat:x.cat||'cardio',sub:x.sub||'',m:+x.minutes,i:x.incline==null?null:+x.incline,s:x.speed==null?null:+x.speed,l:x.level==null?null:+x.level,dist:x.distance==null?null:+x.distance,rpe:x.rpe==null?null:+x.rpe,kcal:x.kcal==null?null:+x.kcal,n:x.notes||''});
async function fetchAll(build){let out=[],a=0;for(;;){const r=await build(a,a+999);if(r.error)return{data:null,error:r.error};const d=r.data||[];out=out.concat(d);if(d.length<1000)break;a+=1000}return{data:out,error:null}}
const dbRow=(e,full)=>full?{performed_on:e.d,kind:e.k,cat:e.cat,sub:e.sub||null,minutes:e.m,incline:e.i,speed:e.s,level:e.l,distance:e.dist,rpe:e.rpe,kcal:e.kcal,notes:e.n}:{performed_on:e.d,kind:e.k,minutes:e.m,incline:e.i,speed:e.s,distance:e.dist,notes:(e.sub?e.sub+(e.n?' · ':''):'')+e.n};
async function dbIns(e){let r=await SB.from('cardio_sessions').insert(dbRow(e,1));if(r.error)r=await SB.from('cardio_sessions').insert(dbRow(e,0));if(r.error)throw r.error}
async function syncCd(){const p=LS('forge_cardio_pend')||[];if(!user||!SB||!p.length)return;const rest=[];for(const e of p){try{await dbIns(e)}catch(x){rest.push(e)}}SV('forge_cardio_pend',rest)}
async function loadCd(){let a=[];if(user&&SB){try{await syncCd();if(!(bw&&bw.length))await loadBw();let r=await fetchAll((x,y)=>SB.from('cardio_sessions').select(ROWS).order('performed_on',{ascending:false}).range(x,y));if(r.error)r=await fetchAll((x,y)=>SB.from('cardio_sessions').select(ROWS0).order('performed_on',{ascending:false}).range(x,y));if(!r.error&&r.data)a=r.data.map(mapRow)}catch(e){}}
const loc=LS(user?'forge_cardio_pend':'forge_cardio')||[];cdl=loc.concat(a).sort((x,y)=>x.d<y.d?1:x.d>y.d?-1:0)}
async function addCd(e){e.id='l'+Date.now();if(user&&SB){try{await dbIns(e);return true}catch(x){const p=LS('forge_cardio_pend')||[];p.unshift(e);SV('forge_cardio_pend',p);return false}}
const g=LS('forge_cardio')||[];g.unshift(e);SV('forge_cardio',g);return true}
function cap(){const g=id=>{const e=$('#'+id);return e&&e.value!=null?e.value:null};[['m','cdm'],['i','cdi'],['s','cds'],['l','cdl'],['d','cdd'],['n','cdn'],['x','cdx']].forEach(p=>{const v=g(p[1]);if(v!==null)cd[p[0]]=v})}
function setKind(k,ret){const df=ADEF[k]||ADEF['Autre'],last=cdl.find(x=>x.k==k);cd={k:k,m:last?last.m:df.m,i:last&&last.i!=null?last.i:(df.i==null?'':df.i),s:last&&last.s!=null?last.s:(df.s==null?'':df.s),l:last&&last.l!=null?last.l:(df.l==null?'':df.l),d:'',n:'',t:last&&last.sub?last.sub:(df.t||''),r:'',x:'',ret:ret||''}}
const wkStr=()=>cdDay(weekStart()),wkList=()=>cdl.filter(x=>x.d>=wkStr());
const lbl7=e=>e.k+(e.sub?' ('+e.sub+')':'')+' · '+e.m+' min'+(e.i!=null?' · '+e.i+' %':'')+(e.s!=null?' · '+e.s+' km/h':'')+(e.l!=null?' · niv. '+e.l:'')+(e.dist!=null?' · '+e.dist+' km':'')+(e.rpe!=null?' · effort '+e.rpe:'');
function mkEntry(){const ak=akOf(cd.k),f=ak[2],k=cd.k=='Autre'&&String(cd.x).trim()?String(cd.x).trim().slice(0,40):cd.k;
const e={d:cdDay(),k:k,k0:cd.k,cat:ak[1],sub:f.includes('t')?(cd.t||'Technique'):'',m:Math.round(+cd.m),i:f.includes('i')?num7(cd.i,0,30):null,s:f.includes('s')?num7(cd.s,0,30):null,l:f.includes('l')?num7(cd.l,0,30):null,dist:num7(cd.d,0,300),rpe:num7(cd.r,1,10),n:String(cd.n||'').trim().slice(0,200)};
e.kcal=kcalOf(e);delete e.k0;return e}
A.cdq=(k,b)=>{setKind(k,(typeof cur!=='undefined'&&cur&&view=='wk')?'wk':'');view='cardio';render()};
A.cdset=v=>{cap();const i=v.indexOf(':'),k=v.slice(0,i),x=v.slice(i+1);if(k=='k')setKind(x,cd.ret);else if(k=='r')cd.r=(String(cd.r)==x?'':+x);else cd[k]=['m','i','s','l'].includes(k)?+x:x;render()};
A.cdsave=async()=>{cap();const m=Math.round(+cd.m);if(!(m>0&&m<=600))return toast('Durée invalide (1 à 600 min)');const e=mkEntry(),back=cd.ret||'home';
const ok=await addCd(e);await loadCd();view=back;render();toast(ok?'Enregistré · ≈ '+e.kcal+' kcal':'Hors ligne : sera synchronisé plus tard')};
A.cdrep=async()=>{const l=cdl[0];if(!l)return toast('Rien à refaire');const e={d:cdDay(),k:l.k,cat:l.cat,sub:l.sub,m:l.m,i:l.i,s:l.s,l:l.l,dist:l.dist,rpe:l.rpe,n:''};e.kcal=kcalOf(e);const ok=await addCd(e);await loadCd();render();toast(ok?'Ajouté : '+lbl7(e):'Hors ligne : sera synchronisé plus tard')};
A.cddel=async v=>{if(!confirm('Supprimer cette activité ?'))return;if(String(v)[0]=='l'){['forge_cardio','forge_cardio_pend'].forEach(k=>{const a=(LS(k)||[]).filter(x=>x.id!=v);SV(k,a)})}else if(user&&SB){try{await SB.from('cardio_sessions').delete().eq('id',v)}catch(e){}}await loadCd();render()};
function cardiov(){const ak=akOf(cd.k),f=ak[2],walk=cd.k=='Marche inclinée',ch=(k,arr,sel,suf)=>arr.map(x=>chip(k,x,x+(suf||''),+sel==x&&sel!=='',  'cdset')).join('');
const hist9=cdl.slice(0,12).map(x=>`<div class=ex><span>${esc(lbl7(x))}<small>${esc(x.d)}${x.kcal?' · ≈ '+x.kcal+' kcal':''}${x.n?' · '+esc(x.n):''}${String(x.id)[0]=='l'&&user?' · à synchroniser':''}</small></span>${typeof hkLink=='function'?hkLink(x):''}${B('✕','cddel',x.id,'ghost')}</div>`).join('');
const durs=cd.k=='Jiu-jitsu'?[60,75,90,120]:[15,20,30,45,60,90];
return head('Activité')+`<div class=card><b>Type</b><div class=chips>${AK.map(x=>chip('k',x[0],x[0],cd.k==x[0],'cdset')).join('')}</div>${cd.k=='Autre'?`<input id=cdx class=full placeholder="Nom de l'activité" value='${escA(cd.x)}'>`:''}${f.includes('t')?`<div class=chips>${BJT.map(t=>chip('t',t,t,cd.t==t,'cdset')).join('')}</div>`:''}</div>`+
`<div class=card><b>Durée (minutes)</b><div class=chips>${ch('m',durs,cd.m)}</div><input id=cdm class=full type=number inputmode=numeric placeholder=Minutes value='${escA(cd.m)}'></div>`+
(f.includes('i')?`<div class=card><b>Inclinaison (%)</b><div class=chips>${ch('i',[0,5,8,10,12,15],cd.i)}</div><input id=cdi class=full type=number inputmode=decimal placeholder='%' value='${escA(cd.i)}'></div>`:'')+
(f.includes('s')?`<div class=card><b>Vitesse (km/h)</b><div class=chips>${ch('s',walk?[4,4.5,5,5.5,6,6.5]:[8,9,10,11,12],cd.s)}</div><input id=cds class=full type=number inputmode=decimal placeholder='km/h' value='${escA(cd.s)}'></div>`:'')+
(f.includes('l')?`<div class=card><b>Niveau de la machine</b><small>Le chiffre affiché sur la machine (par exemple 1 à 20)</small><div class=chips>${ch('l',[4,6,8,10,12,14,16,18],cd.l)}</div><input id=cdl class=full type=number inputmode=decimal placeholder='Niveau' value='${escA(cd.l)}'></div>`:'')+
`<div class=card><b>Effort perçu (optionnel)</b><small>1 très facile, 10 maximal. Sert à calculer ta charge d'entraînement.</small><div class=chips>${[4,5,6,7,8,9,10].map(x=>chip('r',x,x,+cd.r==x,'cdset')).join('')}</div></div>`+
`<div class=card><b>Détails (optionnel)</b>${f.includes('d')||walk||cd.k=='Course'||cd.k=='Vélo'||cd.k=='Natation'?`<input id=cdd class=full type=number inputmode=decimal placeholder='Distance (km)' value='${escA(cd.d)}'>`:''}<input id=cdn class=full placeholder='Note' value='${escA(cd.n)}'></div>`+B('Enregistrer','cdsave',null,'pri')+B('Annuler','nav',cd.ret||'home')+(hist9?`<div class=card><b>Dernières activités</b>${hist9}</div>`:'')}
function actStats(a){const mn=a.reduce((t,x)=>t+x.m,0),kc=a.reduce((t,x)=>t+(x.kcal||0),0);return{n:a.length,mn:mn,kc:kc}}
const QK=['Marche inclinée','StairMaster','Rameur','Jiu-jitsu','Séance libre','Autre'];
const home9=home;home=function(){const h=home9(),s=actStats(wkList()),last=cdl[0];
const c=`<div class=card><div class=row2><b>Activités · cardio, jiu-jitsu, séances libres</b><span>${s.mn} min</span></div><small>Cette semaine : ${s.n} activité${s.n>1?'s':''}${s.kc?' · ≈ '+s.kc+' kcal':''}</small><div class=chips>${QK.map(k=>`<button class=chip data-a=cdq data-v='${escA(k)}'>${esc(k)}</button>`).join('')}</div>${last?B('Refaire : '+esc(lbl7(last)),'cdrep',null,'ghost'):''}</div>`;
return h.replace('<div class=ban>',c+'<div class=ban>')};
const wk9=wk;wk=function(){const h=wk9();if(!cur)return h;const td=cdl.filter(x=>x.d==cdDay()),last=cdl[0];
const c=`<div class=card><b>Cardio après la séance</b><small>Un seul geste : choisis l'activité, la durée, enregistre.</small><div class=chips>${['Marche inclinée','StairMaster','Rameur','Vélo','Autre'].map(k=>`<button class=chip data-a=cdq data-v='${escA(k)}'>${esc(k)}</button>`).join('')}</div>${last?B('Refaire : '+esc(lbl7(last)),'cdrep',null,'ghost'):''}${td.length?td.map(x=>`<small>✓ ${esc(lbl7(x))}${x.kcal?' · ≈ '+x.kcal+' kcal':''}${typeof hkLink=='function'?' '+hkLink(x):''}</small>`).join(''):''}</div>`;
const key="<button class='pri' data-a='finish'";const i=h.indexOf(key);return i<0?h+c:h.slice(0,i)+c+h.slice(i)};
function cdCard(){const now=weekStart(),a=[];for(let i=7;i>=0;i--){const s=cdDay(now-i*6048e5),e=cdDay(now-(i-1)*6048e5);a.push(cdl.filter(x=>x.d>=s&&x.d<e).reduce((t,x)=>t+x.m,0))}const mx=Math.max(...a,1),tot=a.reduce((t,x)=>t+x,0),by={};wkList().forEach(x=>{by[x.k]=(by[x.k]||0)+x.m});
return `<div class=card><div class=row2><b>Activités</b>${B('Ajouter','cdq','Marche inclinée','ghost')}</div>`+(tot?`<div class=bars>${a.map(v=>`<i style='height:${Math.max(4,v/mx*100)}%'></i>`).join('')}</div><small>Minutes par semaine, 8 dernières semaines : ${tot} min au total</small>${Object.keys(by).length?`<small>Cette semaine : ${Object.keys(by).map(k=>esc(k)+' '+by[k]+' min').join(' · ')}</small>`:''}`:'<small>Aucune activité enregistrée</small>')+B('Analyse du coach','coach',null,'pri')+`</div>`}
const prog9=progv;progv=function(){const h=prog9(),c=cdCard(),k='<div class=card><b>Historique</b>';return h.indexOf(k)>=0?h.replace(k,c+k):h+c};
const nav9=A.nav;A.nav=v=>{nav9(v);if(v=='home'||v=='prog')loadCd().then(()=>{if(view==v&&!cur)render()})};
let lv9='';const render9=render;render=function(){const was=lv9;lv9=view;if(view=='cardio'){const y=window.scrollY||0;$('#app').innerHTML=cardiov()+(()=>{const v0=view;view='home';const n=navh();view=v0;return n})();window.scrollTo(0,was=='cardio'?y:0);return}render9()};
setTimeout(()=>loadCd().then(()=>{if(!cur&&(view=='home'||view=='prog'))render()}),1800);
render();
