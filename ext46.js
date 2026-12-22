'use strict';
/* ---- v51 : semaine allégée à la demande (signaux de fatigue, activation en un geste) ---- */
['dlx','dlz'].forEach(k=>{if(!SYNC.includes(k))SYNC.push(k)});
const DLX_T='récupération anticipée : une série de moins, 4-5 reps en réserve';
const phase51=phase;phase=function(){const p=phase51(),o=LS('forge_dlx'),n=Date.now();if(o&&n>=o.s&&n<o.e&&!p.dl)return Object.assign({},p,{dl:true,x:1,t:DLX_T});return p};
const dlAct=()=>{const o=LS('forge_dlx'),n=Date.now();return o&&n>=o.s&&n<o.e?o:null};
const dlf=x=>(Math.round(x*10)/10).toString().replace('.',',');
function dlAvg(key){const F=feelGet(),v=[];for(let i=0;i<7;i++){const o=F[cdDay(Date.now()-i*864e5)];if(o&&o[key]!=null&&+o[key]>0)v.push(+o[key])}return v.length>=3?{a:v.reduce((s,x)=>s+x,0)/v.length,n:v.length}:null}
function dlPlat(){try{const L=lvlMap();return Object.keys(SR).filter(k=>SR[k].length>=4&&!L[k]&&plateau(k))}catch(e){return[]}}
function dlSig(){const r=[],sl=dlAvg('k2'),en=dlAvg('k0'),co=dlAvg('k1'),pl=dlPlat();
if(sl&&sl.a<=2.5)r.push('sommeil bas : '+dlf(sl.a)+' sur 5 en moyenne');
if(en&&en.a<=2.5)r.push('énergie basse : '+dlf(en.a)+' sur 5 en moyenne');
if(co&&co.a>=3.5)r.push('courbatures élevées : '+dlf(co.a)+' sur 5 en moyenne');
if(pl.length>=3)r.push(pl.length+' exercices stagnent depuis 3 séances');
return r}
function dlSug(){if(dlAct())return null;const p=phase51();if(p.dl)return null;const z=LS('forge_dlz'),x=LS('forge_dlx'),n=Date.now();if(z&&n<z)return null;if(x&&x.e&&n<x.e+14*864e5)return null;const r=dlSig();return r.length>=2?r:null}
A.dlon=()=>{const n=Date.now();sv('dlx',{s:n,e:n+7*864e5});render();toast('Semaine allégée activée pour 7 jours')};
A.dloff=()=>{const o=LS('forge_dlx');if(o){o.e=Date.now();sv('dlx',o)}render();toast('Semaine allégée terminée')};
A.dlsn=()=>{sv('dlz',Date.now()+7*864e5);render()};
function dlEnd(o){return new Date(o.e).toLocaleDateString('fr-CA',{weekday:'long',day:'numeric',month:'long'})}
function dlCard(){const a=dlAct();if(a)return `<div class='card dl51'><b>Semaine allégée en cours</b><small>Jusqu’au ${esc(dlEnd(a))}. Une série de moins par exercice et 4 à 5 répétitions en réserve : garde les mêmes jours et les mêmes exercices.</small>${B('Terminer maintenant','dloff',null,'ghost')}</div>`;
const r=dlSug();if(!r)return '';return `<div class='card dl51'><b>Alléger cette semaine ?</b><small>Plusieurs signaux de fatigue :</small><ul>${r.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><small>Une semaine allégée (une série de moins par exercice, 4 à 5 répétitions en réserve) peut aider. La recherche sur le deload reste limitée : à toi de juger.</small>${B('Alléger 7 jours','dlon',null,'pri')}${B('Pas maintenant','dlsn',null,'ghost')}</div>`}
function dlIns(h){const c=dlCard();if(!c)return h;try{const k="<div class='card hh'>",i=h.indexOf(k);if(i>=0&&typeof endCard=='function'){const j=endCard(h,i);if(j>i)return h.slice(0,j)+c+h.slice(j)}}catch(e){}return /<div class=['"]?tl28['"]?>/.test(h)?h.replace(/(<div class=['"]?tl28['"]?>)/,c+'$1'):h}
const home46=home;home=function(){return dlIns(home46())};
function dlTool(){const a=dlAct(),r=dlSig();return `<div class='card dl51'><b>Semaine allégée</b><small>${a?'En cours jusqu’au '+esc(dlEnd(a))+'.':'Réduit d’une série chaque exercice pendant 7 jours, avec 4 à 5 répétitions en réserve.'}</small>${r.length?`<small>Signaux actuels : ${esc(r.join(' ; '))}.</small>`:'<small>Aucun signal de fatigue en ce moment.</small>'}${a?B('Terminer maintenant','dloff',null,'ghost'):B('Activer 7 jours','dlon',null,'pri')}</div>`}
const toolsv46=toolsv;toolsv=function(){return toolsv46()+dlTool()};
const st46=document.createElement('style');st46.textContent='html .dl51 ul{margin:8px 0 8px 18px;padding:0;color:var(--cream)}html .dl51 li{margin:3px 0;font-size:14px}html .dl51{border-color:rgba(238,98,8,.45)}';document.head.appendChild(st46);
const mev46=mev;mev=function(){return mev46().replace(/Forge v\d+/,'Forge v51')};
