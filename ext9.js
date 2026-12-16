'use strict';
const CK7=[['Marche inclinée',1,1],['Vélo',0,0],['Course',0,1],['Elliptique',0,0],['Escaliers',0,0],['Rameur',0,0],['Natation',0,0],['Autre',0,0]];
const CDEF={'Marche inclinée':{m:30,i:10,s:5.5},'Course':{m:30,s:9},'Vélo':{m:30},'Elliptique':{m:30},'Escaliers':{m:20},'Rameur':{m:20},'Natation':{m:30},'Autre':{m:30}};
let cdl=[],cd={k:'Marche inclinée',m:30,i:10,s:5.5,d:'',n:'',l:''};
const cdDay=t=>{const d=t?new Date(t):new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const num7=(v,lo,hi)=>{if(v===''||v==null)return null;const x=+String(v).replace(',','.');return isFinite(x)&&x>=lo&&x<=hi?x:null};
async function syncCd(){const p=LS('forge_cardio_pend')||[];if(!user||!SB||!p.length)return;const rest=[];for(const e of p){try{const r=await SB.from('cardio_sessions').insert({performed_on:e.d,kind:e.k,minutes:e.m,incline:e.i,speed:e.s,distance:e.dist,notes:e.n});if(r.error)throw r.error}catch(x){rest.push(e)}}SV('forge_cardio_pend',rest)}
async function loadCd(){let a=[];if(user&&SB){try{await syncCd();const r=await SB.from('cardio_sessions').select('id,performed_on,kind,minutes,incline,speed,distance,notes').order('performed_on',{ascending:false}).limit(200);if(!r.error&&r.data)a=r.data.map(x=>({id:x.id,d:x.performed_on,k:x.kind,m:+x.minutes,i:x.incline==null?null:+x.incline,s:x.speed==null?null:+x.speed,dist:x.distance==null?null:+x.distance,n:x.notes||''}))}catch(e){}}
const loc=LS(user?'forge_cardio_pend':'forge_cardio')||[];cdl=loc.concat(a).sort((x,y)=>x.d<y.d?1:x.d>y.d?-1:0)}
async function addCd(e){e.id='l'+Date.now();if(user&&SB){try{const r=await SB.from('cardio_sessions').insert({performed_on:e.d,kind:e.k,minutes:e.m,incline:e.i,speed:e.s,distance:e.dist,notes:e.n});if(r.error)throw r.error;return true}catch(x){const p=LS('forge_cardio_pend')||[];p.unshift(e);SV('forge_cardio_pend',p);return false}}
const g=LS('forge_cardio')||[];g.unshift(e);SV('forge_cardio',g);return true}
function cap(){const g=id=>{const e=$('#'+id);return e&&e.value!=null?e.value:null};[['m','cdm'],['i','cdi'],['s','cds'],['d','cdd'],['n','cdn'],['l','cdl']].forEach(p=>{const v=g(p[1]);if(v!==null)cd[p[0]]=v})}
function setKind(k){const df=CDEF[k]||CDEF['Autre'],last=cdl.find(x=>x.k==k);cd={k:k,m:last?last.m:df.m,i:last&&last.i!=null?last.i:(df.i==null?'':df.i),s:last&&last.s!=null?last.s:(df.s==null?'':df.s),d:'',n:'',l:''}}
const wkStr=()=>cdDay(weekStart()),wkList=()=>cdl.filter(x=>x.d>=wkStr());
const lbl7=e=>e.k+' · '+e.m+' min'+(e.i!=null?' · '+e.i+' %':'')+(e.s!=null?' · '+e.s+' km/h':'')+(e.dist!=null?' · '+e.dist+' km':'');
A.cdq=k=>{setKind(k);view='cardio';render()};
A.cdset=v=>{cap();const i=v.indexOf(':'),k=v.slice(0,i),x=v.slice(i+1);if(k=='k'){setKind(x)}else cd[k]=['m','i','s'].includes(k)?+x:x;render()};
A.cdsave=async()=>{cap();const m=Math.round(+cd.m),kc=CK7.find(x=>x[0]==cd.k)||CK7[7];if(!(m>0&&m<=600))return toast('Durée invalide (1 à 600 min)');
const e={d:cdDay(),k:cd.k=='Autre'&&String(cd.l).trim()?String(cd.l).trim().slice(0,40):cd.k,m:m,i:kc[1]?num7(cd.i,0,30):null,s:kc[2]?num7(cd.s,0,30):null,dist:num7(cd.d,0,300),n:String(cd.n||'').trim().slice(0,200)};
const ok=await addCd(e);await loadCd();view='home';render();toast(ok?'Cardio enregistré':'Hors ligne : sera synchronisé plus tard')};
A.cdrep=async()=>{const l=cdl[0];if(!l)return toast('Aucun cardio à refaire');const e={d:cdDay(),k:l.k,m:l.m,i:l.i,s:l.s,dist:l.dist,n:''};const ok=await addCd(e);await loadCd();render();toast(ok?'Cardio ajouté : '+lbl7(e):'Hors ligne : sera synchronisé plus tard')};
A.cddel=async v=>{if(!confirm('Supprimer cette séance de cardio ?'))return;if(String(v)[0]=='l'){['forge_cardio','forge_cardio_pend'].forEach(k=>{const a=(LS(k)||[]).filter(x=>x.id!=v);SV(k,a)})}else if(user&&SB){try{await SB.from('cardio_sessions').delete().eq('id',v)}catch(e){}}await loadCd();render()};
function cardiov(){const kc=CK7.find(x=>x[0]==cd.k)||CK7[7],walk=cd.k=='Marche inclinée',ch=(k,arr,sel,suf)=>arr.map(x=>chip(k,x,x+(suf||''),+sel==x,'cdset')).join('');
const hist9=cdl.slice(0,12).map(x=>`<div class=ex><span>${esc(lbl7(x))}<small>${esc(x.d)}${x.n?' · '+esc(x.n):''}${String(x.id)[0]=='l'&&user?' · à synchroniser':''}</small></span>${B('✕','cddel',x.id,'ghost')}</div>`).join('');
return head('Cardio')+`<div class=card><b>Activité</b><div class=chips>${CK7.map(x=>chip('k',x[0],x[0],cd.k==x[0],'cdset')).join('')}</div>${cd.k=='Autre'?`<input id=cdl class=full placeholder="Nom de l'activité" value='${escA(cd.l)}'>`:''}</div>`+
`<div class=card><b>Durée (minutes)</b><div class=chips>${ch('m',[15,20,30,45,60,90],cd.m)}</div><input id=cdm class=full type=number inputmode=numeric placeholder=Minutes value='${escA(cd.m)}'></div>`+
(kc[1]?`<div class=card><b>Inclinaison (%)</b><div class=chips>${ch('i',[0,5,8,10,12,15],cd.i)}</div><input id=cdi class=full type=number inputmode=decimal placeholder='%' value='${escA(cd.i)}'></div>`:'')+
(kc[2]?`<div class=card><b>Vitesse (km/h)</b><div class=chips>${ch('s',walk?[4,4.5,5,5.5,6,6.5]:[8,9,10,11,12],cd.s)}</div><input id=cds class=full type=number inputmode=decimal placeholder='km/h' value='${escA(cd.s)}'></div>`:'')+
`<div class=card><b>Détails (optionnel)</b><input id=cdd class=full type=number inputmode=decimal placeholder='Distance (km)' value='${escA(cd.d)}'><input id=cdn class=full placeholder='Note' value='${escA(cd.n)}'></div>`+B('Enregistrer','cdsave',null,'pri')+B('Annuler','nav','home')+(hist9?`<div class=card><b>Derniers cardios</b>${hist9}</div>`:'')}
const home9=home;home=function(){const h=home9(),w=wkList(),mn=w.reduce((a,x)=>a+x.m,0),last=cdl[0],q=['Marche inclinée','Vélo','Course','Elliptique','Escaliers','Autre'];
const c=`<div class=card><div class=row2><b>Cardio · jours de repos</b><span>${mn} min</span></div><small>Cette semaine : ${w.length} séance${w.length>1?'s':''}</small><div class=chips>${q.map(k=>`<button class=chip data-a=cdq data-v='${escA(k)}'>${esc(k)}</button>`).join('')}</div>${last?B('Refaire : '+esc(lbl7(last)),'cdrep',null,'ghost'):''}</div>`;
return h.replace('<div class=ban>',c+'<div class=ban>')};
function cdCard(){const now=weekStart(),a=[];for(let i=7;i>=0;i--){const s=cdDay(now-i*6048e5),e=cdDay(now-(i-1)*6048e5);a.push(cdl.filter(x=>x.d>=s&&x.d<e).reduce((t,x)=>t+x.m,0))}const mx=Math.max(...a,1),tot=a.reduce((t,x)=>t+x,0);
return `<div class=card><div class=row2><b>Cardio</b>${B('Ajouter','cdq','Marche inclinée','ghost')}</div>`+(tot?`<div class=bars>${a.map(v=>`<i style='height:${Math.max(4,v/mx*100)}%'></i>`).join('')}</div><small>Minutes par semaine, 8 dernières semaines : ${tot} min au total</small>`:'<small>Aucun cardio enregistré</small>')+`</div>`}
const prog9=progv;progv=function(){const h=prog9(),c=cdCard(),k='<div class=card><b>Historique</b>';return h.indexOf(k)>=0?h.replace(k,c+k):h+c};
const nav9=A.nav;A.nav=v=>{nav9(v);if(v=='home'||v=='prog')loadCd().then(()=>{if(view==v&&!cur)render()})};
let lv9='';const render9=render;render=function(){const was=lv9;lv9=view;if(view=='cardio'){const y=window.scrollY||0;$('#app').innerHTML=cardiov()+(()=>{const v0=view;view='home';const n=navh();view=v0;return n})();window.scrollTo(0,was=='cardio'?y:0);return}render9()};
setTimeout(()=>loadCd().then(()=>{if(!cur&&(view=='home'||view=='prog'))render()}),1800);
render();
