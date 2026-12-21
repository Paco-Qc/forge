'use strict';
/* ---- v29 : ressenti d'après-séance, sauvegarde et restauration ---- */
const st23=document.createElement('style');st23.textContent=".fer{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:8px 0}.fer>span:first-child{font-size:14px;flex:0 0 96px}.fec{display:flex;gap:5px}.fec button{padding:7px 0;width:36px;font-size:14px}.fec button.on{border-color:#ffb347;color:#ffb347;background:#2a1f12}.bkc small{white-space:normal}";document.head.appendChild(st23);
if(!SYNC.includes('feel'))SYNC.push('feel');
/* ---- ressenti ---- */
const FE23=['Énergie','Courbatures','Sommeil'];
const feelGet=()=>LS('forge_feel')||{};
A.fe=(v,b)=>{const p=String(v).split(':'),i=+p[0],s=+p[1],m=feelGet(),d=cdDay(),o=m[d]=m[d]||{};o['k'+i]=s;sv('feel',m);document.querySelectorAll('[data-a=fe]').forEach(x=>{const q=String(x.dataset.v).split(':');if(+q[0]==i)x.classList.toggle('on',+q[1]==s)})};
const sumv23=sumv;sumv=function(){const h=sumv23(),o=feelGet()[cdDay()]||{},i=h.lastIndexOf('<button');
const c=`<div class=card><b>Comment tu te sens ?</b><small>Un repère rapide pour ton rapport de la semaine. De 1 (faible) à 5 (élevé).</small>${FE23.map((n,k)=>`<div class=fer><span>${n}</span><span class=fec>${[1,2,3,4,5].map(s=>`<button class='chip${o['k'+k]==s?' on':''}' data-a=fe data-v='${k}:${s}'>${s}</button>`).join('')}</span></div>`).join('')}</div>`;return i<0?h+c:h.slice(0,i)+c+h.slice(i)};
const dayv23=dayv;dayv=function(){const h=dayv23();if(!DY||DY.wait)return h;const o=feelGet()[DY.date];if(!o||o.k0==null&&o.k1==null&&o.k2==null)return h;
const c=`<div class=card><b>Ressenti du jour</b><small>${FE23.map((n,k)=>o['k'+k]!=null?n+' '+o['k'+k]+'/5':'').filter(Boolean).join(' · ')}</small></div>`,i=h.indexOf('<div class=dnav>');return i<0?h+c:h.slice(0,i)+c+h.slice(i)};
const wrv23=wrv;wrv=function(){const h=wrv23();if(!WR||WR.wait||WR.guest||WR.err||!WR.s)return h;const m=feelGet(),a=[[],[],[]];
for(let i=0;i<7;i++){const o=m[cdDay(WR.s+i*864e5+43200000)];if(o)[0,1,2].forEach(k=>{if(o['k'+k]!=null)a[k].push(o['k'+k])})}
if(!a.some(x=>x.length))return h;const av=x=>x.length?(x.reduce((s,y)=>s+y,0)/x.length):null,f=x=>x==null?'—':x.toFixed(1).replace('.0','')+'/5',e=av(a[0]),c=av(a[1]),s=av(a[2]);
let note='';if(c!=null&&c>=4)note='Courbatures élevées cette semaine : une semaine plus légère peut aider. Si une douleur est vive ou inhabituelle, consulte un professionnel.';else if(s!=null&&s<=2)note='Sommeil court ou de mauvaise qualité : la récupération en dépend beaucoup, avant de pousser plus fort.';
const card=`<div class=card><b>Ressenti de la semaine</b><div class=stats3><div class=card><b>${f(e)}</b><small>énergie</small></div><div class=card><b>${f(c)}</b><small>courbatures</small></div><div class=card><b>${f(s)}</b><small>sommeil</small></div></div>${note?`<small>${esc(note)}</small>`:''}</div>`,k='<div class=card><b>Priorités pour la suite</b>',i=h.indexOf(k);return i<0?h+card:h.slice(0,i)+card+h.slice(i)};
/* ---- sauvegarde et restauration ---- */
const BK_T=[['workouts','id'],['workout_sets','id'],['cardio_sessions','id'],['body_weights','id'],['body_measurements','id'],['user_data','key']];
const bkKeep=k=>/^forge_/.test(k)&&k!='forge_draft'&&!/token|secret|vapid|jwt|auth|sub/i.test(k);
async function bkBuild(){const out={app:'forge',v:1,d:new Date().toISOString(),email:user?user.email:null,tables:{},local:{}};
if(user&&SB){for(const t of BK_T){let rows=[];try{const r=await fetchAll((a,b)=>SB.from(t[0]).select('*').order(t[1]).range(a,b));if(!r.error)rows=r.data}catch(e){}out.tables[t[0]]=rows}}
for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(bkKeep(k))out.local[k]=localStorage.getItem(k)}return out}
A.bkx=async()=>{toast('Préparation de la sauvegarde…');const o=await bkBuild(),txt=JSON.stringify(o),f=new File([txt],'forge-sauvegarde-'+cdDay()+'.json',{type:'application/json'});
if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){}}
const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;document.body.appendChild(a);a.click();a.remove();toast('Sauvegarde exportée')};
A.bki=()=>{const i=document.querySelector('#bkf');if(i)i.click()};
const tms=x=>new Date(x).getTime();
async function bkPlan(d){const T=d.tables||{},p={wo:[],ca:[],bw:[],bm:[],loc:[]};
if(user&&SB){const ex=async(t,c)=>{const r=await fetchAll((a,b)=>SB.from(t).select(c).order('id').range(a,b));if(r.error)throw r.error;return r.data};
const ew=new Set((await ex('workouts','performed_at')).map(x=>tms(x.performed_at))),ec=new Set((await ex('cardio_sessions','performed_on,kind,minutes')).map(x=>[x.performed_on,x.kind,x.minutes].join('|'))),eb=new Set((await ex('body_weights','measured_on')).map(x=>x.measured_on)),em=new Set((await ex('body_measurements','measured_on,kind')).map(x=>x.measured_on+'|'+x.kind));
p.wo=(T.workouts||[]).filter(w=>w&&w.performed_at&&!ew.has(tms(w.performed_at)));p.ca=(T.cardio_sessions||[]).filter(x=>x&&!ec.has([x.performed_on,x.kind,x.minutes].join('|')));p.bw=(T.body_weights||[]).filter(x=>x&&!eb.has(x.measured_on));p.bm=(T.body_measurements||[]).filter(x=>x&&!em.has(x.measured_on+'|'+x.kind))}
Object.keys(d.local||{}).forEach(k=>{if(bkKeep(k)&&localStorage.getItem(k)==null)p.loc.push(k)});return p}
async function bkRun(d,p){const ok={wo:0,ca:0,bw:0,bm:0,loc:0,sets:0};let fail=0;const T=d.tables||{},strip=o=>{const c=Object.assign({},o);['id','user_id','created_at','workout_id'].forEach(k=>delete c[k]);return c},by={};
(T.workout_sets||[]).forEach(s=>{(by[s.workout_id]=by[s.workout_id]||[]).push(s)});
for(const w of p.wo){let id=null;try{const a=await SB.from('workouts').insert(strip(w)).select('id').single();if(a.error)throw a.error;id=a.data.id;const sets=(by[w.id]||[]).map(s=>Object.assign(strip(s),{workout_id:id}));for(let i=0;i<sets.length;i+=500){const b=await SB.from('workout_sets').insert(sets.slice(i,i+500));if(b.error)throw b.error}ok.wo++;ok.sets+=sets.length}catch(e){fail++;if(id){try{await SB.from('workout_sets').delete().eq('workout_id',id);await SB.from('workouts').delete().eq('id',id)}catch(z){}}}}
for(const g of [['cardio_sessions',p.ca,'ca'],['body_weights',p.bw,'bw'],['body_measurements',p.bm,'bm']]){const rows=g[1].map(strip);for(let i=0;i<rows.length;i+=200){try{const r=await SB.from(g[0]).insert(rows.slice(i,i+200));if(r.error)throw r.error;ok[g[2]]+=Math.min(200,rows.length-i)}catch(e){fail++}}}
p.loc.forEach(k=>{try{localStorage.setItem(k,d.local[k]);ok.loc++}catch(e){fail++}});return{ok:ok,fail:fail}}
async function bkHandle(txt){let d;try{d=JSON.parse(txt)}catch(e){return toast('Fichier illisible')}if(!d||d.app!='forge'||!d.tables&&!d.local)return toast('Ce fichier n’est pas une sauvegarde Forge');
if(d.tables&&Object.keys(d.tables).length&&!(user&&SB))return toast('Connecte-toi pour restaurer les séances de cette sauvegarde');
toast('Analyse de la sauvegarde…');let p;try{p=await bkPlan(d)}catch(e){return toast('Analyse impossible. Réessaie.')}
const n=p.wo.length+p.ca.length+p.bw.length+p.bm.length+p.loc.length;if(!n)return toast('Rien à restaurer : tout est déjà présent');
if(!confirm('Restaurer '+p.wo.length+' séance(s), '+p.ca.length+' activité(s), '+(p.bw.length+p.bm.length)+' mesure(s) et '+p.loc.length+' réglage(s) ? Rien d’existant ne sera modifié.'))return;
toast('Restauration en cours…');const r=await bkRun(d,p);MCACHE={};try{await loadHist();await loadProg()}catch(e){}CO=null;render();
toast('Restauré : '+r.ok.wo+' séance(s), '+r.ok.sets+' série(s)'+(r.fail?' · '+r.fail+' échec(s)':''));return r}
document.addEventListener('change',e=>{const t=e.target;if(t&&t.id=='bkf'&&t.files&&t.files[0]){const f=t.files[0];f.text().then(x=>{t.value='';return bkHandle(x)}).catch(()=>toast('Fichier illisible'))}});
const mev23=mev;mev=function(){return mev23().replace(/Forge v\d+/,'Forge v29').replace('<div class=card><b>Outils</b>',`<div class='card bkc'><b>Sauvegarde</b><small>Exporte tes séances, activités, mesures et réglages dans un fichier. La restauration ajoute seulement ce qui manque et ne modifie rien d’existant.</small>${B('Exporter mes données','bkx',null,'pri')}${B('Restaurer depuis un fichier','bki',null,'ghost')}<input type=file id=bkf accept='application/json,.json' style='display:none'></div><div class=card><b>Outils</b>`)};
render();
