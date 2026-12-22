'use strict';
/* ---- v49 : suivi quotidien de la nutrition (protéines et calories contre tes cibles) ---- */
['nlog','nut'].forEach(k=>{if(!SYNC.includes(k))SYNC.push(k)});
const nuc44=A.nuc;A.nuc=()=>{nuc44();try{sv('nut',LS('forge_nut'))}catch(e){}};
const NJ={d:null};
const nlog44=()=>LS('forge_nlog')||{};
const njKey=()=>NJ.d||cdDay();
const njDay=d=>{const o=nlog44()[d];return o&&Array.isArray(o.e)?o.e:[]};
function njTot(d){const e=njDay(d);return{p:Math.round(e.reduce((s,x)=>s+(+x.p||0),0)*10)/10,c:Math.round(e.reduce((s,x)=>s+(+x.c||0),0)),n:e.length}}
function njTg(){const s=LS('forge_nut');if(!s||!s.w||!s.h||!s.a)return null;try{const c=nuCalc43({w:s.w,h:s.h,a:s.a,bf:s.bf,s:s.s||'h',act:s.act==null||s.act===''?2:+s.act,goal:s.goal||'keep',lvl:s.lvl||'nov',u:unit()});return c.err?null:c}catch(e){return null}}
function njBar(v,lo,hi,unitT){const top=Math.max(hi,lo,1),w=Math.min(100,v/top*100),mk=lo&&lo<hi?Math.min(100,lo/top*100):null;let st;
if(!lo)st=v?'':'';else if(v<lo)st='il reste '+Math.round(lo-v)+' '+unitT+' pour atteindre le minimum';else if(v<=hi)st='dans la cible';else st='au-dessus de la plage visée';
return `<div class=nb44><i style='width:${w.toFixed(1)}%'></i>${mk!=null?`<s class=nm44 style='left:${mk.toFixed(1)}%'></s>`:''}</div><small>${st}</small>`}
function njBars(d,full){const t=njTot(d),g=njTg();let h='';
const pt=g?`${t.p} g sur ${g.pLo} à ${g.pHi} g`:`${t.p} g`;
h+=`<div class=nrow44><span>Protéines</span><em>${esc(pt)}</em></div>`+njBar(t.p,g?g.pLo:0,g?g.pHi:0,'g');
if(g||t.c){const ct=g?(g.calLo==g.calHi?`${t.c} kcal sur ${g.calLo}`:`${t.c} kcal sur ${g.calLo} à ${g.calHi}`):`${t.c} kcal`;h+=`<div class=nrow44><span>Calories</span><em>${esc(ct)}</em></div>`+njBar(t.c,g?g.calLo:0,g?g.calHi:0,'kcal')}
if(!g)h+=`<small>Remplis le calculateur de nutrition pour voir tes cibles.</small>`;return h}
function nFavs(){const seen={},o=[],L=nlog44();Object.keys(L).sort().reverse().forEach(d=>{(L[d].e||[]).slice().reverse().forEach(x=>{const k=(x.t||'')+'|'+x.p+'|'+x.c;if(x.t&&!seen[k]&&o.length<6){seen[k]=1;o.push(x)}})});return o}
function njSave(L){const lim=cdDay(Date.now()-120*864e5);Object.keys(L).forEach(d=>{if(d<lim)delete L[d]});sv('nlog',L)}
function njAdd(t,p,c,d){p=+p||0;c=+c||0;if(!(p>0||c>0)||p<0||c<0||p>300||c>5000)return false;const L=nlog44(),k=d||njKey();(L[k]=L[k]||{e:[]}).e.push({id:Date.now()+Math.floor(Math.random()*1000),t:String(t||'').trim().slice(0,40),p:p,c:c});njSave(L);return true}
A.nja=()=>{const g=id=>{const e=$(id);return e?e.value:''};if(!njAdd(g('#njl'),g('#njp'),g('#njc'))){toast('Entre des protéines (jusqu’à 300 g) ou des calories (jusqu’à 5000)');return}render();toast('Ajouté')};
A.njf=v=>{const f=nFavs()[+v];if(f&&njAdd(f.t,f.p,f.c)){render();toast('Ajouté')}};
A.njd=v=>{const L=nlog44(),k=njKey();if(L[k]){L[k].e=L[k].e.filter(x=>String(x.id)!=String(v));if(!L[k].e.length)delete L[k];njSave(L);render()}};
A.njday=v=>{const n=cdDay(new Date(njKey()+'T12:00:00').getTime()+(+v)*864e5),today=cdDay(),lim=cdDay(Date.now()-60*864e5);if(n>today||n<lim)return;NJ.d=n==today?null:n;render()};
A.nj44=()=>{NJ.d=null;view='nj44';render()};
function njHist(){const o=[];for(let i=0;i<7;i++){const d=cdDay(Date.now()-i*864e5),t=njTot(d);o.push([d,t])}return o}
function njv(){const d=njKey(),today=d==cdDay(),t=new Date(d+'T12:00:00'),title=today?'Aujourd’hui':t.toLocaleDateString('fr-CA',{weekday:'long',day:'numeric',month:'long'}),e=njDay(d),g=njTg(),fav=nFavs();
return head('Suivi du jour')+`<div class=card><div class=row2>${B('‹','njday','-1','ghost')}<b style='text-transform:capitalize'>${esc(title)}</b>${B('›','njday','1','ghost')}</div>${njBars(d)}</div>`
+`<div class='card nj44'><b>Ajouter</b><input id=njl type=text maxlength=40 placeholder='Repas ou aliment (facultatif)'><div class=row><input id=njp type=number inputmode=decimal placeholder='Protéines (g)'><input id=njc type=number inputmode=numeric placeholder='Calories (facultatif)'></div>${B('Ajouter','nja',null,'pri')}${fav.length?`<small>Favoris : touche pour ajouter de nouveau</small><div class=fv44>${fav.map((x,i)=>`<button class=chip data-a=njf data-v=${i}>${esc(x.t)} · ${x.p} g</button>`).join('')}</div>`:''}</div>`
+`<div class=card><b>Entrées</b>${e.length?e.map(x=>`<div class=ex><span>${esc(x.t||'Sans nom')}<small>${x.p?x.p+' g de protéines':''}${x.p&&x.c?' · ':''}${x.c?x.c+' kcal':''}</small></span><button class=ghost data-a=njd data-v=${x.id} aria-label='Supprimer'>×</button></div>`).join(''):'<small>Aucune entrée pour ce jour.</small>'}</div>`
+`<div class=card><b>7 derniers jours</b>${njHist().map(a=>{const ok=g&&a[1].p>=g.pLo;return `<div class=ex><span>${esc(new Date(a[0]+'T12:00:00').toLocaleDateString('fr-CA',{weekday:'short',day:'numeric'}))}<small>${a[1].n?a[1].c+' kcal':'rien noté'}</small></span><em${ok?' class=okp44':''}>${a[1].p} g</em></div>`}).join('')}${g?'<small>En orange : minimum de protéines atteint.</small>':''}</div>`+B('Retour','nav','home','ghost')}
function njCard(){const t=njTot(cdDay());return `<div class='card nh44'><div class=row2><b>Nutrition du jour</b>${B('Ajouter','nj44',null,'ghost')}</div>${njBars(cdDay())}</div>`}
function njIns(h){return /<div class=['"]?tl28['"]?>/.test(h)?h.replace(/(<div class=['"]?tl28['"]?>)/,njCard()+'$1'):h}
const home44=home;home=function(){return njIns(home44())};
const st44=document.createElement('style');st44.textContent='html .nb44{position:relative;height:10px;border-radius:6px;background:#22222c;overflow:hidden;margin:6px 0 2px}html .nb44 i{display:block;height:100%;background:linear-gradient(135deg,var(--ac),var(--ac2));border-radius:6px}html .nm44{position:absolute;top:0;bottom:0;width:2px;background:var(--cream)}html .nrow44{display:flex;justify-content:space-between;gap:10px;margin-top:10px;font-size:14px}html .nrow44 em{font-style:normal;color:var(--cream)}html .nj44 input[type=text],html .nj44 input[type=number]{width:100%;box-sizing:border-box;font-size:16px;margin:6px 0}html .fv44{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}html .okp44{color:var(--ac)}html .nh44 .row2 button{margin:0}';document.head.appendChild(st44);
const render44=render;render=function(){if(view=='nj44'){const y=window.scrollY||0;$('#app').innerHTML=njv()+(()=>{view='prog';const n=navh();view='nj44';return n})();window.scrollTo(0,y);return}render44()};
const mev44=mev;mev=function(){return mev44().replace(/(<button class='ghost' data-a='nu42'>[^<]*<\/button>)/,'$1'+B('Suivi du jour','nj44',null,'ghost')).replace(/Forge v\d+/,'Forge v49')};
