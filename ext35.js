'use strict';
/* ---- v40 : récapitulatif avant de terminer (exercices non faits, données manquantes), rappel et signal du coach ---- */
const st35=document.createElement('style');st35.textContent=`
.rc35 .it{display:grid;grid-template-columns:1fr auto;gap:10px;align-items:center;padding:11px 0;border-top:1px solid #22222c}
.rc35 .it:first-of-type{border-top:0}.rc35 .it b{font-size:15px}.rc35 .it small{margin:3px 0 0}
.rc35 .it button{width:auto;min-height:40px;padding:8px 14px;margin:0;font-size:13px}
.rc35 .pl{display:inline-block;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;border-radius:8px;padding:3px 7px;margin-left:8px;background:#1d1d27;color:#c9c9d3;vertical-align:middle}
.rc35 .pl.lt{background:rgba(255,179,71,.16);color:#ffb347}.rc35 .pl.mid{background:rgba(255,106,43,.14);color:#ffb48a}
.miss35{border-color:#ffb347!important;box-shadow:0 0 0 1px #ffb347}
.sk35 li{margin:4px 0}
`;document.head.appendChild(st35);
if(!SYNC.includes('skips'))SYNC.push('skips');
let RC35=[],BYP35=false,SKL35=null,fin35=finish;
const ST35={done:['Fait','ok'],part:['Partiel','mid'],none:['Sauté','lt'],inc:['À compléter','mid']};
function scan35(){const rows=[...document.querySelectorAll('.set')],g={};
rows.forEach(r=>{const o=+r.dataset.o;(g[o]=g[o]||{o:o,ex:r.dataset.ex,mu:r.dataset.mu,sets:[]}).sets.push({n:+r.dataset.n,wu:r.dataset.wu=='1',ck:r.querySelector('.ck').checked,w:+r.querySelector('.w').value||0,r:+r.querySelector('.r').value||0})});
const bw=n=>{const e=EX.find(x=>x[0]==n);return !!e&&e[2]=='b'};
return Object.keys(g).map(Number).sort((a,b)=>a-b).map(k=>{const e=g[k],work=e.sets.filter(s=>!s.wu),ck=work.filter(s=>s.ck),miss=ck.filter(s=>!(s.r>0)||(!(s.w>0)&&!bw(e.ex)));
const st=!ck.length?'none':miss.length?'inc':ck.length<work.length?'part':'done';
return{o:e.o,ex:e.ex,mu:e.mu,st:st,n:ck.length,tot:work.length,miss:miss.map(s=>s.n)}})}
function logSkips35(L){const sk=L.filter(x=>x.st=='none').map(x=>x.ex);SKL35=sk.length?sk:null;if(!sk.length)return;
try{const P=gp(cur.p),l=LS('forge_skips')||[];l.unshift({d:new Date().toISOString(),day:P.d[cur.k].n,ex:sk});sv('skips',l.slice(0,30))}catch(e){}}
finish=async function(){if(BYP35){BYP35=false;logSkips35(RC35);return fin35()}
SKL35=null;if(view!='wk'||busy||!cur)return fin35();
const L=scan35(),bad=L.filter(x=>x.st!='done');RC35=L;
if(!L.length||!bad.length||L.every(x=>x.st=='none'))return fin35();
try{saveDraft()}catch(e){}view='recap';render()};
function recapv(){const L=RC35,c=k=>L.filter(x=>x.st==k).length,bad=L.filter(x=>x.st!='done'),tot=L.reduce((a,x)=>a+x.n,0),all=L.reduce((a,x)=>a+x.tot,0);
const det=x=>x.st=='none'?'Aucune série cochée. Elle ne sera pas enregistrée.':x.st=='part'?x.n+' série'+(x.n>1?'s':'')+' sur '+x.tot+' cochée'+(x.n>1?'s':'')+'. Les séries non cochées ne seront pas enregistrées.':'Série'+(x.miss.length>1?'s ':' ')+x.miss.join(', ')+' cochée'+(x.miss.length>1?'s':'')+' avec des répétitions ou une charge manquantes.';
return head('Avant de terminer')+`<div class='card rc35'><b>Récapitulatif de ta séance</b><small>${tot} série${tot>1?'s':''} cochée${tot>1?'s':''} sur ${all} prévue${all>1?'s':''} · ${c('done')} exercice${c('done')>1?'s':''} complet${c('done')>1?'s':''}, ${c('part')} partiel${c('part')>1?'s':''}, ${c('none')} sauté${c('none')>1?'s':''}, ${c('inc')} à compléter.</small>${bad.map(x=>`<div class=it><div><b>${esc(x.ex)}</b><span class='pl ${ST35[x.st][1]}'>${ST35[x.st][0]}</span><small>${esc(det(x))}</small></div><button class=ghost data-a=rcgo data-v=${x.o}>Compléter</button></div>`).join('')}<small>Tu peux revenir ajuster ta séance, ou la terminer quand même : les exercices non faits sont simplement ignorés (ni volume ni records) et rappelés à ta prochaine séance du même jour.</small></div>`+B('Terminer quand même','rcfin',null,'pri')+B('Revenir à la séance','rcback',null,'ghost')}
A.rcback=()=>{view='wk';render();try{window.scrollTo(0,0)}catch(e){}};
A.rcgo=v=>{const o=+v,x=RC35.find(y=>y.o===o);view='wk';render();try{const rows=[...document.querySelectorAll('.set')].filter(r=>+r.dataset.o===o);rows.forEach(r=>{if(x&&x.miss.includes(+r.dataset.n)){const w=r.querySelector('.w'),q=r.querySelector('.r');if(w&&!(+w.value>0))w.classList.add('miss35');if(q&&!(+q.value>0))q.classList.add('miss35')}});
const c=rows[0]&&rows[0].closest('.card');if(c){window.scrollTo(0,Math.max(0,c.getBoundingClientRect().top+(window.scrollY||0)-12))}}catch(e){}};
A.rcfin=()=>{BYP35=true;view='wk';render();finish()};
const render35=render;render=function(){if(view=='recap'){if(!cur){view='home';return render35()}$('#app').innerHTML=recapv();window.scrollTo(0,0);return}render35()};
const sumv35=sumv;sumv=function(){const h=sumv35();if(!SKL35||!SKL35.length)return h;return h+`<div class='card sk35'><b>Exercices non faits</b><ul>${SKL35.map(n=>'<li>'+esc(n)+'</li>').join('')}</ul><small>Ils seront rappelés au début de ta prochaine séance du même jour.</small></div>`};
const wk35=wk;wk=function(){let h=wk35();if(!cur)return h;try{const P=gp(cur.p),dn=P.d[cur.k].n,sk=(LS('forge_skips')||[]).find(x=>x.day==dn&&Date.now()-new Date(x.d).getTime()<28*864e5);
if(sk&&sk.ex&&sk.ex.length){const i=h.indexOf('</small>');if(i>=0)h=h.slice(0,i+8)+'<div class=cb30><b>Rappel</b>La dernière fois, tu as sauté : '+esc(sk.ex.slice(0,4).join(', '))+(sk.ex.length>4?'…':'')+'.</div>'+h.slice(i+8)}}catch(e){}return h};
const ses35=ses29;ses29=function(S){const R=ses35(S);if(!R)return R;try{const cut=Date.now()-42*864e5,cnt={};(LS('forge_skips')||[]).filter(x=>new Date(x.d).getTime()>=cut).slice(0,8).forEach(x=>x.ex.forEach(e=>{cnt[e]=(cnt[e]||0)+1}));
const rep=Object.keys(cnt).filter(k=>cnt[k]>=2);if(rep.length)R.fl.push({t:'Exercices souvent sautés',st:'mid',m:rep.slice(0,3).join(', ')+' : sauté'+(rep.length>1?'s':'')+' plusieurs fois récemment. Remplace-les par un exercice que tu fais volontiers ou allège le programme : une séance complète que tu tiens vaut mieux.',s:[]})}catch(e){}return R};
const mev35=mev;mev=function(){return mev35().replace(/Forge v\d+/,'Forge v40')};
render();
