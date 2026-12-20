'use strict';
SYNC.push('lvl');
ERR['Email rate limit exceeded']='Trop de courriels envoyés pour le moment. Réessaie dans une heure.';ERR['email rate limit exceeded']=ERR['Email rate limit exceeded'];
const lvlMap=()=>LS('forge_lvl')||{};
A.lvl=v=>{if(!cur)return;const d=gp(cur.p).d[cur.k],i=+v,nm=(cur.sw&&cur.sw[i])||(d.e[i]&&d.e[i][0]);if(!nm)return;const L=lvlMap();if(L[nm])delete L[nm];else L[nm]=1;sv('lvl',L);saveDraft();render();toast(L[nm]?nm+' : tu entres le niveau de la machine':nm+' : tu entres le poids ('+unit()+')')};
const wk11=wk;wk=function(){let h=wk11();if(!cur)return h;const L=lvlMap(),d=gp(cur.p).d[cur.k];
h=h.replace(/<button class='ghost' data-a='guide' data-v='(\d+)'>/g,(m,i)=>{const nm=(cur.sw&&cur.sw[+i])||(d.e[+i]&&d.e[+i][0]),x=EX.find(z=>z[0]==nm);return x&&x[2]=='b'?m:`<button class='ghost' data-a='lvl' data-v='${i}'>${L[nm]?'niv.':unit()}</button>`+m});
h=h.replace(/<div class='set'([^>]*?)data-ex='([^']*)'([^>]*)>[\s\S]*?<\/div>/g,(m,a,ex)=>{const nm=ex.replace(/&#39;/g,"'");return L[nm]?m.replace(/<button type=button class=wpk[^>]*>[^<]*<\/button>/,'').replace(/placeholder='[^']*'/,"placeholder='niv.'"):m});return h};
const push11=push;push=function(rec){const L=lvlMap();if(rec&&rec.rows)rec.vol=rec.rows.reduce((t,x)=>t+(L[x.ex]?0:x.w*x.r),0);return push11(rec)};
loadProg=async function(){let sets=[];if(user){try{const r=await fetchAll((a,b)=>SB.from('workout_sets').select('exercise,muscle,weight,reps,is_warmup,workouts(performed_at)').order('id').range(a,b));if(r.error)throw r.error;sets=r.data.filter(s=>!s.is_warmup).map(s=>({ex:s.exercise,mu:s.muscle,w:+s.weight,r:s.reps,d:((s.workouts&&s.workouts.performed_at)||'').slice(0,10)}))}catch(e){}}
(LS('forge_hist')||[]).concat(LS('forge_pending')||[]).forEach(h=>(h.rows||[]).forEach(x=>{if(!x.wu)sets.push({ex:x.ex,mu:x.mu,w:x.w,r:x.r,d:h.d.slice(0,10)})}));
const m={};sets.forEach(s=>{if(!s.d||s.r<1||s.w<0)return;const o2=m[s.ex]=m[s.ex]||{},q=o2[s.d]=o2[s.d]||{d:s.d,top:0,e1:0,vol:0,n:0,best:''},e=s.w*(1+s.r/30);q.vol+=s.w*s.r;q.n++;if(e>q.e1){q.e1=e;q.best=s.w+'×'+s.r}if(s.w>q.top)q.top=s.w});
SR={};Object.keys(m).forEach(k=>{SR[k]=Object.keys(m[k]).map(d=>m[k][d]).sort((a,b)=>a.d<b.d?-1:1)});
const ks=Object.keys(SR).sort((a,b)=>SR[b].length-SR[a].length);if(!SR[ps.ex])ps.ex=ks[0]||'';
prg=ks.map(k=>({ex:k,n:SR[k].length,l:SR[k][SR[k].length-1].e1,f:SR[k][0].e1}));
const lim=Date.now()-7*864e5;SM={};sets.forEach(s=>{if(s.mu&&s.d&&new Date(s.d+'T12:00:00').getTime()>=lim)SM[s.mu]=(SM[s.mu]||0)+1})};
A.csv=async()=>{toast('Préparation...');let rows=[];if(user){try{const r=await fetchAll((a,b)=>SB.from('workout_sets').select('exercise,muscle,set_number,weight,reps,is_warmup,ex_note,workouts(performed_at,day,program)').order('id').range(a,b));if(r.error)throw r.error;rows=r.data.map(s=>[((s.workouts&&s.workouts.performed_at)||'').slice(0,10),s.workouts&&s.workouts.program,s.workouts&&s.workouts.day,s.exercise,s.muscle,s.set_number,s.weight,s.reps,s.is_warmup?1:0,s.ex_note||''])}catch(e){}}
(LS('forge_hist')||[]).concat(LS('forge_pending')||[]).forEach(h=>(h.rows||[]).forEach(x=>rows.push([h.d.slice(0,10),h.prog,h.day,x.ex,x.mu,x.n||'',x.w,x.r,x.wu?1:0,x.note||''])));
if(!rows.length)return toast('Aucune donnée à exporter');const qq=v=>'"'+String(v==null?'':v).replace(/"/g,'""')+'"';
const csv='Date,Programme,Séance,Exercice,Muscle,Série,Charge,Reps,Échauffement,Note\n'+rows.map(r=>r.map(qq).join(',')).join('\n'),f=new File([csv],'forge-export.csv',{type:'text/csv'});
if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]})}catch(e){}return}
const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download='forge-export.csv';document.body.appendChild(a);a.click();a.remove()};
/* ---- Coach ---- */
let CO=null;
const DAYMS=864e5;
function coachCalc(D,now){const t=now,s28=t-28*DAYMS,out={n:0,est:0};
const W=D.w.map(x=>Object.assign({},x,{t:+new Date(x.performed_at)})),byId={};W.forEach(x=>byId[x.id]=x);
const W28=W.filter(x=>x.t>=s28&&x.t<=t+DAYMS);out.n=W28.length;out.est=W28.filter(x=>x.notes=='Historique estimé').length;out.spw=W28.length/4;
const S28=D.s.filter(s=>!s.is_warmup&&byId[s.workout_id]&&byId[s.workout_id].t>=s28);
const mu={};S28.forEach(s=>{const m=s.muscle||'Autre',o=mu[m]=mu[m]||{n:0,ws:{},mx:0};o.n++;o.ws[s.workout_id]=(o.ws[s.workout_id]||0)+1});
Object.keys(mu).forEach(m=>{const o=mu[m],ids=Object.keys(o.ws);o.wk=o.n/4;o.fq=ids.length/4;o.mx=Math.max(...ids.map(i=>o.ws[i]))});out.mu=mu;
const A28=D.a.filter(x=>x.d>=cdDay(s28)),eq=x=>{const m=metOf(x);return x.m*(m>=6?2:m>=3?1:0)};
const cardio=A28.filter(x=>x.cat!='muscu');
out.cardMin=cardio.reduce((a,x)=>a+x.m,0)/4;out.cardEq=cardio.reduce((a,x)=>a+eq(x),0)/4;out.cardN=cardio.length/4;out.kcal=A28.reduce((a,x)=>a+(x.kcal||0),0)/4;
out.bjj=A28.filter(x=>x.cat=='bjj').length/4;
const load=[0,0,0,0],est={n:0};
W.forEach(x=>{const k=Math.floor((t-x.t)/(7*DAYMS));if(k<0||k>3)return;const rs=D.s.filter(s=>s.workout_id==x.id&&s.rpe!=null&&!s.is_warmup).map(s=>+s.rpe),r=rs.length?rs.reduce((a,b)=>a+b,0)/rs.length:7;if(!rs.length)est.n++;load[k]+=r*(x.duration_min>0?x.duration_min:60)});
D.a.forEach(x=>{const k=Math.floor((t-new Date(x.d+'T12:00:00'))/(7*DAYMS));if(k<0||k>3)return;const r=x.rpe!=null?x.rpe:(x.cat=='bjj'?7:5);if(x.rpe==null)est.n++;load[k]+=r*x.m});
out.load=load;const ch=(load[1]+load[2]+load[3])/3;out.ratio=ch>0?load[0]/ch:null;out.estLoad=est.n;
const L=lvlMap(),lv={};D.s.forEach(s=>{if(s.is_warmup||!L[s.exercise]||!byId[s.workout_id])return;const d=cdDay(byId[s.workout_id].t),o=lv[s.exercise]=lv[s.exercise]||{};o[d]=Math.max(o[d]||0,+s.weight)});
out.lv=Object.keys(lv).map(k=>{const ds=Object.keys(lv[k]).sort();return{ex:k,a:lv[k][ds[0]],b:lv[k][ds[ds.length-1]],n:ds.length}});
out.plat=[];if(typeof SR!=='undefined'&&typeof plateau=='function')Object.keys(SR).forEach(k=>{if(SR[k].length>=4&&!L[k]&&plateau(k))out.plat.push(k)});
return out}
function coachAdv(o){const L=[];
Object.keys(o.mu).forEach(m=>{const x=o.mu[m];if(m=='Abdos'||m=='Autre')return;
if(x.wk<6)L.push([3,m+' : '+x.wk.toFixed(1)+' séries directes par semaine, c\'est peu. Vise 10 ou plus si c\'est une priorité.']);
if(x.wk>=10&&x.fq<1.5)L.push([2,m+' : '+x.wk.toFixed(0)+' séries sur seulement '+x.fq.toFixed(1)+' séance par semaine. Répartis-les sur 2 séances.']);
if(x.mx>11)L.push([2,m+' : jusqu\'à '+x.mx+' séries dans une même séance. Les gains par séance plafonnent autour de 11 séries, déplace-en une partie.']);
if(x.wk>20)L.push([1,m+' : '+x.wk.toFixed(0)+' séries par semaine. Le gain continue de monter mais avec des rendements décroissants, surveille ta récupération.'])});
const miss=['Pectoraux','Dos','Épaules','Quadriceps','Ischios','Biceps','Triceps'].filter(m=>!o.mu[m]);miss.forEach(m=>L.push([3,m+' : aucune série directe ces 4 dernières semaines.']));
if(o.cardEq<150&&o.cardN>=0)L.push([o.cardEq<75?3:2,'Activité aérobie : environ '+Math.round(o.cardEq)+' min modérées équivalentes par semaine. L\'OMS recommande 150 à 300 min modérées ou 75 à 150 min intenses (l\'intense compte double ici).']);
if(o.ratio!=null){if(o.ratio>=1.5)L.push([3,'Ta charge de la dernière semaine est '+o.ratio.toFixed(2)+' fois ta moyenne des 3 semaines précédentes. Une hausse brusque, prévois une semaine plus légère si tu te sens usé (indicateur à interpréter avec prudence).']);else if(o.ratio<0.7)L.push([1,'Ta charge de la dernière semaine est nettement plus basse que d\'habitude ('+o.ratio.toFixed(2)+' fois).'])}
if(o.plat.length)L.push([2,'Progression au point mort sur '+o.plat.slice(0,3).join(', ')+(o.plat.length>3?' et '+(o.plat.length-3)+' autre(s)':'')+' : change la plage de reps, baisse la charge de 10 % puis remonte, ou ajoute une série.']);
if(o.cardN>=3)L.push([1,'Avec 3 séances de cardio ou plus par semaine : fais-le après les poids ou à plus de 6 h d\'écart, et préfère vélo, StairMaster ou marche inclinée à la course si tu veux protéger les jambes (l\'effet d\'interférence est plus marqué avec la course).']);
return L.sort((a,b)=>b[0]-a[0])}
async function coachFetch(){const since=new Date(Date.now()-84*DAYMS).toISOString();let w=await fetchAll((a,b)=>SB.from('workouts').select('id,performed_at,day,duration_min,total_sets,notes').gte('performed_at',since).order('performed_at',{ascending:false}).range(a,b));
const s=await fetchAll((a,b)=>SB.from('workout_sets').select('workout_id,exercise,muscle,weight,reps,rpe,is_warmup,workouts!inner(performed_at)').gte('workouts.performed_at',since).order('id').range(a,b));
if(w.error||s.error)throw (w.error||s.error);return{w:w.data,s:s.data.map(x=>({workout_id:x.workout_id,exercise:x.exercise,muscle:x.muscle,weight:x.weight,reps:x.reps,rpe:x.rpe,is_warmup:x.is_warmup})),a:cdl.filter(x=>x.d>=cdDay(Date.now()-84*DAYMS))}}
A.coach=async()=>{view='coach';CO={wait:1};render();try{await loadCd();await loadProg();if(!user||!SB){CO={guest:1};render();return}const D=await coachFetch();CO={o:coachCalc(D,Date.now())};CO.adv=coachAdv(CO.o)}catch(e){CO={err:1}}render()};
function bars(a){const mx=Math.max(...a,1);return `<div class=bars>${a.slice().reverse().map(v=>`<i style='height:${Math.max(4,v/mx*100)}%'></i>`).join('')}</div>`}
function coachv(){let h=head('Coach');if(!CO||CO.wait)return h+'<div class=card><small>Analyse de tes 12 dernières semaines…</small></div>';
if(CO.guest)return h+'<div class=card><b>Connecte-toi</b><small>Le coach analyse tes séances enregistrées dans ton compte.</small></div>'+B('Retour','nav','prog');
if(CO.err)return h+'<div class=card><b>Analyse impossible</b><small>Réessaie dans un instant.</small></div>'+B('Réessayer','coach',null,'pri')+B('Retour','nav','prog');
const o=CO.o,top=CO.adv.slice(0,3),rest=CO.adv.slice(3);
h+=`<div class=card><b>Priorités</b>${top.length?top.map(x=>`<div class=dd><small style='color:var(--tx);font-size:14px'>${esc(x[1])}</small></div>`).join(''):'<small>Rien d\'urgent. Continue comme ça.</small>'}</div>`;
h+=`<div class=card><b>4 dernières semaines</b><div class=stats3><div class=card><b>${o.spw.toFixed(1)}</b><small>séances de poids par semaine</small></div><div class=card><b>${Math.round(o.cardMin)}</b><small>min d'activités par semaine</small></div><div class=card><b>${Math.round(o.kcal)}</b><small>kcal estimées d'activités par semaine</small></div></div>${o.bjj?`<small>Jiu-jitsu : ${o.bjj.toFixed(1)} séance par semaine</small>`:''}${o.est?`<small>${o.est} de ces séances viennent de l'historique estimé.</small>`:''}</div>`;
const rows=Object.keys(o.mu).filter(m=>m!='Autre').sort((a,b)=>o.mu[b].wk-o.mu[a].wk);
h+=`<div class=card><b>Séries directes par muscle</b><small>Moyenne hebdomadaire sur 4 semaines et fréquence par semaine.</small>${rows.map(m=>{const x=o.mu[m];return `<div class=ex><span>${esc(m)}<small>${x.fq.toFixed(1)}× par semaine</small></span><em>${x.wk.toFixed(1)}</em></div>`}).join('')||'<small>Pas encore de séries enregistrées.</small>'}</div>`;
h+=`<div class=card><b>Charge d'entraînement</b>${bars(o.load)}<small>Effort perçu × minutes, 4 dernières semaines (la plus récente à droite).${o.ratio!=null?' Rapport semaine récente sur 3 semaines précédentes : '+o.ratio.toFixed(2)+'.':''}${o.estLoad?' Effort estimé pour '+o.estLoad+' séance(s) sans note.':''}</small></div>`;
if(o.lv.length)h+=`<div class=card><b>Machines à niveaux</b>${o.lv.map(x=>`<div class=ex><span>${esc(x.ex)}</span><em>niv. ${x.a} → ${x.b}</em></div>`).join('')}</div>`;
if(rest.length)h+=`<div class=card><b>Autres observations</b>${rest.map(x=>`<div class=dd><small style='color:var(--tx);font-size:14px'>${esc(x[1])}</small></div>`).join('')}</div>`;
h+=`<div class=card><b>Sur quoi c'est basé</b><small>Séries directes par semaine et fréquence : méta-régressions de Pelland et coll. (Sports Medicine, 2026). Activité aérobie : lignes directrices de l'OMS (2020). Dépense estimée : Compendium des activités physiques 2024 et équations de l'ACSM, avec ton poids de corps. Charge : méthode session-RPE de Foster. Ce sont des repères généraux, pas un avis médical.</small></div>`;
return h+B('Retour aux progrès','nav','prog')}
const render11=render;render=function(){if(view=='coach'){$('#app').innerHTML=coachv()+(()=>{const v0=view;view='prog';const n=navh();view=v0;return n})();window.scrollTo(0,0);return}render11();if(view=='auth'&&$('#pw')&&!$('#pwt')&&$('#pw').insertAdjacentHTML)$('#pw').insertAdjacentHTML('afterend',"<button id=pwt type=button class=lnk data-a=pwt>Afficher le mot de passe</button>")};
A.pwt=()=>{const p=$('#pw');if(p)p.type=p.type=='password'?'text':'password'};
render();
