'use strict';
/* ---- v25 : modifier les series d'une seance apres coup ---- */
const st19=document.createElement('style');st19.textContent=".ed .edg{margin:12px 0 0}.ed .edg>b{display:block;margin-bottom:6px}.ed .edr{display:grid;grid-template-columns:26px 1fr 1fr 44px;gap:6px;align-items:center;margin:5px 0}.ed .edr input,.ed .edn{width:100%;box-sizing:border-box;padding:10px;font-size:16px;border-radius:10px;border:1px solid #2a2a36;background:#15151c;color:#f2f2f7}.ed .edn{margin-top:6px;font-size:14px}.ed .edr .num{color:#9a9aa8;font-size:12px;text-align:center}.ed .edr button{padding:8px 0;margin:0}.ed .edr.gone input{opacity:.35;text-decoration:line-through}";document.head.appendChild(st19);
let ED=null;
const dayv19=dayv;dayv=function(){let h=dayv19();if(DY&&!DY.wait&&DY.ws)DY.ws.forEach((w,i)=>{if(w.id&&w.ex&&w.ex.length){const k=`<button class='ghost' data-a='daydel' data-v='${i}'>`;h=h.replace(k,B('Modifier les séries','dayed',i,'ghost')+k)}});return h};
function edSet(id,k,v){if(!ED)return;if(k=='note'){ED.notes[id]=v;return}const x=ED.rows.find(z=>String(z.id)==String(id));if(x)x[k]=v}
document.addEventListener('input',e=>{const t=e.target;if(t&&t.dataset&&t.dataset.edk)edSet(t.dataset.id,t.dataset.edk,t.value)});
A.dayed=async i=>{const w=DY&&DY.ws[+i];if(!w||!w.id||!user||!SB)return toast('Disponible pour les séances synchronisées');
ED={id:w.id,day:w.day,date:DY.date,rows:[],del:{},notes:{},wait:1,busy:0,shown:0};view='dayed';render();
try{const r=await fetchAll((a,b)=>SB.from('workout_sets').select('id,exercise,muscle,exercise_order,set_number,weight,reps,is_warmup,ex_note').eq('workout_id',w.id).order('exercise_order').order('set_number').range(a,b));if(r.error)throw r.error;
ED.rows=r.data.map(s=>({id:s.id,ex:s.exercise,o:s.exercise_order,n:s.set_number,w0:+s.weight,r0:+s.reps,w:String(+s.weight),r:String(s.reps),wu:!!s.is_warmup,note0:s.ex_note||''}));ED.rows.forEach(x=>{if(!(x.ex in ED.notes))ED.notes[x.ex]=x.note0});ED.wait=0}catch(e){toast('Chargement impossible. Réessaie.');ED=null;return A.dayo(DY.date)}render()};
A.edx=id=>{if(!ED)return;ED.del[id]=!ED.del[id];render()};
A.edcancel=()=>{const d=ED&&ED.date;ED=null;A.dayo(d||DY.date)};
function dayedv(){let h=head('Modifier la séance');if(!ED||ED.wait)return h+'<div class=card><small>Chargement…</small></div>';const L=lvlMap(),g=[];
ED.rows.forEach(x=>{let e=g.find(z=>z.o==x.o&&z.n==x.ex);if(!e){e={o:x.o,n:x.ex,r:[]};g.push(e)}e.r.push(x)});
h+=`<div class='card ed'><b>${esc(ED.day)}</b><small>Change une charge ou des répétitions, ou retire une série. Rien n'est enregistré avant de toucher « Enregistrer ». Colonnes : numéro, charge, répétitions.</small>`;
g.sort((a,b)=>a.o-b.o).forEach(e=>{const lv=!!L[e.n];h+=`<div class=edg><b>${esc(e.n)}${lv?' · niveaux':''}</b>`+e.r.map(x=>`<div class='edr${ED.del[x.id]?' gone':''}'><span class=num>${x.wu?'É':x.n}</span><input data-edk=w data-id='${escA(x.id)}' inputmode=decimal value='${escA(x.w)}' aria-label='${lv?'Niveau':'Charge'}'><input data-edk=r data-id='${escA(x.id)}' inputmode=numeric value='${escA(x.r)}' aria-label='Répétitions'>${B(ED.del[x.id]?'↺':'✕','edx',x.id,'ghost')}</div>`).join('')+`<input class=edn data-edk=note data-id='${escA(e.n)}' placeholder='Note de l exercice' value='${escA(ED.notes[e.n]||'')}'></div>`});
return h+'</div>'+B(ED.busy?'Enregistrement…':'Enregistrer','edsave',null,'')+B('Annuler','edcancel',null,'ghost')}
A.edsave=async()=>{if(!ED||ED.busy||ED.wait)return;const L=lvlMap(),ups=[],dels=[],fin=[];let bad='';
ED.rows.forEach(x=>{if(ED.del[x.id]){dels.push(x.id);return}const w=parseFloat(String(x.w).replace(',','.')),r=parseInt(x.r,10);if(!isFinite(w)||w<0||w>2000||!(r>=1&&r<=200)){bad=bad||('Valeur invalide : '+x.ex+', série '+x.n);return}x.wn=w;x.rn=r;fin.push(x);if(w!=x.w0||r!=x.r0)ups.push(x)});
if(bad)return toast(bad);if(!fin.some(x=>!x.wu))return toast('Garde au moins une série de travail, ou supprime la séance.');
const nch=Object.keys(ED.notes).filter(k=>{const f=ED.rows.find(x=>x.ex==k);return f&&String(ED.notes[k]).trim()!=f.note0.trim()});
if(!ups.length&&!dels.length&&!nch.length)return toast('Aucun changement');
ED.busy=1;render();
try{for(const x of ups){const r=await SB.from('workout_sets').update({weight:x.wn,reps:x.rn}).eq('id',x.id);if(r.error)throw r.error}
if(dels.length){const r=await SB.from('workout_sets').delete().in('id',dels);if(r.error)throw r.error}
for(const k of nch){const r=await SB.from('workout_sets').update({ex_note:String(ED.notes[k]).trim()}).eq('workout_id',ED.id).eq('exercise',k);if(r.error)throw r.error}
const wk=fin.filter(x=>!x.wu),vol=wk.reduce((t,x)=>t+(L[x.ex]?0:x.wn*x.rn),0),r=await SB.from('workouts').update({total_sets:wk.length,volume:vol}).eq('id',ED.id);if(r.error)throw r.error;
const d=ED.date;ED=null;MCACHE={};await loadHist();await loadProg();toast('Séance modifiée');A.dayo(d)}catch(e){if(ED)ED.busy=0;toast('Enregistrement incomplet. Rouvre la séance pour vérifier.');render()}};
const render19=render;render=function(){if(view=='dayed'){const y=window.scrollY||0,k=ED&&ED.shown;$('#app').innerHTML=dayedv()+(()=>{view='prog';const n=navh();view='dayed';return n})();window.scrollTo(0,k?y:0);if(ED&&!ED.wait)ED.shown=1;return}render19()};
render();
