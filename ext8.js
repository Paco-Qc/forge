'use strict';
const LIST7={
'Pectoraux.M':['Développé couché barre','Développé incliné barre','Développé couché haltères'],
'Pectoraux.C':['Développé incliné haltères','Développé couché haltères','Presse convergente','Dips pectoraux'],
'Pectoraux.I':['Pec deck','Écartés poulie','Écartés haltères'],
'Dos.Mv':['Tractions lestées','Tractions','Tirage vertical prise large','Tirage vertical neutre'],
'Dos.Mh':['Rowing barre penché','Rowing T-bar','Rowing poitrine appuyée','Rowing câble assis'],
'Dos.Cv':['Tirage vertical prise large','Tirage vertical neutre','Tirage poulie haute unilatéral'],
'Dos.Ch':['Rowing poitrine appuyée','Rowing câble assis','Rowing haltère unilatéral','Rowing T-bar'],
'Dos.I':['Shrugs haltères','Tirage poulie haute unilatéral','Rowing câble assis'],
'Épaules.M':['Développé militaire barre','Développé militaire haltères','Développé épaules machine'],
'Épaules.C':['Développé militaire haltères','Développé épaules machine','Développé militaire barre'],
'Épaules.Il':['Élévations latérales','Élévations latérales poulie'],
'Épaules.Ir':['Reverse pec deck','Face pull','Oiseau haltères'],
'Quadriceps.M':['Squat barre','Squat avant','Hack squat','Presse à cuisses'],
'Quadriceps.C':['Hack squat','Presse à cuisses','Squat avant','Split squat bulgare','Fentes marchées'],
'Quadriceps.I':['Leg extension'],
'Ischios.M':['Soulevé de terre roumain barre','Soulevé de terre','RDL haltères','Leg curl couché'],
'Ischios.C':['RDL haltères','Soulevé de terre roumain barre','Leg curl couché','Leg curl assis'],
'Ischios.I':['Leg curl couché','Leg curl assis','Nordic curl assisté'],
'Fessiers.C':['Hip thrust barre','Hip thrust','Hip thrust haltère','Kickback poulie'],
'Biceps.C':['Curl barre EZ','Curl haltères'],
'Biceps.I':['Curl incliné','Curl pupitre','Curl marteau','Curl câble'],
'Triceps.C':['Développé couché prise serrée','Dips lestés','Extension triceps overhead'],
'Triceps.I':['Extension triceps overhead','Pushdown triceps','Barre au front','Extension triceps haltère'],
'Mollets.I':['Mollets debout','Mollets assis'],'Abdos.I':['Crunch poulie','Relevé de jambes']};
const TP7={
PA:['Push A',[['Pectoraux','M'],['Épaules','C'],['Pectoraux','C'],['Épaules','Il'],['Triceps','C'],['Triceps','I']]],
PB:['Push B',[['Épaules','M'],['Pectoraux','C'],['Pectoraux','I'],['Épaules','Il'],['Triceps','I'],['Triceps','C']]],
PLA:['Pull A',[['Dos','Mv'],['Dos','Ch'],['Dos','Cv'],['Épaules','Ir'],['Biceps','C'],['Biceps','I']]],
PLB:['Pull B',[['Dos','Mh'],['Dos','Cv'],['Dos','I'],['Épaules','Ir'],['Biceps','I'],['Biceps','C']]],
LGA:['Legs A',[['Quadriceps','M'],['Ischios','C'],['Quadriceps','C'],['Ischios','I'],['Mollets','I'],['Abdos','I']]],
LGB:['Legs B',[['Ischios','M'],['Quadriceps','C'],['Fessiers','C'],['Quadriceps','I'],['Ischios','I'],['Mollets','I']]],
UA:['Haut A',[['Pectoraux','M'],['Dos','Mv'],['Épaules','C'],['Dos','Ch'],['Pectoraux','I'],['Biceps','I'],['Triceps','I']]],
UB:['Haut B',[['Épaules','M'],['Dos','Mh'],['Pectoraux','C'],['Dos','Cv'],['Épaules','Il'],['Biceps','C'],['Triceps','I']]],
LOA:['Bas A',[['Quadriceps','M'],['Ischios','C'],['Quadriceps','C'],['Ischios','I'],['Mollets','I'],['Abdos','I']]],
LOB:['Bas B',[['Ischios','M'],['Quadriceps','C'],['Fessiers','C'],['Quadriceps','I'],['Ischios','I'],['Mollets','I']]],
CH:['Pectoraux',[['Pectoraux','M'],['Pectoraux','C'],['Pectoraux','C'],['Pectoraux','I'],['Pectoraux','I'],['Abdos','I']]],
BK:['Dos',[['Dos','Mv'],['Dos','Mh'],['Dos','Ch'],['Dos','Cv'],['Dos','I'],['Épaules','Ir']]],
SH:['Épaules',[['Épaules','M'],['Épaules','C'],['Épaules','Il'],['Épaules','Il'],['Épaules','Ir'],['Dos','I']]],
AR:['Bras',[['Biceps','C'],['Triceps','C'],['Biceps','I'],['Triceps','I'],['Biceps','I'],['Triceps','I']]],
LE:['Jambes',[['Quadriceps','M'],['Ischios','C'],['Quadriceps','C'],['Fessiers','C'],['Quadriceps','I'],['Ischios','I'],['Mollets','I']]],
CB:['Pecs + Dos',[['Pectoraux','M'],['Dos','Mv'],['Pectoraux','C'],['Dos','Ch'],['Pectoraux','I'],['Dos','I']]],
SA:['Épaules + Bras',[['Épaules','M'],['Biceps','C'],['Triceps','C'],['Épaules','Il'],['Biceps','I'],['Triceps','I']]],
PUP:['Haut force',[['Pectoraux','M'],['Dos','Mv'],['Épaules','C'],['Dos','Mh'],['Épaules','Il'],['Biceps','C'],['Triceps','C']],'P'],
PLP:['Bas force',[['Quadriceps','M'],['Ischios','M'],['Quadriceps','C'],['Mollets','I'],['Abdos','I']],'P'],
PUH:['Haut volume',[['Pectoraux','C'],['Dos','Ch'],['Épaules','Il'],['Pectoraux','I'],['Dos','Cv'],['Biceps','I'],['Triceps','I']],'H'],
PLH:['Bas volume',[['Quadriceps','C'],['Ischios','C'],['Fessiers','C'],['Quadriceps','I'],['Ischios','I'],['Mollets','I']],'H'],
FA:['Full A',[['Quadriceps','M'],['Pectoraux','M'],['Dos','Ch'],['Épaules','Il'],['Triceps','I'],['Biceps','I']]],
FB:['Full B',[['Ischios','M'],['Épaules','M'],['Dos','Mv'],['Pectoraux','C'],['Quadriceps','I'],['Mollets','I']]],
FC:['Full C',[['Quadriceps','C'],['Pectoraux','C'],['Dos','Cv'],['Ischios','I'],['Biceps','C'],['Triceps','C']]],
FD:['Full D',[['Fessiers','C'],['Dos','Mh'],['Épaules','C'],['Pectoraux','I'],['Mollets','I'],['Abdos','I']]]};
const SP7={ppl:{n:'Push/Pull/Legs',l:'Push/Pull/Legs',dd:[3,5,6]},ul:{n:'Haut/Bas',l:'Haut/Bas',dd:[4]},phul:{n:'PHUL',l:'PHUL (force + volume)',dd:[4]},bro:{n:'Split 5 jours',l:'Split classique 5 jours',dd:[5]},arn:{n:'Arnold',l:'Arnold (6 jours)',dd:[6]},full:{n:'Full body',l:'Full body',dd:[3,4]}};
const SEQ7=(sp,d)=>({ppl:{3:['PA','PLA','LGA'],5:['PA','PLA','LGA','UB','LOB'],6:['PA','PLA','LGA','PB','PLB','LGB']},ul:{4:['UA','LOA','UB','LOB']},phul:{4:['PUP','PLP','PUH','PLH']},bro:{5:['CH','BK','LE','SH','AR']},arn:{6:['CB','SA','LE','CB','SA','LE']},full:{3:['FA','FB','FC'],4:['FA','FB','FC','FD']}}[sp][d]);
const LM7={Pectoraux:[10,22],Dos:[12,24],'Épaules':[8,20],Quadriceps:[8,18],Ischios:[6,14],Fessiers:[4,12],Biceps:[8,18],Triceps:[6,16],Mollets:[8,16],Abdos:[0,12]};
const GL7={hyper:'Hypertrophie',force:'Force',pow:'Powerbuilding'},LV7={int:'Intermédiaire',av:'Avancé',el:'Élite'};
function norm7(){const s=SP7[gs.sp7]?gs.sp7:'ppl',dd=SP7[s].dd;gs.sp7=s;if(!dd.includes(gs.days))gs.days=s=='ppl'?6:dd[dd.length-1];if(!GL7[gs.goal])gs.goal='hyper';if(!['int','av','el'].includes(gs.lvl))gs.lvl='av';if(!gs.meth)gs.meth='std';if(!gs.rec)gs.rec='bon';if(![60,75,90,120].includes(gs.time))gs.time=75;if(gs.eq!='dumb')gs.eq='gym'}
function trim7(a,cap){a=a.slice();while(a.length>cap){let k=-1;for(let i=a.length-1;i>0;i--){if(a.some((x,j)=>j!=i&&x[0]==a[i][0])){k=i;break}}a.splice(k<0?a.length-1:k,1)}return a}
function genAdv(p,seed){const sp=SP7[p.sp7]?p.sp7:'ppl',dd=SP7[sp].dd,days=dd.includes(p.days)?p.days:(sp=='ppl'?6:dd[dd.length-1]),goal=GL7[p.goal]?p.goal:'hyper',lv=p.lvl||'av',hard=p.meth=='hard',tired=p.rec=='moy',
al=p.eq=='dumb'?['d','b']:['g','d','b'],lim=p.lim||[],bad=[];if(lim.includes('sd'))bad.push('hinge');if(lim.includes('ss'))bad.push('squat');if(lim.includes('sh'))bad.push('oh');if(lim.includes('sk'))bad.push('knee');
const cap={60:5,75:7,90:8,120:9}[p.time]||7,foc=p.foc||[],uc={},seq=SEQ7(sp,days),nm={},seen={},out={},vol={},fq={},rp={};
const ok=x=>al.includes(x[2])&&!bad.includes(x[4]),byN={};EX.forEach(x=>byN[x[0]]=x);
seq.forEach(k=>nm[k]=(nm[k]||0)+1);
seq.forEach((k,di)=>{const T=TP7[k],fl=T[2],used=[],list=[],fbc={};seen[k]=(seen[k]||0)+1;
trim7(T[1],cap).forEach((s,si)=>{const mu=s[0],ro=s[1],b=ro[0];let c=(LIST7[mu+'.'+ro]||[]).map(n=>byN[n]).filter(x=>x&&ok(x)&&!used.includes(x[0]));
if(!c.length)c=EX.filter(x=>x[1]==mu&&ok(x)&&!used.includes(x[0])&&x[3]==(b=='I'?'i':'c'));if(!c.length)return;
const mn=Math.min(...c.map(x=>uc[x[0]]||0));c=c.filter(x=>(uc[x[0]]||0)==mn);const e=c[(seed||0)%c.length];uc[e[0]]=(uc[e[0]]||0)+1;used.push(e[0]);
let n=b=='M'?(goal=='hyper'?4:5):b=='C'?(goal=='force'?4:3):3;if(lv=='el'&&b=='C')n++;if(lv=='int'&&b=='M'&&goal!='hyper')n--;if(foc.includes(mu)&&(fbc[mu]=(fbc[mu]||0)+1)<=2)n++;if(tired&&b=='I')n--;if(mu=='Mollets')n=foc.includes(mu)?5:4;if(mu=='Abdos')n=3;n=Math.max(2,Math.min(6,n));
let r;if(fl=='P')r={M:'3-5',C:'5-8',I:'8-12'}[b];else if(fl=='H')r={M:'8-10',C:'8-12',I:'10-15'}[b];else if(goal=='force')r={M:'3-5',C:'5-8',I:'8-12'}[b];else if(goal=='pow')r={M:'3-5',C:'6-10',I:'10-15'}[b];else r={M:'6-8',C:'8-10',I:'10-15'}[b];
if(mu=='Mollets')r='10-15';if(mu=='Abdos')r='12-20';
let t=b=='M'?((goal=='hyper'&&fl!='P'?'Série lourde à RIR 1-2, puis séries -5 %':'Série lourde à RIR 1, puis séries -8 %')+' · repos 3 min'):b=='C'?'Progression double · RIR 1-2 · repos 2 min':'RIR 0-1 · repos 90 s';
if(!list.length)t='Échauffement progressif (40, 60, 80 %) · '+t;list.push([e[0],mu,n,r,t,ro])});
if(hard){const lastI={};list.forEach((x,i)=>{if(x[5][0]=='I')lastI[x[1]]=i});let alt=0;Object.keys(lastI).forEach(m=>{const x=list[lastI[m]];x[4]+=(alt++%2?' · dernière série : drop set -25 %':' · dernière série : rest-pause (+3 à 4 reps après 15 s)')});
for(let i=0;i<list.length-1;i++){const a=list[i],c=list[i+1];if(a[5][0]=='I'&&c[5][0]=='I'&&((a[1]=='Biceps'&&c[1]=='Triceps')||(a[1]=='Triceps'&&c[1]=='Biceps'))){a[4]+=' · superset avec '+c[0];c[4]+=' · superset avec '+a[0];i++}}}
list.forEach(x=>{x.pop();vol[x[1]]=(vol[x[1]]||0)+x[2]});new Set(list.map(x=>x[1])).forEach(m=>fq[m]=(fq[m]||0)+1);
out['d'+(di+1)]={n:T[0]+(nm[k]>1?' '+seen[k]:''),e:list}});
return{id:'G'+Date.now(),n:'Avancé · '+SP7[sp].n+' '+days+' j · '+GL7[goal],gen:1,adv:1,d:out,vol:vol,fq:fq,lv:lv}}
function advMeta(r){const f=Object.keys(r.d).length;return f+' séances par semaine · '+LV7[r.lv||'av']}
const chip7=(k,v,l,on,a)=>`<button class='chip ${on?'on':''}' data-a='${a||'gopt'}' data-v='${k}:${v}'>${l}</button>`;
const o7=(k,l,arr,sel)=>`<div class=card><b>${l}</b><div class=chips>${arr.map(x=>chip7(k,x[0],x[1],(sel===undefined?gs[k]:sel)==x[0])).join('')}</div></div>`;
const mode7=()=>`<div class=card><b>Mode du générateur</b><small>Standard : simple et rapide. Avancé : splits spécialisés, volume par muscle, techniques d'intensification.</small><div class=chips>${chip7('mode','std','Standard',gs.mode!='adv')}${chip7('mode','adv','Avancé',gs.mode=='adv')}</div></div>`;
function advOpts(){norm7();const dd=SP7[gs.sp7].dd;return o7('sp7','Structure',Object.keys(SP7).map(k=>[k,SP7[k].l]))+(dd.length>1?o7('days','Jours par semaine',dd.map(x=>[x,x])):'')+o7('goal','Objectif',Object.keys(GL7).map(k=>[k,GL7[k]]))+o7('lvl','Niveau',Object.keys(LV7).map(k=>[k,LV7[k]]))+o7('meth','Intensité',[['std','Standard (RIR 1-2)'],['hard','Intensifiée : rest-pause, drop sets, supersets']])+o7('rec','Récupération',[['bon','Bonne'],['moy','Moyenne (moins de volume)']])+o7('time','Durée par séance (min)',[60,75,90,120].map(x=>[x,x]))+o7('eq','Matériel',[['gym','Gym complet'],['dumb','Haltères']])+
`<div class=card><b>Muscles prioritaires (3 max)</b><div class=chips>${MU.filter(m=>m!='Abdos').map(m=>chip7('foc',m,m,gs.foc.includes(m),'gm7')).join('')}</div></div><div class=card><b>Limitations</b><div class=chips>${[['sd','Pas de soulevé de terre'],['ss','Pas de squat lourd'],['sh','Épaules sensibles'],['sk','Genoux sensibles']].map(x=>chip7('lim',x[0],x[1],gs.lim.includes(x[0]),'gmulti')).join('')}</div></div>`+B('Générer','ggo',null,'pri')}
function advRes(){const r=gres,st=m=>{const l=LM7[m],v=r.vol[m];return m+' '+v+(v<l[0]?' ↓':v>l[1]?' ↑':' ✓')+' · '+r.fq[m]+'×'};
return head('Ton programme avancé')+`<div class=card><b>${esc(r.n)}</b><small>${advMeta(r)}. Séries par muscle et fréquence hebdomadaire. ✓ dans la plage visée, ↓ en dessous, ↑ au-dessus.</small><div class=chips>${MU.filter(m=>r.vol[m]).map(m=>`<span class=chip>${st(m)}</span>`).join('')}</div></div>`+Object.keys(r.d).map(k=>`<div class=card><b>${esc(r.d[k].n)}</b>${r.d[k].e.map(e=>`<div class=ex><span>${esc(e[0])}<small>${esc(e[4])}</small></span><em>${e[2]}×${esc(e[3])}</em></div>`).join('')}</div>`).join('')+B('Utiliser ce programme','guse',null,'pri')+B('Autre variante','gre')+B('Modifier mes réponses','gnew')}
Object.assign(gs,{mode:gs.mode||'std',sp7:gs.sp7||'ppl',meth:gs.meth||'std',rec:gs.rec||'bon'});
const go7=A.gopt;A.gopt=v=>{const k=v.split(':')[0];go7(v);if(k=='mode'&&gs.mode=='adv'){gres=null;gs.lvl='av';gs.time=90;gs.goal=GL7[gs.goal]?gs.goal:'hyper';norm7();render()}if(k=='sp7'){const dd=SP7[gs.sp7].dd;if(!dd.includes(gs.days))gs.days=gs.sp7=='ppl'?6:dd[dd.length-1];render()}};
A.gm7=v=>{const p=v.split(':'),a=gs[p[0]],i=a.indexOf(p[1]);if(i>=0)a.splice(i,1);else{if(a.length>=3)a.shift();a.push(p[1])}render()};
const ggo7=A.ggo;A.ggo=()=>{if(gs.mode=='adv')norm7();ggo7()};
const genv7=genv;genv=function(){if(gres&&gres.adv)return advRes();if(gres)return genv7();if(gs.mode=='adv')return head('Générateur avancé')+mode7()+advOpts();return genv7().replace('<div class=card>',mode7()+'<div class=card>')};
const wk8=wk;wk=function(){let h=wk8();if(!cur)return h;const d=gp(cur.p).d[cur.k];d.e.forEach(e=>{if(e[4]){const i=h.indexOf('<b>'+esc(e[0])+'</b>');if(i<0)return;const dv=h.indexOf('</div>',i),j=h.indexOf('</small>',dv);if(dv<0||j<0)return;h=h.slice(0,j+8)+'<small class=mt7>'+esc(e[4])+'</small>'+h.slice(j+8)}});return h};
const st7=document.createElement('style');st7.textContent='.mt7{color:#ff6a2b;display:block;margin-top:4px}';document.head.appendChild(st7);
render();
