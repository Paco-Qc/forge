'use strict';
/* Garde : ne jamais écraser le brouillon de séance depuis un autre écran */
const sd12=saveDraft;saveDraft=function(){if(view!='wk')return;return sd12.apply(this,arguments)};
/* ---- Séance de poids libre ---- */
let FR={mu:'Pectoraux',q:'',sel:[],add:0};
const frDef=()=>{const f=LS('forge_free');return f&&Array.isArray(f.e)?f.e:[]};
function defFREE(){PR.FREE={id:'FREE',n:'Séance libre',d:{L:{n:'Séance libre',e:frDef().map(x=>x.slice())}}}}
defFREE();
const nrm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const frEntry=x=>[x[0],x[1],3,x[3]=='c'?'6-10':'10-15'];
function frList(){const q=nrm(FR.q),l=EX.filter(x=>x[1]==FR.mu&&(!q||nrm(x[0]).includes(q)));return l.length?l.map(x=>`<button class='chip ${FR.sel.some(s=>s[0]==x[0])?'on':''}' data-a=fradd data-v='${escA(x[0])}'>${esc(x[0])}</button>`).join(''):'<small>Aucun résultat. Ajoute ton propre exercice ci-dessous.</small>'}
function freev(){const sel=FR.sel;
return head(FR.add?'Ajouter un exercice':'Séance libre')+`<div class=card><b>Muscle</b><div class=chips>${MU.map(m=>chip('mu',m,m,FR.mu==m,'frset')).join('')}</div><input id=frq class=full placeholder='Chercher un exercice' value='${escA(FR.q)}'></div><div class=card><b>Exercices</b><div class=chips id=frl>${frList()}</div></div>`+
`<div class=card><b>Autre exercice</b><small>Pour un mouvement qui n'est pas dans la liste.</small><div class=row><input id=frc placeholder="Nom de l'exercice">${B('Ajouter','frcust',null,'ghost')}</div></div>`+
`<div class=card><b>Ta séance${sel.length?' · '+sel.length+' exercice'+(sel.length>1?'s':''):''}</b>${sel.length?sel.map((s,i)=>`<div class=ex><span>${esc(s[0])}<small>${esc(s[1])}</small></span><em>${s[2]}×${esc(s[3])}</em>${B('−','frs',i+':-1','ghost')}${B('+','frs',i+':1','ghost')}${B('✕','frdel',i,'ghost')}</div>`).join(''):'<small>Touche des exercices pour les ajouter.</small>'}</div>`+
B(FR.add?'Ajouter à la séance':'Commencer la séance','frgo',null,'pri')+((!FR.add&&(LS('forge_free')||{}).last)?B('Même exercices que la dernière fois','frlast',null,'ghost'):'')+B('Annuler','frx',null,'ghost')}
A.fr0=()=>{FR={mu:'Pectoraux',q:'',sel:[],add:0};view='free';render()};
A.fradd0=()=>{FR={mu:'Pectoraux',q:'',sel:[],add:1};view='free';render()};
A.frset=v=>{const i=v.indexOf(':');FR.mu=v.slice(i+1);render()};
A.fradd=v=>{const x=EX.find(z=>z[0]==v);if(!x)return;const i=FR.sel.findIndex(s=>s[0]==v);if(i>=0)FR.sel.splice(i,1);else FR.sel.push(frEntry(x));render()};
A.frcust=()=>{const el=$('#frc'),n=el&&el.value?String(el.value).trim().slice(0,50):'';if(!n)return toast("Écris le nom de l'exercice");if(!FR.sel.some(s=>s[0]==n))FR.sel.push([n,FR.mu,3,'8-12']);render()};
A.frs=v=>{const p=v.split(':'),s=FR.sel[+p[0]];if(s)s[2]=Math.max(1,Math.min(8,s[2]+(+p[1])));render()};
A.frdel=v=>{FR.sel.splice(+v,1);render()};
A.frx=()=>{view=FR.add?'wk':'home';render()};
A.frlast=()=>{const f=LS('forge_free');if(!f||!f.e||!f.e.length)return toast('Aucune séance libre précédente');FR.sel=f.e.map(x=>x.slice());A.frgo()};
A.frgo=()=>{if(!FR.sel.length)return toast('Ajoute au moins un exercice');
if(FR.add&&cur&&cur.p=='FREE'){const e=frDef().concat(FR.sel.filter(s=>!frDef().some(d=>d[0]==s[0])));SV('forge_free',{e:e,last:e.map(x=>x[0])});defFREE();view='wk';render();return}
if(cur&&!confirm('Une séance est en cours. La remplacer ?'))return;
SV('forge_free',{e:FR.sel.map(x=>x.slice()),last:FR.sel.map(x=>x[0])});defFREE();cur={p:'FREE',k:'L',t:Date.now()};SV('forge_draft',{p:'FREE',k:'L',t:cur.t,v:{}});view='wk';render()};
document.addEventListener('input',e=>{const t=e.target;if(t&&t.id=='frq'){FR.q=t.value;const l=$('#frl');if(l)l.innerHTML=frList()}});
const home12=home;home=function(){let h=home12();const f=LS('forge_free'),c=`<div class=card><b>Séance de poids libre</b><small>Choisis tes exercices au fil de la séance, sans programme.</small>${B('Composer une séance','fr0',null,'pri')}${f&&f.last&&f.last.length?B('Refaire la dernière ('+f.last.length+' exercices)','frlast',null,'ghost'):''}</div>`,k='<div class=card><div class=row2><b>Activités';const i=h.indexOf(k);return i<0?h+c:h.slice(0,i)+c+h.slice(i)};
const plist12=plist;plist=function(){return plist12().replace(/<div class='card[^']*'><b>Séance libre<\/b>[\s\S]*?<\/div><\/div>/,'')};
const wk12=wk;wk=function(){let h=wk12();if(!cur||cur.p!='FREE')return h;const c=`<div class=card><b>Séance libre</b><small>Un exercice de plus ? Ajoute-le sans perdre ce que tu as noté.</small>${B('Ajouter un exercice','fradd0',null,'pri')}</div>`,k='<div class=card><b>Cardio après la séance</b>';let i=h.indexOf(k);if(i<0)i=h.indexOf("<button class='pri' data-a='finish'");return i<0?h+c:h.slice(0,i)+c+h.slice(i)};
const render12=render;render=function(){if(view=='free'){const y=window.scrollY||0;$('#app').innerHTML=freev()+(()=>{const v0=view;view='home';const n=navh();view=v0;return n})();window.scrollTo(0,y);return}render12()};
/* ---- Pont vers Apple Santé (Raccourcis iOS) ---- */
const HKT={'Marche inclinée':'walk','StairMaster':'stairs','Rameur':'row','Vélo':'bike','Elliptique':'ellip','Course':'run','Natation':'swim','Jiu-jitsu':'mma','Séance libre':'other','Sport':'other','Autre':'other'};
const hkCfg=()=>Object.assign({on:0,name:'Forge vers Santé'},LS('forge_hk')||{});
function hkUrl(p){const c=hkCfg();return 'shortcuts://run-shortcut?name='+encodeURIComponent(c.name)+'&input=text&text='+encodeURIComponent(JSON.stringify(p))}
function hkStart(d,min){const t=d==cdDay()?Date.now()-min*6e4:new Date(d+'T12:00:00').getTime();const x=new Date(t),z=n=>String(n).padStart(2,'0');return x.getFullYear()+'-'+z(x.getMonth()+1)+'-'+z(x.getDate())+'T'+z(x.getHours())+':'+z(x.getMinutes())+':00'}
function hkLink(e){if(!hkCfg().on)return '';const p={k:HKT[e.k0||e.k]||HKT[e.k]||(e.cat=='bjj'?'mma':'other'),min:e.m,kcal:e.kcal||0,km:e.dist==null?0:e.dist,start:hkStart(e.d,e.m),src:'forge'};return `<a class=chip href='${escA(hkUrl(p))}'>→ Santé</a>`}
const sumv12=sumv;sumv=function(){let h=sumv12();if(!hkCfg().on||typeof SMY==='undefined'||!SMY||!SMY.dur)return h;const kc=Math.round(5*kgNow()*SMY.dur/60),p={k:'strength',min:SMY.dur,kcal:kc,km:0,start:hkStart(cdDay(),SMY.dur),src:'forge'};return h+`<div class=card><b>Apple Santé</b><small>Envoie cette séance (${SMY.dur} min, ≈ ${kc} kcal estimées) à l'app Santé avec ton raccourci.</small><a class=chip href='${escA(hkUrl(p))}'>→ Envoyer à Santé</a></div>`};
A.hkon=()=>{const c=hkCfg();c.on=c.on?0:1;SV('forge_hk',c);render()};
A.hkname=()=>{const el=$('#hkn'),n=el&&el.value?String(el.value).trim().slice(0,60):'';if(!n)return toast('Écris le nom exact de ton raccourci');const c=hkCfg();c.name=n;SV('forge_hk',c);toast('Nom enregistré');render()};
const mev12=mev;mev=function(){const c=hkCfg(),t={k:'walk',min:10,kcal:60,km:0,start:hkStart(cdDay(),10),src:'test'};
const card=`<div class=card><b>Apple Santé</b><small>Forge ne peut pas écrire dans Santé directement. Avec un raccourci iOS, chaque activité peut y être envoyée en un toucher.</small>${B(c.on?'Activé · touche pour désactiver':'Activer le bouton → Santé','hkon',null,c.on?'ghost':'pri')}`+(c.on?`<input id=hkn class=full placeholder='Nom du raccourci' value='${escA(c.name)}'>${B('Enregistrer le nom','hkname',null,'ghost')}<a class=chip href='${escA(hkUrl(t))}'>Tester avec 10 min de marche</a><small>Recette du raccourci « ${esc(c.name)} » : 1) Raccourcis, nouveau raccourci. 2) Action « Obtenir le dictionnaire à partir de l'entrée ». 3) Trois fois « Obtenir la valeur du dictionnaire » pour les clés min, kcal et km. 4) Action « Enregistrer un entraînement » (Log Workout) avec ces valeurs, type au choix. Pour des types différents, ajoute des blocs Si sur la clé k (walk, stairs, row, bike, ellip, run, swim, mma, strength, other). La durée dynamique de cette action a posé problème sur certaines versions d'iOS : fais le test avant de t'y fier.</small>`:'')+`</div>`;
return mev12().replace('<div class=card><b>Outils</b>',card+'<div class=card><b>Outils</b>')};
render();
