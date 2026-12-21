'use strict';
/* ---- v33 : analyse approfondie (profil, tendances, progression par exercice, croisement des données) ---- */
['pf2'].forEach(k=>{if(!SYNC.includes(k))SYNC.push(k)});
Object.assign(SRC26,{
sch22:['Schumann 2022','Schumann M et al. Compatibility of Concurrent Aerobic and Resistance Training for Muscle Hypertrophy and Strength: A Systematic Review and Meta-analysis. Sports Med 2022.','https://pubmed.ncbi.nlm.nih.gov/34757594/'],
held:['Held 2026','Held S et al. Maximizing Adaptations in Concurrent Training: An Umbrella Review of Meta-analyses. Sports Med 2026.','https://read.qxmd.com/read/41762427/maximizing-adaptations-in-concurrent-training-an-umbrella-review-of-meta-analyses'],
kno:['Knowles 2018','Knowles OE et al. Inadequate sleep and muscle strength: Implications for resistance training. J Sci Med Sport 2018.','https://www.jsams.org/article/S1440-2440(18)30030-6/abstract'],
eas:['Easow 2025','Easow J et al. Implications of sleep loss or sleep deprivation on muscle strength: a systematic review. Sleep Breath 2025;29(4):242.','https://pmc.ncbi.nlm.nih.gov/articles/PMC12263768/']});
const PF27=()=>{const o=Object.assign({age:'u60',lvl:'int',goal:'hyper'},LS('forge_pf2')||{});return o};
const TH27={deb:{lo:4,ok:6,hi:14},int:{lo:6,ok:10,hi:20},av:{lo:8,ok:12,hi:24}};
const thr27=P=>{const t=TH27[P.lvl]||TH27.int,f=P.goal=='force'?0.7:P.goal=='sante'?0.5:1,r=x=>Math.max(1,Math.round(x*f));return{lo:r(t.lo),ok:r(t.ok),hi:r(t.hi)}};
A.pf2=v=>{const p=String(v).split(':'),o=PF27();o[p[0]]=p[1];sv('pf2',o);render()};
/* ---- chargement de l'historique par exercice (9 semaines) ---- */
let H27=null;
async function loadH27(){const since=cdDay(Date.now()-63*864e5);let rows=[];
if(user&&SB){try{const r=await fetchAll((a,b)=>SB.from('exercise_daily').select('exercise,muscle,d,est,e1,top,n').gte('d',since).order('d').order('exercise').order('est').range(a,b));if(!r.error)rows=r.data.filter(x=>!x.est||estOn()).map(x=>({d:x.d,ex:x.exercise,mu:x.muscle,n:+x.n,e1:+x.e1,top:+x.top}))}catch(e){}}
(user?(LS('forge_pending')||[]):(LS('forge_hist')||[]).concat(LS('forge_pending')||[])).forEach(h=>{const d=String(h.d).slice(0,10);if(d<since)return;const m={};(h.rows||[]).forEach(x=>{if(x.wu||!(x.r>=1)||x.w<0)return;const o=m[x.ex]=m[x.ex]||{d:d,ex:x.ex,mu:x.mu||'',n:0,e1:0,top:0};o.n++;const e=x.w*(1+x.r/30);if(e>o.e1)o.e1=e;if(x.w>o.top)o.top=x.w});Object.keys(m).forEach(k=>rows.push(m[k]))});
H27=rows}
const wix27=t=>Math.round((weekStart()-ad24(ds24(t),-wdi24(t)))/6048e5);
const avgFeel27=(w,k)=>{const fm=LS('forge_feel')||{},v=[];for(let ms=w.from;ms<w.to;ms+=864e5){const o=fm[cdDay(ms+43200000)];if(o&&o[k]!=null)v.push(o[k])}return v.length?{a:v.reduce((s,x)=>s+x,0)/v.length,n:v.length}:null};
/* ---- ana26 personnalisée (niveau, objectif, âge) ---- */
const ana26b=ana26;
ana26=function(w){const P=PF27(),T=thr27(P),base=ana26b(w),by={};base.forEach(x=>by[x.k]=x);const out=[];
const sets=w.sets||{},tot=MU.reduce((s,m)=>s+(sets[m]||0),0);
if(tot>0){const lo=MU.filter(m=>(sets[m]||0)<T.lo),hi=MU.filter(m=>(sets[m]||0)>T.hi),cls=n=>n<T.lo?'lt':n<T.ok?'mid':n<=T.hi?'ok':'mid';
by.vol={k:'vol',t:'Séries par muscle',st:lo.length>=4?'lt':lo.length?'mid':'ok',v:tot+' séries de travail',mus:MU.map(m=>[m,sets[m]||0,cls(sets[m]||0)]),d:'Repères de l’app pour ton niveau : moins de '+T.lo+' séries = faible, '+T.ok+' à '+T.hi+' = solide, plus de '+T.hi+' = élevé.',m:(lo.length?'À renforcer : '+lo.join(', ')+'. Ajoute 2 à 4 séries par semaine sur ces muscles. ':'Tous les muscles ont un volume correct. ')+'Plus de séries par semaine tendent à donner plus de gains, avec des rendements décroissants. À volume égal, la fréquence compte peu.'+(hi.length?' Volume élevé sur '+hi.join(', ')+' : surveille la fatigue.':''),s:['pel','sch']}}else delete by.vol;
const sm=STG(),v=[];for(let ms=w.from;ms<w.to;ms+=864e5){const x=sm[cdDay(ms+43200000)];if(x!=null)v.push(x)}
if(v.length){const av=v.reduce((s,x)=>s+x,0)/v.length,o60=P.age=='o60',okT=o60?6000:8000;let m2,s2;if(v.length<3){s2='mid';m2='Saisis tes pas au moins 3 jours pour une moyenne fiable.'}else if(av>=okT){s2='ok';m2='Moyenne dans la zone associée aux plus grands bénéfices pour ton groupe d’âge ('+(o60?'6 000 à 8 000 pas, 60 ans et plus':'8 000 à 10 000 pas, moins de 60 ans')+').'}else if(av>=4000){s2='mid';m2='Chaque tranche de 1 000 pas de plus par jour est associée à environ 15 % de risque de décès toutes causes en moins. Prochain objectif : '+Math.min(okT,Math.round(av/1000)*1000+1000).toLocaleString('fr-CA')+' pas par jour.'}else{s2='lt';m2='Moyenne basse. Des bénéfices apparaissent dès environ 4 000 pas par jour. Commence par +1 000.'}
by.pas={k:'pas',t:'Pas',st:s2,v:Math.round(av).toLocaleString('fr-CA')+' pas par jour',d:v.length+' jour'+(v.length>1?'s':'')+' saisi'+(v.length>1?'s':'')+'. Données d’observation : association, pas preuve de cause.',m:m2,s:['pal','ban','din']}}else delete by.pas;
['aer','frc','vol','pas','rec'].forEach(k=>{if(by[k])out.push(by[k])});return out};
/* ---- analyse approfondie ---- */
function deep27(){if(!H27)return null;const P=PF27(),T=thr27(P),W=Array.from({length:9},()=>({})),rows=H27;
rows.forEach(r=>{const i=wix27(new Date(r.d+'T12:00:00').getTime());if(i>=0&&i<9&&r.mu&&r.mu!='Autre')W[i][r.mu]=(W[i][r.mu]||0)+r.n});
const avg=(i0,i1,m)=>{let s=0;for(let i=i0;i<=i1;i++)s+=(W[i][m]||0);return s/(i1-i0+1)},act=W.slice(1,9).filter(o=>Object.keys(o).length).length;
const mus=MU.map(m=>({m:m,a:avg(1,4,m),p:avg(5,8,m)})),ta=mus.reduce((s,x)=>s+x.a,0),tp=mus.reduce((s,x)=>s+x.p,0);
const hs=hist.map(x=>wix27(new Date(x.d).getTime())),sess=(i0,i1)=>hs.filter(i=>i>=i0&&i<=i1).length/(i1-i0+1),sa=sess(1,4),sp=sess(5,8);
const L=lvlMap(),by={};rows.forEach(r=>{if(L[r.ex]||!(r.e1>0))return;const o=by[r.ex]=by[r.ex]||{};if(!o[r.d]||r.e1>o[r.d].e1)o[r.d]={d:r.d,e1:r.e1,mu:r.mu}});
const ex={up:[],flat:[],down:[]};Object.keys(by).forEach(k=>{const a=Object.keys(by[k]).sort().map(d=>by[k][d]);if(a.length<4)return;const n=a.length>=5?3:2,rec=Math.max(...a.slice(-n).map(x=>x.e1)),pri=Math.max(...a.slice(0,a.length-n).map(x=>x.e1)),r=rec/pri,mu=a[a.length-1].mu,o={ex:k,mu:mu,r:r,n:a.length};(r>=1.02?ex.up:r<=0.97?ex.down:ex.flat).push(o)});
return{W:W,mus:mus,ta:ta,tp:tp,sa:sa,sp:sp,ex:ex,act:act,T:T,P:P}}
function cross27(D,w){const it=[],P=D.P,T=D.T,aer=ana26b(w).find(x=>x.k=='aer'),eq=aer?parseInt(aer.v):0,sl=avgFeel27(w,'k2'),co=avgFeel27(w,'k1'),en=avgFeel27(w,'k0'),sm=STG(),v=[];
for(let ms=w.from;ms<w.to;ms+=864e5){const x=sm[cdDay(ms+43200000)];if(x!=null)v.push(x)}
const stag=D.ex.flat.length+D.ex.down.length,prog=D.ex.up.length;
if(eq>300&&co&&co.a>=3.5)it.push({t:'Cardio élevé et courbatures',st:'lt',m:'Tu as '+eq+' min d’aérobie en équivalent modéré et des courbatures élevées. Garde le cardio plutôt modéré les jours de jambes et fais la musculation avant le cardio quand tu les combines.',s:['held','who']});
if(eq>=150&&prog>0&&prog>=stag)it.push({t:'Cardio et progression',st:'ok',m:'Tu fais '+eq+' min d’aérobie et tes charges progressent : le cardio ne semble pas freiner ta musculation. C’est cohérent avec les méta-analyses, qui ne montrent pas de frein moyen sur la prise de muscle.',s:['sch22','held']});
if(sl&&sl.a<=2.5&&stag>=2)it.push({t:'Sommeil et plateaux',st:'lt',m:stag+' exercices stagnent ou reculent alors que ton sommeil est bas ('+sl.a.toFixed(1)+'/5). Plusieurs nuits courtes de suite peuvent réduire la force aux mouvements composés. Priorise le sommeil avant d’ajouter du volume.',s:['kno','eas']});
if(D.act>=4&&D.tp>0&&D.ta<D.tp*0.75)it.push({t:'Volume en baisse',st:'mid',m:'Ton volume moyen a baissé de '+Math.round((1-D.ta/D.tp)*100)+' % sur les 4 dernières semaines complètes ('+D.sa.toFixed(1)+' séances par semaine contre '+D.sp.toFixed(1)+'). Retrouve d’abord la régularité : toute quantité aide, et la constance compte le plus.',s:['acsm','pel']});
if(en&&en.n>=3&&en.a<=2.5&&MU.some(m=>(D.mus.find(x=>x.m==m).a)>T.hi))it.push({t:'Énergie basse et volume élevé',st:'mid',m:'Ton énergie est basse ('+en.a.toFixed(1)+'/5) et certains muscles dépassent ton volume solide. Une semaine de récupération (une série de moins par exercice) peut aider.',s:[]});
if(v.length>=3&&v.reduce((s,x)=>s+x,0)/v.length<4000&&eq<75)it.push({t:'Peu de mouvement',st:'lt',m:'Peu d’aérobie et moins de 4 000 pas par jour. Ajoute 10 à 15 min de marche chaque jour : l’OMS recommande de remplacer la sédentarité par de l’activité de toute intensité.',s:['who','ban']});
const g=n=>D.mus.find(x=>x.m==n).a,push=g('Pectoraux')+g('Épaules')+g('Triceps'),pull=g('Dos')+g('Biceps');
if(D.ta>0&&pull>0&&push>1.5*pull)it.push({t:'Poussée et tirage',st:'mid',m:'Tu fais beaucoup plus de poussée ('+push.toFixed(0)+' séries par semaine) que de tirage ('+pull.toFixed(0)+'). Ajoute quelques séries de dos pour équilibrer les épaules. Repère de l’app.',s:[]});
if(stag>=2&&!it.some(x=>x.t=='Sommeil et plateaux'))it.push({t:'Plateaux sans cause évidente',st:'mid',m:stag+' exercices stagnent alors que ton sommeil ne semble pas en cause. Vérifie le volume du muscle, change la plage de répétitions ou prends la semaine de récupération.',s:['pel']});
return it}
function deepHtml27(w){const D=deep27();if(!D)return `<div class='card an26'><b>Analyse sur plusieurs semaines</b><small>Chargement de ton historique…</small></div>`;
if(D.act<3)return `<div class='card an26'><b>Analyse sur plusieurs semaines</b><small>Pas encore assez de données : il faut au moins 3 semaines avec des séances pour voir des tendances.</small></div>`;
const T=D.T,cls=a=>a<T.lo?'lt':a<T.ok?'mid':a<=T.hi?'ok':'mid',arrow=x=>x.p>0&&x.a<x.p*0.75?'↘':x.a>x.p*1.25&&x.a>0?'↗':'→';
let h=`<div class='card an26'><div class=row2><b>Tendances sur 4 semaines</b></div><small>Séries de travail par semaine, moyenne des 4 dernières semaines complètes. Flèche : comparé aux 4 semaines d’avant.</small><div class=mus>${D.mus.map(x=>`<span class='${cls(x.a)}'>${esc(x.m)} ${x.a.toFixed(1).replace('.',',')} ${arrow(x)}</span>`).join('')}</div><small>Séances par semaine : ${D.sa.toFixed(1).replace('.',',')} (avant : ${D.sp.toFixed(1).replace('.',',')}).</small>${tg26(['pel','acsm'])}</div>`;
const e=D.ex,tot=e.up.length+e.flat.length+e.down.length;
if(tot){const li=(a,l)=>a.length?`<div class=ex><span>${l}<small>${a.slice(0,5).map(o=>esc(o.ex)+' ('+(o.r>=1?'+':'')+((o.r-1)*100).toFixed(0)+' %)').join(' · ')}</small></span></div>`:'';
const low=D.mus.filter(x=>x.a<T.lo).map(x=>x.m),adv=[];
const stg=e.flat.concat(e.down);if(stg.length){stg.forEach(o=>{if(low.includes(o.mu)&&!adv.includes('vol'))adv.push('vol')});}
h+=`<div class='card an26'><b>Progression par exercice</b><small>Estimation de ta force (1RM) : meilleures 2 à 3 dernières séances contre les précédentes, sur 9 semaines. Machines à niveaux exclues.</small><div class=stats3><div class=card><b>${e.up.length}</b><small>progressent</small></div><div class=card><b>${e.flat.length}</b><small>stagnent</small></div><div class=card><b>${e.down.length}</b><small>reculent</small></div></div>${li(e.up,'Progressent')}${li(e.flat,'Stagnent')}${li(e.down,'Reculent')}${stg.length?`<div class=fact>${adv.includes('vol')?'Certains plateaux touchent des muscles à faible volume ('+esc(low.join(', '))+') : ajoute des séries avant de changer autre chose. ':''}Sinon : essaie −10 % de charge puis remonte, change la plage de répétitions, ou prends la semaine de récupération.</div>`:'<div class=fact>Aucun plateau repéré. Continue la progression double.</div>'}${tg26(['pel'])}</div>`}
else h+=`<div class='card an26'><b>Progression par exercice</b><small>Il faut au moins 4 séances d’un même exercice sur 9 semaines pour évaluer sa progression.</small></div>`;
const cx=cross27(D,w);
h+=`<div class='card an26'><b>Croisement des données</b><small>Séances, cardio, pas et ressenti analysés ensemble.</small>${cx.length?cx.map(x=>`<div class=row2><b>${esc(x.t)}</b><span class='stt ${x.st}'>${{ok:'Positif',mid:'À surveiller',lt:'À prioriser'}[x.st]}</span></div><div class=fact>${esc(x.m)}</div>${tg26(x.s)}`).join(''):'<div class=fact>Aucune alerte croisée : tes données ne montrent pas de conflit entre ta musculation, ton cardio, tes pas et ta récupération.</div>'}</div>`;
return h}
/* ---- page d'analyse ---- */
function pfHtml27(){const P=PF27(),c=(k,v,l)=>`<button class='chip${P[k]==v?' on':''}' data-a=pf2 data-v='${k}:${v}'>${l}</button>`;
return `<div class='card an26'><b>Ton profil d’analyse</b><small>Ajuste les seuils de pas et de volume.</small><div class=chips>${c('age','u60','Moins de 60 ans')}${c('age','o60','60 ans et plus')}</div><div class=chips>${c('lvl','deb','Débutant')}${c('lvl','int','Intermédiaire')}${c('lvl','av','Avancé')}</div><div class=chips>${c('goal','hyper','Prendre du muscle')}${c('goal','force','Force')}${c('goal','sante','Santé générale')}</div></div>`}
anav26=function(){const w=lastSeven26(),it=ana26(w),pri=it.filter(x=>x.st=='lt').concat(it.filter(x=>x.st=='mid')).slice(0,3);
let h=head('Analyse du coach')+pfHtml27()+`<div class='card an26'><b>Les 7 derniers jours</b><small>Ton activité comparée aux recommandations publiées. Les repères sont généraux et ne remplacent pas un professionnel de santé.</small>`+(pri.length?`<div class=fact><b>Priorités :</b> ${pri.map(x=>esc(x.t.toLowerCase())).join(', ')}.</div>`:`<div class=fact>Tout est dans la cible sur cette période.</div>`)+'</div><div class=an26>'+it.map(itemHtml26).join('')+'</div>'+deepHtml27(w);
h+=`<div class='card an26'><b>Principes d’entraînement</b><div class=fact>Termine tes séries de travail à environ 0 à 3 répétitions en réserve : se rapprocher de l’échec favorise la prise de muscle, sans devoir aller à l’échec à chaque série.</div>${tg26(['rob','ref'])}<div class=fact>Vise au moins 2 jours de renforcement par semaine pour les grands groupes musculaires. La régularité compte plus qu’un programme parfait.</div>${tg26(['acsm','who'])}<div class=fact>Progression double : atteins le haut de ta plage de répétitions, puis augmente la charge.</div></div>`;
h+=`<div class='card srl'><b>Sources</b><small>Chaque conseil indique sa source. Les seuils « repères de l’app » sont des choix pratiques inspirés de ces études, pas des valeurs publiées.</small>${Object.keys(SRC26).map(k=>`<p>${esc(SRC26[k][1])} <a href='${escA(SRC26[k][2])}' target=_blank rel=noopener>Ouvrir</a></p>`).join('')}</div>`;
return h+B('Retour','nav','home','ghost')};
A.ana=async()=>{view='ana';render();try{await Promise.all([loadHist(),loadCd(),loadProg(),loadH27()])}catch(e){}if(view=='ana')render()};
const mev27=mev;mev=function(){return mev27().replace(/Forge v\d+/,'Forge v33')};
render();
