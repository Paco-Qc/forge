'use strict';
/* ---- v47 : nutrition et suppléments (calculateur de repères + guides sourcés) ---- */
const NU42=[
{t:'Glucides et timing',d:'Ce qui compte vraiment autour de la séance',p:[
'## Ce que dit l’ISSN',
'La prise de position de l’International Society of Sports Nutrition sur le timing des nutriments (2017) retient que les réserves de glycogène sont maximisées par une alimentation riche en glucides (8 à 12 g par kilo et par jour), et qu’elles sont vidées surtout par le volume élevé d’entraînement.',
'Pour la musculation, elle fait de l’apport total de protéines de la journée la priorité, de préférence en repas bien répartis (environ toutes les 3 heures). Une dose d’environ 20 à 40 g de protéines par repas stimule au maximum la synthèse musculaire.',
'Prendre des glucides avec des protéines, ou des protéines seules, avant ou après la séance peut soutenir le gain de force et la composition corporelle.',
'## Quand le timing compte plus',
'Quand moins de 4 heures séparent deux séances qui sollicitent les mêmes muscles, la recharge rapide en glucides devient plus utile : l’ISSN cite 1,2 g par kilo et par heure.',
'## Calories',
'Forge ne donne pas de chiffre de calories : le bon apport dépend de ton poids, de ton activité et de ton objectif (prendre, garder ou perdre du poids). Un diététiste peut te le calculer.'],
s:[['ISSN : le timing des nutriments (2017)','https://pubmed.ncbi.nlm.nih.gov/28919842/']]},
{t:'Suppléments : le cadre',d:'Ce qui a des preuves, et les risques',p:[
'## Trois catégories',
'L’ISSN classe les suppléments selon la qualité des preuves : preuves solides et sécuritaires, preuves limitées ou mixtes, et peu ou pas de preuves. Elle ne soutient pas la prise de suppléments de la dernière catégorie. Parmi ceux que la recherche soutient : les boissons sportives, les glucides, la créatine, la caféine, la bêta-alanine, ainsi que les protéines et les acides aminés pour la récupération.',
'## Le risque de contamination',
'Une revue de 2023 rapporte que, selon les analyses, de 14 à 50 % des échantillons de suppléments testés contenaient des agents anabolisants ou d’autres substances interdites. L’agence antidopage américaine rappelle que la FDA n’analyse ni la sécurité, ni l’efficacité, ni l’exactitude de l’étiquette avant la vente.',
'## Comment réduire le risque',
'Choisis des produits dont les lots sont testés par un organisme indépendant (Informed Sport, NSF Certified for Sport, BSCG, HASTA, Kölner Liste), respecte la portion indiquée, et évite de cumuler plusieurs produits aux ingrédients qui se recoupent. Ces certifications réduisent le risque sans l’éliminer.',
'## Avant d’en prendre',
'Demande-toi d’abord si une raison physiologique justifie le supplément et si des preuves solides le soutiennent. Consulte un médecin ou un diététiste si tu as une condition médicale ou si tu prends des médicaments.'],
s:[['ISSN : revue et mise à jour sur les suppléments (2018)','https://pmc.ncbi.nlm.nih.gov/articles/PMC6090881/'],['Revue 2023 sur l’adultération des suppléments','https://pmc.ncbi.nlm.nih.gov/articles/PMC10570429/'],['USADA : risque lié aux suppléments','https://www.usada.org/athlete-advisory/supplement-risk-nsf-certified-for-sport/'],['Agence internationale de contrôle : suppléments','https://ita.sport/athlete-hub/supplements/']]},
{t:'Créatine',d:'Le supplément le mieux étudié',p:[
'## Ce que dit l’ISSN',
'Dans sa prise de position de 2017, l’ISSN juge la créatine monohydrate sûre et efficace, et conclut qu’il n’existe pas de preuve convaincante d’effets nuisibles, à court ou à long terme, chez des personnes en santé (jusqu’à 30 g par jour pendant 5 ans).',
'## Dose',
'Pour maintenir des réserves élevées, 3 à 5 g par jour suffisent, même si certains grands gabarits peuvent avoir besoin de 5 à 10 g. La méthode la plus rapide est une charge d’environ 0,3 g par kilo et par jour pendant 5 à 7 jours, mais elle n’est pas obligatoire : 3 à 5 g par jour élèvent aussi les réserves, en 3 à 4 semaines.',
'## Précaution',
'Ces conclusions concernent des personnes en santé. Si tu as une maladie des reins ou une autre condition médicale, demande l’avis d’un médecin avant d’en prendre.'],
s:[['ISSN : créatine, sécurité et efficacité (2017)','https://www.tandfonline.com/doi/full/10.1186/s12970-017-0173-z']]},
{t:'Caféine',d:'Dose, moment et limites',p:[
'## Ce que dit l’ISSN',
'La prise de position de 2021 conclut que la caféine améliore la performance de façon constante à des doses de 3 à 6 mg par kilo de poids corporel. La dose minimale efficace pourrait descendre à 2 mg par kilo. Des doses très élevées (environ 9 mg par kilo) causent beaucoup d’effets secondaires sans bénéfice supplémentaire.',
'La position de l’ISSN sur le café situe la dose optimale à deux à quatre tasses de café infusé, environ 60 minutes avant l’effort, selon la sensibilité et le gabarit.',
'## Repère de Forge',
'Ce conseil ne vient pas de la prise de position : la caféine peut nuire au sommeil si tu en prends tard dans la journée, et le manque de sommeil réduit la force. Prends-la plutôt avant une séance de jour ou de début de soirée.'],
s:[['ISSN : caféine et performance (2021)','https://pubmed.ncbi.nlm.nih.gov/33388079/'],['ISSN : café et performance sportive','https://www.aboutcoffee.org/health/research/international-society-of-sports-nutrition-position-stand-coffee-and-sports-performance/']]},
{t:'Vitamine D et oméga-3',d:'Peu de preuves pour le muscle',p:[
'## Ce que montrent les essais',
'Dans l’essai DO-HEALTH (2 157 adultes de 70 ans et plus, en santé), 2 000 UI de vitamine D par jour ou 1 g d’oméga-3 par jour pendant 3 ans n’ont pas amélioré la masse musculaire ni l’incidence de la sarcopénie, par rapport au placebo. Ces adultes n’avaient pas de carence en vitamine D.',
'Les auteurs notent que les preuves sur ces suppléments et le muscle restent limitées et incohérentes. Une méta-analyse citée suggère que la vitamine D (au moins 800 UI) aide à gagner du muscle quand elle est combinée à l’entraînement, mais pas seule.',
'## À retenir',
'Ces résultats viennent d’adultes plus âgés, donc ils ne s’appliquent pas directement à toi. Si tu soupçonnes une carence en vitamine D (peu de soleil l’hiver, fatigue), demande un test sanguin à ton médecin plutôt que de supplémenter à l’aveugle.'],
s:[['Essai DO-HEALTH : masse musculaire et sarcopénie (2024)','https://pmc.ncbi.nlm.nih.gov/articles/PMC11970227/'],['Essai DO-HEALTH : résultats cliniques (JAMA, 2020)','https://pmc.ncbi.nlm.nih.gov/articles/PMC7656284/']]}];
let NO42=-1;
function nuKg42(w){return LS('forge_nuw')?+LS('forge_nuw'):0}
function nuOut42(w){const u=unit(),kg=u=='lb'?w/2.2046:w,r=x=>Math.round(x);return `<div class=ex><span>Protéines par jour<small>1,4 à 2,0 g par kilo (ISSN)</small></span><em>${r(kg*1.4)} à ${r(kg*2)} g</em></div><div class=ex><span>Protéines par repas<small>environ 0,25 g par kilo, soit 20 à 40 g</small></span><em>${Math.max(20,r(kg*0.25))} g</em></div><div class=ex><span>Caféine avant l’effort<small>3 à 6 mg par kilo (ISSN)</small></span><em>${r(kg*3)} à ${r(kg*6)} mg</em></div><div class=ex><span>Créatine monohydrate<small>dose d’entretien</small></span><em>3 à 5 g</em></div>`}
A.nu42=()=>{NO42=-1;view='nu42';render()};
A.nuo=v=>{NO42=NO42==+v?-1:+v;render()};
A.nuc=()=>{const w=+$('#nuw').value,o=$('#nuo');if(!(w>0)||w>400){o.innerHTML='<small>Entre ton poids.</small>';return}SV('forge_nuw',w);o.innerHTML=nuOut42(w)};
function nuBody42(g){return g.p.map(x=>x.slice(0,3)=='## '?`<b class=gh40>${esc(x.slice(3))}</b>`:`<p>${esc(x)}</p>`).join('')+`<small class=gs40>Sources : ${g.s.map(z=>`<a href='${escA(z[1])}' target=_blank rel=noopener>${esc(z[0])}</a>`).join(' · ')}</small>`}
function nuv42(){const u=unit(),w=nuKg42();return head('Nutrition et suppléments')+`<div class=card><small>Des repères généraux tirés de prises de position et de revues, avec leurs sources. Ce n’est pas un avis médical : consulte un médecin ou un diététiste si tu as une condition médicale ou si tu prends des médicaments.</small></div><div class=card><b>Mes repères</b><small>Entre ton poids pour calculer tes quantités.</small><div class=row><input id=nuw type=number inputmode=decimal placeholder='Poids (${u})' value='${w?escA(w):''}'></div>${B('Calculer','nuc',null,'pri')}<div id=nuo>${w?nuOut42(w):''}</div></div>`+NU42.map((g,i)=>`<div class='card gd40'><button class='ghost gb40' data-a='nuo' data-v='${i}' aria-expanded='${NO42==i}'><span><b>${esc(g.t)}</b><small>${esc(g.d)}</small></span><em>${NO42==i?'−':'+'}</em></button>${NO42==i?`<div class=gt40>${nuBody42(g)}</div>`:''}</div>`).join('')+B('Retour','nav','me','ghost')}
const render42=render;render=function(){if(view=='nu42'){const y=window.scrollY||0;$('#app').innerHTML=nuv42()+(()=>{view='prog';const n=navh();view='nu42';return n})();window.scrollTo(0,NO42>=0?y:0);return}render42()};
const mev42=mev;mev=function(){return mev42().replace(/(<button class='ghost' data-a='gd40'>[^<]*<\/button>)/,'$1'+B('Nutrition et suppléments','nu42',null,'ghost')).replace(/Forge v\d+/,'Forge v47')};
try{HIS.push(
['Science : la caféine','La prise de position 2021 de l’ISSN conclut que la caféine améliore la performance de façon constante à 3 à 6 mg par kilo de poids corporel. La dose minimale efficace pourrait être de 2 mg par kilo, et les doses très élevées (environ 9 mg par kilo) causent des effets secondaires sans bénéfice de plus.'],
['Science : les suppléments contaminés','Une revue de 2023 rapporte que, selon des analyses, de 14 à 50 % des échantillons de suppléments sportifs testés contenaient des agents anabolisants ou d’autres substances interdites. Les certifications indépendantes par lot réduisent le risque sans l’éliminer.']
)}catch(e){}
