'use strict';
/* ---- v45 : guides pratiques (échauffement et mobilité, force pour le jiu-jitsu, lexique) ---- */
const GD40=[
{t:'Échauffement et mobilité',d:'5 à 8 minutes avant la séance',p:[
'## Pourquoi s’échauffer',
'Un échauffement dynamique est un enchaînement de mouvements actifs qui monte la température et prépare les articulations. Une revue de 2024 le recommande pour réduire le risque de blessure et possiblement améliorer la performance, tout en notant que les études ne s’entendent pas toutes sur le gain de performance. C’est un avis d’experts.',
'Pour le haut du corps, une revue du British Journal of Sports Medicine trouve de bonnes preuves qu’un échauffement dynamique avec charge élevée améliore la force et la puissance. Aucune étude n’a mesuré son effet sur les blessures du haut du corps. Un court étirement statique ne change pas la puissance.',
'## Routine de 6 à 8 minutes',
'1. Deux à trois minutes de cardio léger : vélo, rameur ou marche rapide.',
'2. Trois ou quatre mouvements de mobilité pour les zones du jour.',
'3. Les séries d’approche avec le calculateur d’échauffement (Profil, Outils).',
'## Quoi faire selon la séance',
'Poussée : cercles d’épaules, rotations du haut du dos au sol, pompes lentes.',
'Tirage : écartements d’élastique, suspension à la barre sans effort, rotations du haut du dos.',
'Jambes : squat gobelet léger, fente profonde, transition 90/90 des hanches, cercles de chevilles.',
'Ce sont des repères courants, pas un protocole validé par une étude.',
'## Et les étirements',
'Une revue de la littérature note que trop d’étirements statiques réduisent temporairement la force. Garde les longs étirements pour après la séance.'],
s:[['Revue 2024 sur les échauffements dynamiques','https://pmc.ncbi.nlm.nih.gov/articles/PMC12034053/'],['British Journal of Sports Medicine : échauffement du haut du corps','https://bjsm.bmj.com/content/49/14/935'],['Revue sur la séquence d’échauffement','https://jrti.eloracenter.org/jrti/article/download/6985/3287']]},
{t:'Musculation et jiu-jitsu',d:'Quoi renforcer et comment récupérer',p:[
'## Ce que dit la recherche',
'Une revue systématique de 58 études sur des athlètes de jiu-jitsu brésilien conclut que la force maximale, isométrique et d’endurance peut être associée au succès, et que les actions décisives d’un combat dépendent surtout de la puissance musculaire.',
'Une autre revue systématique insiste sur l’endurance de la prise : en compétition, 68 % des athlètes rapportent leur plus forte fatigue aux avant-bras.',
'Pour les blessures, aucun essai ne porte sur le jiu-jitsu, mais tous sports confondus, une méta-analyse (Lauersen et coll., 2014) rapporte que le renforcement réduit les blessures à moins du tiers.',
'## Quoi ajouter à tes séances',
'Prise et avant-bras : suspensions à la barre, marches avec charge, tirages avec serviette.',
'Dos et hanches : rowings, tractions, soulevé de terre roumain, ponts de hanches.',
'Nuque : isométriques doux avec la main ou un élastique dans chaque direction, puis progression graduelle. Évite les ponts lourds au début.',
'## Récupération (repère de Forge)',
'Ce conseil ne vient pas d’une étude. Avec deux soirs de jiu-jitsu, place les séances de jambes lourdes et de tirage intense à au moins un jour d’écart, et garde 2 à 3 répétitions en réserve la veille d’un entraînement dur.'],
s:[['Profil physique et physiologique des athlètes de jiu-jitsu (revue systématique)','https://pmc.ncbi.nlm.nih.gov/articles/PMC5306420/'],['Force et conditionnement pour le jiu-jitsu (clinique RISE)','https://www.risesportsspinal.com.au/blog/strength-and-conditioning-for-bjj/']]},
{t:'Lexique',d:'RIR, RPE, tempo, deload et autres',p:[
'## RIR et RPE',
'RIR (répétitions en réserve) : le nombre de bonnes répétitions que tu aurais encore pu faire. Finir une série de 5 en pensant pouvoir en faire 2 de plus, c’est 2 RIR. À 0 RIR, tu es à l’échec.',
'RPE (effort perçu, de 1 à 10) : sur l’échelle de musculation, il se définit par le RIR. RPE 10 = 0 RIR, RPE 9 = 1 RIR, RPE 8 = 2 RIR, RPE 7 = 3 RIR. Les deux décrivent la même série avec d’autres mots.',
'Des culturistes ont estimé assez bien leurs répétitions restantes avant l’échec, alors qu’une échelle d’effort générale était moins précise pour la musculation.',
'## Autres termes',
'Série de travail : une série qui compte dans ton volume, par opposition à l’échauffement (le bouton É dans Forge).',
'Volume : le nombre de séries dures par muscle et par semaine.',
'Superset : deux exercices enchaînés sans repos.',
'Série dégressive : après l’échec, tu baisses la charge et tu continues.',
'Tempo : la vitesse de chaque phase. Un tempo 3-1-1 veut dire 3 secondes en descente, 1 en pause, 1 en montée.',
'Deload : une semaine allégée pour récupérer, souvent avec moins de séries et des charges un peu plus basses.',
'PR : record personnel. 1RM : la charge maximale pour une répétition (le calculateur d’Outils l’estime).'],
s:[['RPE et RIR : le guide complet (MASS Research Review)','https://massresearchreview.com/2023/05/22/rpe-and-rir-the-complete-guide/'],['Revue sur les échelles de répétitions en réserve','https://pmc.ncbi.nlm.nih.gov/articles/PMC11127506/']]}];
let GO40=-1;
A.gd40=()=>{GO40=-1;view='gd40';render()};
A.gdo=v=>{GO40=GO40==+v?-1:+v;render()};
function gdBody40(g){return g.p.map(x=>x.slice(0,3)=='## '?`<b class=gh40>${esc(x.slice(3))}</b>`:`<p>${esc(x)}</p>`).join('')+`<small class=gs40>Sources : ${g.s.map(z=>`<a href='${escA(z[1])}' target=_blank rel=noopener>${esc(z[0])}</a>`).join(' · ')}</small>`}
function gdv40(){return head('Guides pratiques')+`<div class=card><small>Des repères courts, avec leurs sources. Ce n’est pas un avis médical.</small></div>`+GD40.map((g,i)=>`<div class='card gd40'><button class='ghost gb40' data-a='gdo' data-v='${i}' aria-expanded='${GO40==i}'><span><b>${esc(g.t)}</b><small>${esc(g.d)}</small></span><em>${GO40==i?'−':'+'}</em></button>${GO40==i?`<div class=gt40>${gdBody40(g)}</div>`:''}</div>`).join('')+B('Retour','nav','me','ghost')}
const st40=document.createElement('style');st40.textContent='html .gb40{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;text-align:left;min-height:52px;margin:0}html .gb40 span{display:flex;flex-direction:column;gap:2px}html .gb40 em{font-style:normal;font-size:22px;color:var(--ac)}html .gt40{margin-top:10px}html .gt40 p{margin:8px 0;line-height:1.5}html .gh40{display:block;margin:14px 0 2px;color:var(--cream)}html .gs40{display:block;margin-top:12px;line-height:1.5}html .gs40 a{color:var(--ac)}';document.head.appendChild(st40);
const render40=render;render=function(){if(view=='gd40'){const y=window.scrollY||0;$('#app').innerHTML=gdv40()+(()=>{view='prog';const n=navh();view='gd40';return n})();window.scrollTo(0,GO40>=0?y:0);return}render40()};
const mev40=mev;mev=function(){return mev40().replace(/(<button class='ghost' data-a='hgal'>[^<]*<\/button>)/,'$1'+B('Guides pratiques','gd40',null,'ghost')).replace(/Forge v\d+/,'Forge v45')};
try{HIS.push(['Science : l’échauffement dynamique','Une revue de 2024 recommande un échauffement dynamique avant l’effort pour réduire le risque de blessure et possiblement améliorer la performance, mais les études ne s’entendent pas sur le gain de performance. Pour le haut du corps, aucune étude n’a mesuré l’effet sur les blessures.'])}catch(e){}
