'use strict';
/* ---- v39 : bibliothèque enrichie (25 exercices, fiches complètes par mouvement, schéma de gainage) ---- */
const st32=document.createElement('style');st32.textContent=`
.fi32{margin:8px 0 2px;font-size:13.5px;line-height:1.4}
.fi32>summary{cursor:pointer;color:#ffb347;font-weight:700;padding:6px 0;list-style:none}
.fi32>summary::-webkit-details-marker{display:none}
.fi32 .fm{display:grid;grid-template-columns:auto 1fr;gap:4px 10px;margin:6px 0}
.fi32 .fm b{color:#ffb48a;font-size:12px;letter-spacing:.06em;text-transform:uppercase;padding-top:2px}
.fi32 ul{margin:4px 0 8px;padding-left:18px;color:#d6d6de}.fi32 li{margin:3px 0}
.fi32 .fs{color:#c9c9d3;margin:6px 0}
.fi32 small.nt32{display:block;margin:8px 0 0;color:#8a8a99;font-size:11.5px}
`;document.head.appendChild(st32);
/* ---- 25 exercices ajoutés : [nom, muscle, matériel, type, '', schéma, avancé, consignes] ---- */
POSE.plank=[POSE.pushup[1],POSE.pushup[1]];DG.plank=`<svg viewBox='0 -16 218 114'><g>${POSE.plank[0]}</g><g transform='translate(118,0)'>${POSE.plank[1]}</g></svg>`;CUE.plank="Corps aligné de la tête aux talons, abdos et fessiers serrés. Garde la position sans creuser le bas du dos.";
const NX32=[
["Rowing Pendlay","Dos","g","c","","rowb",1,"Barre au sol à chaque répétition, dos parallèle au sol. Tire la barre vers le bas de la poitrine de façon explosive, puis repose-la."],
["Rack pull","Dos","g","c","","dead",1,"Barre posée sur des supports à hauteur du genou. Dos plat, serre les omoplates, tire en poussant les hanches vers l'avant sans te pencher en arrière."],
["Rowing machine prise neutre (high row)","Dos","g","c","","row",0,"Poitrine contre le support, poignées prise neutre. Tire les coudes vers les hanches en serrant les omoplates, sans hausser les épaules."],
["Landmine press","Épaules","g","c","","ohp",0,"Extrémité de la barre tenue à hauteur d'épaule. Pousse en diagonale vers l'avant et le haut, bras tendu, ventre gainé, sans cambrer."],
["Développé militaire unilatéral haltère","Épaules","d","c","","ohp",0,"Un haltère à la fois, côtes basses. Pousse au-dessus de l'épaule sans te pencher sur le côté, puis redescends en contrôlant."],
["Élévations en Y banc incliné","Épaules","d","i","","rfly",0,"Allongé face au banc incliné, haltères légers. Lève les bras en Y, pouces vers le haut, en tirant vers le haut et l'arrière sans hausser les épaules."],
["Fentes avant haltères","Quadriceps","d","c","","lunge",0,"Grand pas en avant, buste droit. Descends à la verticale jusqu'à ce que le genou arrière frôle le sol, puis repousse dans le talon avant."],
["Split squat haltères","Quadriceps","d","c","","lunge",0,"Pieds fixes, un pied devant et un derrière. Descends à la verticale, genou avant dans l'axe du pied, puis remonte sans bouger les pieds."],
["Glute-ham raise","Ischios","b","c","","nordic",1,"Chevilles bloquées, corps aligné. Descends en contrôlant avec les ischios, puis remonte en fléchissant les genoux. Utilise une aide si tu ne contrôles pas la descente."],
["Nordic curl","Ischios","b","i","","nordic",1,"Genoux au sol, chevilles bloquées. Descends le plus lentement possible en gardant le corps aligné, puis aide-toi des mains pour remonter."],
["Pull-through poulie","Fessiers","g","c","","hinge",0,"Dos à la poulie basse, corde entre les jambes. Pousse les hanches vers l'arrière puis serre les fessiers pour te redresser, bras relâchés."],
["Frog pump","Fessiers","b","i","","bridge",0,"Allongé, plantes de pieds collées et genoux ouverts. Pousse les hanches vers le haut en serrant les fessiers, puis redescends sans poser le bassin."],
["Clamshell avec élastique","Fessiers","b","i","","abduct",0,"Allongé sur le côté, genoux fléchis, élastique au-dessus des genoux. Ouvre le genou du haut sans faire tourner le bassin."],
["Abduction debout élastique","Fessiers","b","i","","abduct",0,"Debout, élastique autour des chevilles ou au-dessus des genoux. Écarte la jambe sur le côté sans pencher le buste."],
["Curl Bayesian poulie","Biceps","g","i","","curlinc",0,"Dos à la poulie basse, bras derrière le corps. Fléchis le coude sans avancer l'épaule, puis redescends en gardant la tension."],
["Curl poignets (avant-bras)","Biceps","d","i","","curl",0,"Avant-bras posés sur un banc, paumes vers le haut. Laisse descendre les poignets, puis remonte. Travaille surtout les avant-bras."],
["Curl marteau croisé","Biceps","d","i","","curl",0,"Haltères en prise neutre. Monte chaque haltère vers l'épaule opposée en gardant les coudes près du corps."],
["JM press","Triceps","g","c","","sk",1,"Barre guidée ou libre, prise serrée. Descends la barre vers le haut de la poitrine et le menton, coudes pointés vers l'avant, puis pousse."],
["Extension triceps overhead barre EZ","Triceps","g","i","","triover",0,"Barre EZ au-dessus de la tête, coudes serrés. Descends derrière la tête en gardant les coudes fixes, puis étends les bras."],
["Relevé de pointes de pieds (tibial antérieur)","Mollets","b","i","","calf",0,"Dos contre un mur, talons légèrement avancés. Relève les orteils vers les tibias, puis redescends lentement."],
["Mollets presse unilatéral","Mollets","g","i","","calf",0,"Un pied à la fois sur la plateforme, talon qui dépasse. Étire bien en bas, monte sur la pointe, sans verrouiller le genou."],
["Planche (gainage)","Abdos","b","i","","plank",0,"Avant-bras au sol, corps aligné. Serre les abdos et les fessiers, respire normalement. Note la durée en secondes dans le champ répétitions."],
["Planche latérale","Abdos","b","i","","plank",0,"Sur un avant-bras, corps en ligne droite, hanches hautes. Tiens la position de chaque côté. Note les secondes dans le champ répétitions."],
["Relevé de buste (sit-up)","Abdos","b","i","","crunch",0,"Pieds calés, mains croisées sur la poitrine. Monte en enroulant le dos sans tirer sur la nuque, puis redescends en contrôle."],
["Crunch bicyclette","Abdos","b","i","","crunch",0,"Dos plaqué, mains derrière la tête sans tirer. Amène un coude vers le genou opposé en alternant, sans précipiter."]
];
NX32.forEach(x=>{if(!EX.some(e=>e[0]==x[0])){const r=[x[0],x[1],x[2],x[3],x[4]];if(x[6])r.push(1);EX.push(r)}const k='x_'+x[0];POSE[k]=POSE[x[5]];DG[k]=DG[x[5]];CUE[k]=x[7];MAP[x[0]]=k});

const ARC32={};NX21.forEach(x=>{ARC32['x_'+x[0]]=x[5]});NX32.forEach(x=>{ARC32['x_'+x[0]]=x[5]});
const SEC32='Si une douleur vive apparaît, arrête l’exercice. Ces repères sont généraux et ne remplacent pas l’avis d’un professionnel de santé.';
const PRS32="Sécurités ou partenaire pour les charges lourdes. Garde les poignets droits.";
const FI32={
bench:['Pectoraux','Deltoïdes antérieurs, triceps',['Fesses qui décollent ou dos très cambré','Coudes écartés à 90° du buste','Rebond de la charge sur la poitrine'],PRS32,'Plus facile : pompes ou machine guidée. Plus difficile : pause d’une seconde en bas, tempo lent, charge supérieure.'],
incl:['Pectoraux (haut)','Deltoïdes antérieurs, triceps',['Banc trop incliné (au-delà d’environ 45°), ce qui sollicite surtout les épaules','Arc exagéré du dos','Coudes trop écartés'],PRS32,'Plus facile : haltères légers ou machine. Plus difficile : tempo lent et charge supérieure.'],
chestpress:['Pectoraux','Deltoïdes antérieurs, triceps',['Siège mal réglé (poignées trop hautes ou basses)','Épaules arrondies vers l’avant','Coudes verrouillés en fin de poussée'],'Règle le siège avant de charger. Pousse sans à-coup.','Plus facile : charge légère, amplitude contrôlée. Plus difficile : pause en bas, tempo lent.'],
pushup:['Pectoraux','Deltoïdes antérieurs, triceps, gainage',['Bassin qui s’affaisse','Tête qui part en avant','Amplitude partielle'],'Garde le corps en ligne droite. Pose les genoux si tu perds l’alignement.','Plus facile : mains surélevées ou sur les genoux. Plus difficile : pieds surélevés, pompes lestées.'],
fly:['Pectoraux','Deltoïdes antérieurs',['Coudes trop fléchis, ce qui devient un développé','Descendre trop bas en forçant l’étirement de l’épaule','Charge trop lourde'],'Garde une légère flexion des coudes et ne force pas l’étirement.','Plus facile : poulie ou machine. Plus difficile : tempo lent et pause en position étirée.'],
rfly:['Deltoïdes postérieurs','Rhomboïdes, trapèzes moyens',['Élan du buste','Charge trop lourde','Haussement des épaules'],'Charge légère, mouvement contrôlé.','Plus facile : appui du torse sur un banc. Plus difficile : tempo lent, pause en fin de mouvement.'],
dips:['Pectoraux (bas) et triceps','Deltoïdes antérieurs',['Descendre trop bas en mettant l’épaule en tension','Balancer le corps','Épaules qui montent vers les oreilles'],'Descends jusqu’à environ 90° au coude. Arrête si l’épaule tire.','Plus facile : machine assistée ou dips sur banc. Plus difficile : lestés.'],
dipsb:['Triceps','Deltoïdes antérieurs, pectoraux',['Épaules qui montent vers les oreilles','Descendre trop bas','Bassin trop loin du banc'],'Garde le dos près du banc et les épaules basses.','Plus facile : genoux fléchis. Plus difficile : pieds surélevés, charge sur les cuisses.'],
vpull:['Grand dorsal','Biceps, rhomboïdes, trapèzes inférieurs',['Se pencher beaucoup en arrière','Tirer avec les bras plutôt qu’avec le dos','Lâcher la charge dans la phase de retour'],'Contrôle le retour sans te faire tirer vers le haut.','Plus facile : charge réduite, prise neutre. Plus difficile : tempo lent, tractions.'],
pullup:['Grand dorsal','Biceps, avant-bras, grand rond, abdominaux',['Balancer le corps pour passer','Amplitude partielle','Épaules qui montent vers les oreilles'],'Descends jusqu’aux bras presque tendus, sans te laisser tomber.','Plus facile : élastique, machine assistée, tirage vertical. Plus difficile : tractions lestées.'],
row:['Dos (rhomboïdes, trapèzes moyens, grand dorsal)','Biceps, deltoïdes postérieurs',['Élan du torse','Tirer avec les bras','Épaules qui montent'],'Garde la poitrine ouverte et le dos neutre.','Plus facile : poitrine appuyée. Plus difficile : tempo lent, pause en contraction.'],
rowb:['Dos (grand dorsal, trapèzes, rhomboïdes)','Biceps, deltoïdes postérieurs, lombaires en maintien',['Dos arrondi','Buste qui monte à chaque répétition','Charge trop lourde'],'Garde le dos plat et les genoux légèrement fléchis. Allège dès que le dos s’arrondit.','Plus facile : rowing poitrine appuyée ou haltère unilatéral. Plus difficile : tempo lent, charge supérieure.'],
inv:['Dos','Biceps, deltoïdes postérieurs, abdominaux',['Bassin qui tombe','Tirer avec la nuque','Amplitude courte'],'Corps en ligne droite du début à la fin.','Plus facile : genoux fléchis. Plus difficile : pieds surélevés, charge sur le ventre.'],
ohp:['Épaules (deltoïdes)','Triceps, trapèzes supérieurs, abdominaux',['Cambrer le bas du dos','Pousser la tête vers l’avant','Charge trop lourde pour l’épaule'],'Gaine le ventre et les fessiers. Arrête si l’épaule pince.','Plus facile : machine ou haltères assis. Plus difficile : debout à la barre, push press.'],
lat:['Deltoïdes moyens','Trapèzes supérieurs',['Élan du buste','Hausser les épaules','Monter bien au-dessus de la ligne des épaules'],'Charge légère. Garde un léger pli du coude.','Plus facile : assis ou à la machine. Plus difficile : tempo lent, poulie.'],
facepull:['Deltoïdes postérieurs et coiffe des rotateurs','Trapèzes moyens, rhomboïdes',['Charge trop lourde','Buste qui recule','Coudes qui descendent sous les mains'],'Charge légère et contrôle. Un bon exercice pour garder des épaules saines.','Plus facile : élastique. Plus difficile : tempo lent, pause en fin de traction.'],
pike:['Épaules','Triceps, trapèzes, abdominaux',['Tête qui part vers l’avant','Coudes écartés','Hanches qui descendent'],'Garde les hanches hautes et contrôle la descente.','Plus facile : mains surélevées. Plus difficile : pieds surélevés.'],
shrug:['Trapèzes supérieurs','Avant-bras',['Faire tourner les épaules','Fléchir les coudes','Amplitude courte'],'Monte droit, sans rotation.','Plus facile : charge légère. Plus difficile : pause en haut, sangles pour la prise.'],
sk:['Triceps','Deltoïdes antérieurs',['Coudes qui s’écartent','Descendre trop vite vers le visage','Charge trop lourde'],'Descends la charge en contrôle. Demande une aide pour les charges lourdes.','Plus facile : haltères ou poulie. Plus difficile : tempo lent.'],
triext:['Triceps','Deltoïdes',['Coudes qui s’écartent ou avancent','Se pencher pour pousser avec le poids du corps','Amplitude partielle'],'Garde les coudes collés au buste.','Plus facile : charge légère. Plus difficile : tempo lent, pause en bas.'],
triover:['Triceps (longue portion)','Deltoïdes',['Coudes qui s’ouvrent','Dos cambré','Charge trop lourde'],'Garde le ventre gainé et les coudes fixes.','Plus facile : poulie ou charge légère. Plus difficile : tempo lent.'],
curl:['Biceps','Brachial, avant-bras',['Élan du buste','Coudes qui avancent','Poignets cassés'],'Garde les coudes près du corps. Évite de balancer la charge.','Plus facile : charge légère, assis. Plus difficile : tempo lent, pause à la contraction.'],
curlinc:['Biceps (longue portion)','Brachial',['Coudes qui avancent','Hausser les épaules','Charge trop lourde'],'Mouvement contrôlé, étirement sans à-coup.','Plus facile : charge réduite. Plus difficile : tempo lent.'],
squat:['Quadriceps et fessiers','Adducteurs, ischios, lombaires et abdominaux en gainage',['Genoux qui rentrent','Talons qui décollent','Dos qui s’arrondit en bas du mouvement'],'Utilise des sécurités ou une barre guidée pour les charges lourdes.','Plus facile : squat gobelet ou au poids du corps. Plus difficile : barre, pause en bas, tempo lent.'],
legpress:['Quadriceps et fessiers','Adducteurs, ischios',['Bassin qui décolle du dossier','Verrouiller les genoux en haut','Genoux qui rentrent'],'Ne verrouille pas les genoux et garde le bassin collé au siège.','Plus facile : charge réduite, amplitude contrôlée. Plus difficile : unilatéral, tempo lent.'],
lunge:['Quadriceps et fessiers','Ischios, adducteurs, mollets',['Genou avant qui rentre','Buste penché','Pas trop court ou trop long'],'Appuie-toi à un support au début si l’équilibre manque.','Plus facile : poids du corps, support. Plus difficile : haltères, tempo lent.'],
legext:['Quadriceps','',['Élan','Bassin qui se soulève','Charge trop lourde'],'Ne claque pas la jambe en fin d’extension. Si le genou tire, réduis l’amplitude.','Plus facile : charge légère. Plus difficile : unilatéral, pause en haut.'],
legcurl:['Ischios','Mollets',['Bassin qui décolle','Élan','Amplitude courte'],'Contrôle le retour et garde le bassin appuyé.','Plus facile : charge réduite. Plus difficile : unilatéral, tempo lent.'],
prone:['Ischios','Mollets',['Bassin qui décolle','Élan','Amplitude courte'],'Contrôle le retour et garde le bassin appuyé.','Plus facile : charge réduite. Plus difficile : unilatéral, tempo lent.'],
hinge:['Ischios et fessiers','Lombaires, trapèzes, avant-bras',['Dos arrondi','Genoux trop fléchis (ça devient un squat)','Charge qui s’éloigne des jambes'],'Garde le dos neutre et la charge près du corps. Augmente la charge progressivement.','Plus facile : haltères légers. Plus difficile : barre, unilatéral, tempo lent.'],
dead:['Fessiers, ischios, lombaires et dos','Trapèzes, quadriceps, avant-bras',['Dos arrondi','Barre loin des jambes','Hanches qui montent avant les épaules'],'Échauffe-toi avec des séries progressives. Arrête si une douleur lombaire apparaît.','Plus facile : trap bar, rack pull. Plus difficile : charge supérieure, pause sous le genou.'],
hipthrust:['Fessiers','Ischios, adducteurs',['Cambrer le bas du dos en haut','Pieds trop proches ou trop loin','Pousser sur la pointe des pieds'],'Coussinet sur les hanches si la barre gêne. Menton rentré.','Plus facile : pont fessier au sol. Plus difficile : barre, unilatéral, pause en haut.'],
bridge:['Fessiers','Ischios',['Cambrure lombaire','Genoux qui rentrent','Élan'],'Pousse dans les talons et serre les fessiers en haut.','Plus facile : amplitude réduite. Plus difficile : une jambe, charge sur les hanches.'],
bridge1:['Fessiers','Ischios',['Cambrure lombaire','Bassin qui bascule d’un côté','Élan'],'Garde le bassin à plat. Passe à deux jambes si tu perds le contrôle.','Plus facile : deux jambes. Plus difficile : charge sur les hanches.'],
kickback:['Fessiers','Ischios',['Cambrure lombaire','Balancer la jambe','Pencher le buste'],'Mouvement lent et contrôlé, sans cambrer.','Plus facile : charge légère. Plus difficile : tempo lent, pause en haut.'],
abduct:['Fessiers (moyen et petit)','Tenseur du fascia lata',['Élan du buste','Charge trop lourde','Amplitude trop courte'],'Mouvement contrôlé, bassin stable.','Plus facile : poids du corps, élastique léger. Plus difficile : machine, élastique plus dur.'],
nordic:['Ischios','Fessiers, mollets',['Plier les hanches (fesses vers l’arrière)','Se laisser tomber','Vouloir tout faire sans assistance'],'Descends très lentement. Exercice exigeant : une descente trop rapide peut blesser les ischios.','Plus facile : élastique ou assisté, amplitude réduite. Plus difficile : descente complète, lestée.'],
calf:['Mollets (gastrocnémiens)','Soléaire',['Rebondir en bas','Amplitude courte','Plier les genoux'],'Monte sur la pointe et étire bien en bas.','Plus facile : deux jambes, au sol. Plus difficile : unilatéral, pause en haut et en bas.'],
calfs:['Soléaire','Gastrocnémiens',['Rebondir en bas','Amplitude courte','Charge trop lourde'],'Étire bien en bas, monte en contrôle.','Plus facile : charge réduite. Plus difficile : tempo lent, pause en haut.'],
crunch:['Grand droit de l’abdomen','Obliques',['Tirer sur la nuque','Prendre de l’élan','Lever le bas du dos'],'Garde le menton légèrement rentré.','Plus facile : amplitude réduite. Plus difficile : lesté, tempo lent.'],
crunchc:['Grand droit de l’abdomen','Obliques',['Tirer avec les bras','Prendre de l’élan','Charge trop lourde'],'Enroule le tronc sans tirer avec les bras.','Plus facile : charge réduite. Plus difficile : tempo lent, pause en contraction.'],
legraise:['Bas du grand droit','Fléchisseurs de hanche',['Cambrure lombaire','Élan','Jambes qui balancent'],'Si le bas du dos tire, fléchis les genoux.','Plus facile : genoux fléchis. Plus difficile : jambes tendues, suspendu.'],
plank:['Abdominaux profonds (transverse) et grand droit','Obliques, fessiers, épaules',['Bassin qui s’affaisse ou qui monte','Retenir sa respiration','Nuque cassée'],'Respire normalement. Arrête quand tu perds l’alignement.','Plus facile : sur les genoux ou mains surélevées. Plus difficile : jambe levée, durée plus longue.']
};
const arc32=name=>{const k=MAP[name];if(!k)return null;return k.startsWith('x_')?ARC32[k]:k};
function fiche32(name,open){const a=arc32(name),f=a&&FI32[a];if(!f)return '';const eq=EX.find(e=>e[0]==name);
const mus=`<div class=fm><b>Muscles</b><span>Principal : ${esc(f[0])}${f[1]?'. Secondaires : '+esc(f[1]):''}.</span></div>`;
return `<details class=fi32${open?' open':''}><summary>Fiche complète du mouvement</summary>${mus}<b class=fs>Erreurs fréquentes</b><ul>${f[2].map(x=>'<li>'+esc(x)+'</li>').join('')}</ul><div class=fs><b>Sécurité.</b> ${esc(f[3])}</div><div class=fs><b>Progression.</b> ${esc(f[4])}</div><small class=nt32>${esc(SEC32)}</small></details>`}
const xlList32=xlList;xlList=function(){let h=xlList32();if(!XL.open)return h;const M='Schéma simplifié : départ à gauche, fin du mouvement à droite.</small>',i=h.indexOf(M);return i<0?h:h.slice(0,i+M.length)+fiche32(XL.open,true)+h.slice(i+M.length)};
const guide32=A.guide;A.guide=function(v,b){guide32(v,b);try{const card=b.closest('.card'),g=card.querySelector('.gd'),row=card.querySelector('.set');if(g&&row&&!g.querySelector('.fi32'))g.insertAdjacentHTML('beforeend',fiche32(row.dataset.ex,false))}catch(e){}};
render();
