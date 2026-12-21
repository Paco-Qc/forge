'use strict';
/* ---- v39 : export manuel vers Garmin Connect (fichiers .tcx, un par activité) ---- */
const st34=document.createElement('style');st34.textContent=`
.gx34 .ga{display:grid;grid-template-columns:1fr auto;gap:10px;align-items:center;padding:9px 0;border-top:1px solid #22222c;font-size:14px}
.gx34 .ga:first-of-type{border-top:0}.gx34 .ga small{margin:2px 0 0;font-size:12px}
.gx34 .ga button{width:auto;min-height:40px;padding:8px 14px;margin:0;font-size:13px}
.gx34 .dn34{color:#8be3a0;font-size:12px}
.gx34 .rg34{display:flex;gap:8px;margin:10px 0}.gx34 .rg34 button{flex:1;margin:0;min-height:40px;padding:8px 4px;font-size:13px}
`;document.head.appendChild(st34);
let G34=null,GD34=30;
const xe34=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c])).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,'');
const iso34=t=>new Date(t).toISOString().replace(/\.\d{3}Z$/,'Z');
const SP34={'Course':'Running','Vélo':'Biking'};
function tcx34(a){const s=iso34(a.start),e=iso34(a.start+a.min*60000),d=Math.max(0,Math.round((a.km||0)*1000)),k=Math.max(0,Math.min(65000,Math.round(a.kcal||0)));
return `<?xml version="1.0" encoding="UTF-8"?>\n<TrainingCenterDatabase xmlns="http://www.garmin.com/xmlschemas/TrainingCenterDatabase/v2">\n<Activities><Activity Sport="${a.sport||'Other'}"><Id>${s}</Id>\n<Lap StartTime="${s}"><TotalTimeSeconds>${Math.round(a.min*60)}</TotalTimeSeconds><DistanceMeters>${d}</DistanceMeters><Calories>${k}</Calories><Intensity>Active</Intensity><TriggerMethod>Manual</TriggerMethod>\n<Track><Trackpoint><Time>${s}</Time><DistanceMeters>0</DistanceMeters></Trackpoint><Trackpoint><Time>${e}</Time><DistanceMeters>${d}</DistanceMeters></Trackpoint></Track></Lap>\n<Notes>${xe34(a.note)}</Notes></Activity></Activities>\n</TrainingCenterDatabase>\n`}
const slug34=s=>String(s||'activite').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,30)||'activite';
const fname34=a=>{const d=new Date(a.start),z=n=>String(n).padStart(2,'0');return 'forge_'+d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate())+'_'+z(d.getHours())+z(d.getMinutes())+'_'+slug34(a.label)+'.tcx'};
const gdone34=()=>LS('forge_gexp')||{};
function wrk34(w,pending){const end=new Date(w.d).getTime();if(!isFinite(end))return null;let est=false,min=+w.dur||0;if(!(min>0)){min=Math.max(20,Math.round((+w.sets||10)*2.5));est=true}
const kc=Math.round(5*kgNow()*min/60);return{id:'w'+String(w.d),kind:'muscu',label:w.day||'Séance',start:end-min*60000,min:min,kcal:kc,km:0,sport:'Other',est:est,note:'Forge · '+(w.day||'Séance')+' · '+(w.sets||0)+' séries · volume '+Math.round(+w.vol||0)+' '+unit()+(est?' · durée estimée':'')+' · calories estimées'}}
function crd34(e){const t=new Date(e.d+'T12:00:00').getTime();if(!isFinite(t)||!(+e.m>0))return null;const km=e.dist==null?0:+e.dist;
return{id:'c'+(e.id||e.d+e.k),kind:'cardio',label:e.k||'Cardio',start:t,min:+e.m,kcal:+e.kcal||0,km:km,sport:SP34[e.k]||'Other',est:false,note:'Forge · '+(e.k||'Cardio')+' · '+Math.round(+e.m)+' min'+(km?' · '+km+' km':'')+(e.n?' · '+e.n:'')}}
async function loadG34(){const out=[],since=Date.now()-GD34*864e5;
if(user&&SB){try{const r=await SB.from('workouts').select('performed_at,day,duration_min,total_sets,volume').order('performed_at',{ascending:false}).limit(120);
if(!r.error&&r.data)r.data.forEach(w=>{const a=wrk34({d:w.performed_at,day:w.day,dur:w.duration_min,sets:w.total_sets,vol:w.volume});if(a)out.push(a)})}catch(e){}
(LS('forge_pending')||[]).forEach(w=>{const a=wrk34(w);if(a)out.push(a)})}
else(LS('forge_hist')||[]).forEach(w=>{const a=wrk34(w);if(a)out.push(a)});
try{await loadCd()}catch(e){}
(cdl||[]).forEach(e=>{const a=crd34(e);if(a)out.push(a)});
const seen=new Set();G34=out.filter(a=>a.start>=since&&a.start<=Date.now()+864e5&&!seen.has(a.id)&&seen.add(a.id)).sort((x,y)=>y.start-x.start)}
function file34(a){return new File([tcx34(a)],fname34(a),{type:'application/vnd.garmin.tcx+xml'})}
function mark34(ids){const m=gdone34();ids.forEach(i=>{m[i]=Date.now()});SV('forge_gexp',m)}
async function out34(list){if(!list.length)return toast('Aucune activité à exporter');const files=list.map(file34);
try{if(navigator.canShare&&navigator.canShare({files:files})){await navigator.share({files:files,title:'Activités Forge'});mark34(list.map(a=>a.id));return toast(list.length+' fichier'+(list.length>1?'s':'')+' partagé'+(list.length>1?'s':''))}}catch(e){if(e&&e.name==='AbortError')return}
let i=0;for(const f of files){const u=URL.createObjectURL(f),a=document.createElement('a');a.href=u;a.download=f.name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);i++;await new Promise(r=>setTimeout(r,400))}
mark34(list.map(a=>a.id));toast(i+' fichier'+(i>1?'s':'')+' téléchargé'+(i>1?'s':''))}
A.gx=async()=>{if(!G34)await loadG34();render()};
A.gxd=async v=>{GD34=+v||30;G34=null;render();await loadG34();render()};
A.gxe=async v=>{if(!G34)await loadG34();const a=G34.find(x=>x.id==v);if(a)await out34([a]);render()};
A.gxa=async()=>{if(!G34)await loadG34();await out34(G34.filter(a=>!gdone34()[a.id]).slice(0,10));render()};
A.gxl=async()=>{await loadG34();const a=G34.find(x=>x.kind=='muscu');if(!a)return toast('Séance introuvable');await out34([a]);render()};
function gxCard34(){const dn=gdone34(),L=G34;
const rows=!L?`<small>Touche « Charger mes activités » pour préparer les fichiers.</small>`:L.length?L.slice(0,12).map(a=>`<div class=ga><div>${esc(a.label)}<small>${new Date(a.start).toLocaleDateString('fr-CA',{day:'numeric',month:'short'})} · ${Math.round(a.min)} min${a.km?' · '+a.km+' km':''}${a.est?' · durée estimée':''}${dn[a.id]?'<span class=dn34> · déjà exporté</span>':''}</small></div><button class=ghost data-a=gxe data-v='${escA(a.id)}'>.tcx</button></div>`).join(''):`<small>Aucune activité sur cette période.</small>`;
const nw=L?L.filter(a=>!dn[a.id]).length:0;
return `<div class='card gx34'><b>Exporter vers Garmin Connect</b><small>Forge crée un fichier .tcx par activité (date, durée, calories estimées, distance). Importe-le ensuite sur le site Garmin Connect, depuis un ordinateur : icône nuage, Importer des données. Les séries et les charges ne sont pas incluses.</small><div class=rg34>${[7,30,90].map(d=>`<button class='chip${GD34==d?' on':''}' data-a=gxd data-v=${d}>${d} jours</button>`).join('')}</div>${L?'':B('Charger mes activités','gx',null,'pri')}${rows}${L&&nw?B('Exporter les '+Math.min(nw,10)+' nouvelles','gxa',null,'pri'):''}<small>Dans le fichier : heure de fin = fin de séance, calories estimées d’après ton poids. Les activités de cardio saisies sans heure sont placées à midi : corrige l’heure sur Garmin Connect si besoin.</small></div>`}
const mev34=mev;mev=function(){return mev34().replace('<div class=card><b>Outils</b>',gxCard34()+'<div class=card><b>Outils</b>')};
const sumv34=sumv;sumv=function(){const h=sumv34();return h+`<div class=card><b>Garmin Connect</b><small>Crée un fichier .tcx de cette séance à importer sur le site Garmin Connect.</small>${B('Exporter cette séance (.tcx)','gxl',null,'ghost')}</div>`};
const mev34b=mev;mev=function(){return mev34b().replace(/Forge v\d+/,'Forge v39')};
render();
