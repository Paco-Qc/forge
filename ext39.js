'use strict';
/* ---- v44 : calculateur d'échauffement (Outils) + fiches « Science » sur le volume, la fréquence, la progression et l'effort ---- */
function wuPlan39(W,u){const bar=u=='kg'?20:45,inc=u=='kg'?2.5:5,pl=u=='kg'?[25,20,15,10,5,2.5,1.25]:[45,35,25,10,5,2.5],rnd=x=>Math.max(bar,Math.round(x/inc)*inc);
const st=[];if(W>=bar*2)st.push([bar,10]);[[.4,8],[.6,5],[.8,3],[.9,1]].forEach(p=>{const w=rnd(W*p[0]);if(w<W&&(!st.length||w>st[st.length-1][0]))st.push([w,p[1]])});
return st.map(s=>{let r=(s[0]-bar)/2;const o=[];pl.forEach(p=>{while(r>=p-1e-9){o.push(p);r-=p}});return{w:s[0],r:s[1],pl:o}})}
function wuCard39(){return `<div class=card><b>Échauffement</b><small>Entre ta charge de travail : Forge propose des séries d'échauffement progressives, avec les disques de chaque côté. Ce sont des repères courants, à ajuster selon tes sensations.</small><div class=row><input id=wuw type=number inputmode=decimal placeholder='Charge de travail'></div>${B('Calculer l\u2019échauffement','wuc',null,'pri')}<div id=wuo></div></div>`}
A.wuc=()=>{const W=+$('#wuw').value,u=unit(),o=$('#wuo');if(!(W>0)){o.innerHTML='<small>Entre une charge de travail.</small>';return}const p=wuPlan39(W,u);
o.innerHTML=p.length?p.map(s=>`<div class=ex><span>${s.w==(u=='kg'?20:45)?'Barre seule':s.w+' '+u}<small>${s.pl.length?'De chaque côté : '+s.pl.join(' + '):'Aucun disque'}</small></span><em>\u00d7 ${s.r}</em></div>`).join('')+`<small>Puis tes séries de travail à ${W} ${u}.</small>`:'<small>Charge trop légère pour un échauffement séparé : commence directement.</small>'};
const toolsv39=toolsv;toolsv=function(){return toolsv39()+wuCard39()};
try{HIS.push(
['Science : le volume d\u2019entraînement','Une méta-régression publiée en 2025 (Pelland et coll., 67 études et 2 058 participants) conclut que plus de séries par semaine donnent plus de masse musculaire et de force, avec des rendements décroissants, nettement plus marqués pour la force.'],
['Science : la fréquence','À volume égal, s\u2019entraîner un muscle de 1 à 6 fois par semaine donne des gains de masse très proches selon les méta-analyses récentes. Passer à 2 fois par semaine ou plus aide surtout quand le volume est élevé, et au-delà d\u2019environ 15 séries dans une séance, il vaut mieux répartir sur plusieurs jours.'],
['Science : charge ou répétitions','Dans une étude de 8 semaines (2022), monter la charge ou monter les répétitions à charge constante ont tous deux fait progresser la masse musculaire. La progression de charge était un peu meilleure pour la force maximale. Quand la charge ne peut plus monter, ajouter une répétition reste un vrai progrès.'],
['Science : s\u2019arrêter avant l\u2019échec','Une revue de 2026 sur l\u2019hypertrophie recommande des séries proches de l\u2019échec, environ 2 répétitions en réserve, avec un volume suffisant et une surcharge progressive : l\u2019assiduité à long terme compte plus que les détails.']
)}catch(e){}
const mev39=mev;mev=function(){return mev39().replace(/Forge v\d+/,'Forge v44')};
