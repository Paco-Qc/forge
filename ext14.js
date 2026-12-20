'use strict';
/* ---- Historique estimé : inclure ou exclure partout ---- */
SYNC.push('est');
const EST='Historique estimé',estOn=()=>(LS('forge_est')||{inc:1}).inc!==0,isEst=n=>n==EST;
loadHist=async function(){if(user){try{await syncPending();let q=SB.from('workouts').select('performed_at,day,total_sets,volume,notes');if(!estOn())q=q.neq('notes',EST);const {data,error}=await q.order('performed_at',{ascending:false}).limit(150);if(error)throw error;hist=(LS('forge_pending')||[]).map(r=>({d:r.d,day:r.day,sets:r.sets,vol:r.vol,pend:1})).concat(data.map(w=>({d:w.performed_at,day:w.day,sets:w.total_sets,vol:+w.volume})));return}catch(e){toast('Hors ligne')}}hist=LS('forge_hist')||[]};
loadProg=async function(){let sets=[];if(user){try{const r=await fetchAll((a,b)=>SB.from('workout_sets').select('exercise,muscle,weight,reps,is_warmup,workouts(performed_at,notes)').order('id').range(a,b));if(r.error)throw r.error;sets=r.data.filter(s=>!s.is_warmup&&(estOn()||!(s.workouts&&isEst(s.workouts.notes)))).map(s=>({ex:s.exercise,mu:s.muscle,w:+s.weight,r:s.reps,d:((s.workouts&&s.workouts.performed_at)||'').slice(0,10)}))}catch(e){}}
(LS('forge_hist')||[]).concat(LS('forge_pending')||[]).forEach(h=>(h.rows||[]).forEach(x=>{if(!x.wu)sets.push({ex:x.ex,mu:x.mu,w:x.w,r:x.r,d:h.d.slice(0,10)})}));
const m={};sets.forEach(s=>{if(!s.d||s.r<1||s.w<0)return;const o2=m[s.ex]=m[s.ex]||{},q=o2[s.d]=o2[s.d]||{d:s.d,top:0,e1:0,vol:0,n:0,best:''},e=s.w*(1+s.r/30);q.vol+=s.w*s.r;q.n++;if(e>q.e1){q.e1=e;q.best=s.w+'×'+s.r}if(s.w>q.top)q.top=s.w});
SR={};Object.keys(m).forEach(k=>{SR[k]=Object.keys(m[k]).map(d=>m[k][d]).sort((a,b)=>a.d<b.d?-1:1)});
const ks=Object.keys(SR).sort((a,b)=>SR[b].length-SR[a].length);if(!SR[ps.ex])ps.ex=ks[0]||'';
prg=ks.map(k=>({ex:k,n:SR[k].length,l:SR[k][SR[k].length-1].e1,f:SR[k][0].e1}));
const lim=Date.now()-7*864e5;SM={};sets.forEach(s=>{if(s.mu&&s.d&&new Date(s.d+'T12:00:00').getTime()>=lim)SM[s.mu]=(SM[s.mu]||0)+1})};
const lm14=loadMonth;loadMonth=async function(y,m,f){let a=await lm14(y,m,f);if(!estOn()){a=a.filter(x=>!isEst(x.notes));MCACHE[mkey(y,m)]=a}return a};
coachFetch=async function(){const since=new Date(Date.now()-84*DAYMS).toISOString();let w=await fetchAll((a,b)=>SB.from('workouts').select('id,performed_at,day,duration_min,total_sets,notes').gte('performed_at',since).order('performed_at',{ascending:false}).range(a,b));
const s=await fetchAll((a,b)=>SB.from('workout_sets').select('workout_id,exercise,muscle,weight,reps,rpe,is_warmup,workouts!inner(performed_at)').gte('workouts.performed_at',since).order('id').range(a,b));
if(w.error||s.error)throw (w.error||s.error);const wd=estOn()?w.data:w.data.filter(x=>!isEst(x.notes)),ok=new Set(wd.map(x=>x.id));
return{w:wd,s:s.data.filter(x=>ok.has(x.workout_id)).map(x=>({workout_id:x.workout_id,exercise:x.exercise,muscle:x.muscle,weight:x.weight,reps:x.reps,rpe:x.rpe,is_warmup:x.is_warmup})),a:cdl.filter(x=>x.d>=cdDay(Date.now()-84*DAYMS))}};
A.estt=async()=>{const on=estOn(),c={inc:on?0:1};sv('est',c);MCACHE={};try{await loadHist();await loadProg()}catch(e){}CO=null;render();toast(on?'Historique estimé exclu des statistiques':'Historique estimé inclus')};
const mev14=mev;mev=function(){const on=estOn(),card=`<div class=card><b>Historique estimé</b><small>Les séances reconstituées à partir de tes habitudes sont marquées « estimé ». Les exclure retire leurs charges approximatives des records, de la progression, du calendrier, de la série de semaines et du coach.</small>${B(on?'Inclus · touche pour exclure':'Exclus · touche pour inclure','estt',null,on?'ghost':'pri')}</div>`;return mev14().replace('<div class=card><b>Outils</b>',card+'<div class=card><b>Outils</b>')};
render();
