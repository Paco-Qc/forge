'use strict';
const unit7=v=>{const l=Math.hypot(v[0],v[1])||1;return[v[0]/l,v[1]/l]};
function incl7(h){const hip=[52,72],sh=Ad(hip,Dv(-125),T);return side({sh:sh,hip:hip,legs:[[[78,90],'xmax']],arms:[[h,'xmax']],ex:[pl(h)],bg:[fl,li([32,56],[56,75],'g'),li([52,76],[72,76],'g'),li([62,76],[62,92],'g')]})}
function pu7(sy,hy,fx,fy){return side({sh:[48,sy],hip:[48,hy],legs:[[[fx,fy],'xmin']],arms:[[[48,4],'xmax']],ex:[li([30,4],[66,4],'o')],bg:[]})}
function rb7(h,pr){const hip=[32,52],sh=Ad(hip,Dv(-22),T),hh=h(sh);return side({sh:sh,hip:hip,legs:[[[50,90],'xmax']],arms:[[hh,pr]],ex:[pl(ik(sh,hh,UA,FA,pr)[1])],bg:[fl]})}
function inv7(y){const f=[84,89.5],sh=[22,y],u=unit7([f[0]-sh[0],f[1]-sh[1]]),r=ik(sh,[22,62],UA,FA,'xmax');return fl+li([14,62],[34,62],'o')+li([14,62],[14,93],'g')+li([34,62],[34,93],'g')+ln([sh,f,[f[0]+6,f[1]+1.5]])+ln([sh,r[0],r[1]])+hd(Ad(sh,u,-10))}
function dp7(sy){const hy=sy+26;return side({sh:[48,sy],hip:[48,hy],legs:[[[38,Math.min(92,hy+34)],'xmin']],arms:[[[50,46],'xmin']],ex:[li([40,46],[62,46],'o')],bg:[fl]})}
function db7(sy,hy){return side({sh:[30,sy],hip:[33,hy],legs:[[[70,90],'xmax']],arms:[[[22,66],'xmin']],bg:[fl,rc(8,66,24,5),li([12,71],[12,92],'g'),li([28,71],[28,92],'g')]})}
function to7(h){const sh=[48,18],hh=ik(sh,h,UA,FA,'ymin')[1];return side({hip:[48,44],sh:sh,legs:[[[50,90],'xmax']],arms:[[h,'ymin']],ex:[pl(hh,5)],bg:[fl]})}
function ci7(h){const hip=[40,74],sh=Ad(hip,Dv(-125),T),hh=ik(sh,h,UA,FA,'ymax')[1];return side({sh:sh,hip:hip,legs:[[[62,90],'xmax']],arms:[[h,'ymax']],ex:[pl(hh,5)],bg:[fl,li([20,50],[44,76],'g'),li([44,77],[60,77],'g'),li([52,77],[52,92],'g')]})}
function cs7(up){const hip=[34,72],kn=[56,70],an=[57,88-up],sh=[34,46];return fl+ln([hip,kn,an,[an[0]+8,Math.min(an[1]+4,92)]])+ln([hip,sh])+hd([34,36])+rc(50,61,13,6,OR)+rc(22,74,24,4)}
function cr7(a){const hip=[62,64],kn=[64,90],sh=Ad(hip,Dv(a),T);return fl+ln([[42,90],kn,hip])+ln([hip,sh])+hd(Ad(sh,Dv(a),10))+li(sh,[40,-12],'o')}
function fp7(h){const sh=[48,18],hh=ik(sh,h,UA,FA,'ymin')[1];return side({hip:[48,44],sh:sh,legs:[[[50,90],'xmax']],arms:[[h,'ymin']],ex:[li(hh,[96,16],'o'),pl(hh,5)],bg:[fl]})}
function pr7(f){const hip=[46,84],r=ik(hip,f,TH,SH,'ymin');return fl+rc(14,87,56,4)+ln([hip,r[0],r[1]])+ln([[22,84],hip])+hd([11,84])}
function br7(a,one){const sh=[18,88],hip=Ad(sh,Dv(a),T),lg=[[[64,90],'ymin']];if(one)lg.push([[hip[0]+44,hip[1]-14],'ymax']);return side({sh:sh,hip:hip,legs:lg,arms:[[[hip[0]-3,hip[1]+2],'ymax']],bg:[fl]})}
function pk7(hy,sx,sy){const hip=[34,hy];return side({sh:[sx,sy],hip:hip,legs:[[[16,90],'xmin']],arms:[[[66,89],'xmin']],bg:[fl]})}
function sg7(up){const sh=[48,18-up];return side({hip:[48,44],sh:sh,legs:[[[50,90],'xmax']],arms:[[[50,sh[1]+28],'ymax']],ex:[pl([50,sh[1]+28],5)],bg:[fl]})}
function sk7(h,pr){return side({sh:[24,66],hip:[50,66],legs:[[[68,90],'xmax']],arms:[[h,pr]],ex:[pl(h)],bg:[fl,rc(8,70,70,6),li([16,76],[16,92],'g'),li([68,76],[68,92],'g')]})}
const PD7={
incl:[()=>incl7([45,29]),()=>incl7([43,47])],
chestpress:[()=>seated([48,54],'ymax',-95,[54,54]),()=>seated([66,54],'ymax',-95,[72,54])],
pullup:[()=>pu7(28,54,40,92),()=>pu7(14,40,40,78)],
rowb:[()=>rb7(s=>[s[0]+2,s[1]+29],'ymax'),()=>rb7(s=>[s[0]-6,s[1]+14],'xmin')],
inv:[()=>inv7(84),()=>inv7(70)],
dips:[()=>dp7(22),()=>dp7(36)],
dipsb:[()=>db7(40,66),()=>db7(56,82)],
triover:[()=>to7([40,2]),()=>to7([50,-10])],
curlinc:[()=>ci7([28,80]),()=>ci7([39,50])],
calfs:[()=>cs7(0),()=>cs7(6)],
crunchc:[()=>cr7(-92),()=>cr7(30)],
facepull:[()=>fp7([72,18]),()=>fp7([56,8])],
prone:[()=>pr7([90,86]),()=>pr7([66,48])],
bridge:[()=>br7(-2,0),()=>br7(-42,0)],
bridge1:[()=>br7(-2,1),()=>br7(-42,1)],
pike:[()=>pk7(50,57,62),()=>pk7(56,58,66)],
dead:[()=>hinge([34,60],-38),()=>POSE.hinge[0]],
shrug:[()=>sg7(0),()=>sg7(5)],
sk:[()=>sk7([26,40],'xmax'),()=>sk7([14,56],'ymin')]};
const SVGW7=(a,b)=>`<svg viewBox='0 -16 218 114'><g>${a}</g><g transform='translate(118,0)'>${b}</g><path d='M104 36l8 4-8 4' fill='none' stroke='${OR}' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/></svg>`;
Object.keys(PD7).forEach(k=>{POSE[k]=PD7[k].map(f=>f());DG[k]=SVGW7(POSE[k][0],POSE[k][1])});
Object.assign(CUE,{
incl:"Banc incliné à environ 30°, omoplates serrées. Descends la charge vers le haut de la poitrine, coudes à 45°, puis pousse en ligne droite.",
chestpress:"Dos collé au dossier, poignées à hauteur de la poitrine. Pousse sans verrouiller les coudes, reviens en contrôlant.",
pullup:"Départ bras tendus, épaules basses. Tire les coudes vers les hanches jusqu'à passer le menton au-dessus de la barre, sans élan, puis descends en contrôlant.",
rowb:"Buste penché à environ 45°, dos plat, genoux légèrement fléchis. Tire la charge vers le bas du ventre, coudes près du corps, sans te redresser.",
inv:"Corps gainé en ligne droite sous la barre. Tire la poitrine vers la barre en serrant les omoplates, puis descends bras tendus.",
dips:"Buste légèrement penché pour cibler les pectoraux, vertical pour les triceps. Descends jusqu'à l'étirement des épaules, remonte sans verrouiller brutalement.",
dipsb:"Mains sur le banc derrière toi, coudes vers l'arrière. Descends jusqu'à environ 90° aux coudes, puis remonte en poussant dans les paumes.",
triover:"Coudes pointés vers le haut, près de la tête. Descends la charge derrière la tête, puis tends complètement les bras sans écarter les coudes.",
curlinc:"Banc incliné, bras qui pendent derrière le buste pour étirer le biceps. Monte sans avancer les coudes, redescends complètement en contrôlant.",
calfs:"Genoux à 90°, charge sur les cuisses. Monte le plus haut possible, pause en haut, descends jusqu'à l'étirement complet.",
crunchc:"À genoux face à la poulie, mains près de la tête. Enroule le buste en rapprochant les côtes du bassin, sans tirer avec les bras ni les hanches.",
facepull:"Corde à hauteur du visage, coudes hauts. Tire vers le front en écartant la corde, serre les omoplates, reviens lentement.",
prone:"Allongé face au sol, hanches plaquées. Ramène les talons vers les fessiers, serre en haut, redescends en 2 à 3 secondes.",
bridge:"Dos au sol, pieds près des fesses. Pousse dans les talons jusqu'à aligner épaules, hanches et genoux, serre les fessiers en haut.",
bridge1:"Une jambe tendue, l'autre pied au sol. Monte le bassin en gardant les hanches à niveau, serre le fessier, descends lentement.",
pike:"Hanches hautes en V inversé, mains sous les épaules. Descends la tête entre les mains, puis repousse en gardant les hanches hautes.",
dead:"Barre contre les jambes, dos plat, hanches basses. Pousse le sol avec les pieds et tends les hanches en même temps, verrouille en haut sans cambrer.",
shrug:"Bras tendus le long du corps. Hausse les épaules vers les oreilles, pause une seconde, puis redescends complètement.",
sk:"Allongé, charge au-dessus des épaules, coudes fixes. Plie les coudes pour amener la barre vers le front, puis tends complètement."});
Object.assign(MAP,{'Développé incliné haltères':'incl','Presse convergente':'chestpress','Tractions':'pullup','Rowing inversé':'inv','Rowing haltère unilatéral':'rowb','Face pull':'facepull','Leg curl couché':'prone','Curl incliné':'curlinc','Extension triceps overhead':'triover','Extension triceps haltère':'triover','Mollets assis':'calfs','Crunch poulie':'crunchc','Pont fessier':'bridge','Pont fessier une jambe':'bridge1','Pompes pike':'pike','Dips sur banc':'dipsb'});
const NX=[['Développé incliné barre','Pectoraux','g','c','','incl'],['Développé couché haltères','Pectoraux','d','c','','bench'],['Dips pectoraux','Pectoraux','b','c','oh','dips'],
['Rowing barre penché','Dos','g','c','hinge','rowb'],['Rowing T-bar','Dos','g','c','hinge','rowb'],['Tractions lestées','Dos','g','c','','pullup'],['Tirage vertical prise large','Dos','g','c','','vpull'],['Shrugs haltères','Dos','d','i','','shrug'],
['Développé militaire barre','Épaules','g','c','oh','ohp'],['Squat barre','Quadriceps','g','c','squat','squat'],['Squat avant','Quadriceps','g','c','squat','squat'],
['Soulevé de terre roumain barre','Ischios','g','c','hinge','hinge'],['Soulevé de terre','Ischios','g','c','hinge','dead'],['Hip thrust barre','Fessiers','g','c','','hipthrust'],
['Curl barre EZ','Biceps','g','i','','curl'],['Curl pupitre','Biceps','g','i','','curl'],['Barre au front','Triceps','g','i','','sk'],['Dips lestés','Triceps','g','c','oh','dips'],['Développé couché prise serrée','Triceps','g','c','','bench']];
NX.forEach(x=>{if(!EX.some(e=>e[0]==x[0])){EX.push([x[0],x[1],x[2],x[3],x[4],1])}MAP[x[0]]=x[5]});
const gen7=gen;gen=function(p,seed){if(p.mode=='adv')return genAdv(p,seed);const full=EX.slice();EX.length=0;full.filter(x=>!x[5]).forEach(x=>EX.push(x));try{return gen7(p,seed)}finally{EX.length=0;full.forEach(x=>EX.push(x))}};
render();
