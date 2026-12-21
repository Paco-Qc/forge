'use strict';
/* ---- v30 : accueil épuré, suivi de bloc, jours d'entraînement, affichage personnalisable ---- */
['plan','ui'].forEach(k=>{if(!SYNC.includes(k))SYNC.push(k)});
const st24=document.createElement('style');st24.textContent=".fw{display:flex;align-items:center;gap:10px;padding:6px 8px;border-radius:10px;font-size:13px}.fw.cur{background:#1d1710;border:1px solid #3a2a15}.fw.fut{opacity:.45}.fw>b{flex:0 0 38px;font-weight:600}.fdt{display:flex;gap:4px;flex:1;flex-wrap:wrap}.fdt i{width:12px;height:12px;border-radius:50%;border:1.5px solid #555;display:inline-block}.fdt i.on{background:#ffb347;border-color:#ffb347}.fw em{font-style:normal;color:#9a9aa5;font-size:12px}.wd.pl i{box-shadow:0 0 0 1.5px #ffb347 inset}.cd.pl{box-shadow:inset 0 0 0 1px #ffb347}.cd.ms{box-shadow:inset 0 0 0 1px #6b3030}.fact{font-size:13px;margin:6px 0;color:#d6d6de}.stt{font-size:14px;font-weight:600}.stt.ok{color:#7ad98b}.stt.lt{color:#ffb347}details.more>summary{cursor:pointer;padding:12px 4px;color:#9a9aa5;font-size:14px;list-style:none}details.more>summary::-webkit-details-marker{display:none}.ui24 .chip{margin:3px 3px 3px 0}";document.head.appendChild(st24);
const PL24=()=>Object.assign({mode:'free',days:[]},LS('forge_plan')||{});
const UI24=()=>Object.assign({hide:{},more:0},LS('forge_ui')||{});
const vis24=k=>{const h=UI24().hide;return k in h?!h[k]:!(k=='hero'||k=='his')};
const ds24=t=>{const d=new Date(t);d.setHours(0,0,0,0);return d.getTime()};
const ad24=(t,n)=>{const d=new Date(t);d.setDate(d.getDate()+n);return d.getTime()};
const wdi24=t=>(new Date(t).getDay()+6)%7;
const WDL24=['Lun','Mar','Mer','Jeu','Ven','Sam','Dim'];
const fd24=t=>new Date(t).toLocaleDateString('fr-CA',{day:'numeric',month:'short'});
function blk24(){const S=ds24(startD()),T=ds24(Date.now()),pl=PL24(),P=gp(),ks=Object.keys(P.d),pf=LS('forge_profile'),fixed=pl.mode=='fixed'&&pl.days.length>0,goal=fixed?pl.days.length:(pf&&pf.days?pf.days:ks.length),ws=[];let due=0,done=0;
const hs=hist.map(x=>ds24(x.d));
for(let i=0;i<8;i++){const a=ad24(S,i*7),b=ad24(S,i*7+7),d=hs.filter(t=>t>=a&&t<b).length;let plan,du;
if(fixed){let c=0,p=0;for(let n=0;n<7;n++){const x=ad24(a,n);if(pl.days.includes(wdi24(x))){c++;if(x<T)p++}}plan=c;du=p}
else{plan=goal;const el=Math.max(0,Math.min(7,Math.round((T-a)/864e5)));du=T>=b?goal:Math.floor(goal*el/7)}
const w={i:i,a:a,b:b,done:d,plan:plan,due:du,cur:T>=a&&T<b,fut:T<a,dl:i%4==3};ws.push(w);if(!w.fut){due+=du;done+=d}}
const end=ad24(S,56),over=T>=end,cw=ws.find(w=>w.cur);return{S:S,T:T,ws:ws,end:end,over:over,w:cw?cw.i+1:(over?9:0),diff:done-due,done:done,due:due,fixed:fixed,goal:goal,pl:pl,P:P,ks:ks}}
function stt24(b){if(b.over)return['Bloc terminé','ok'];if(b.due==0&&b.done==0)return['Bloc commencé : première séance quand tu veux','ok'];const d=b.diff;if(d>=1)return['En avance de '+d+' séance'+(d>1?'s':''),'ok'];if(d==0)return['À jour sur ton programme','ok'];return['En retard de '+(-d)+' séance'+(d<-1?'s':''),'lt']}
function frise24(b){return b.ws.map(w=>{const n=Math.max(w.plan,w.done);let dots='';for(let k=0;k<n;k++)dots+=`<i class='${k<w.done?'on':''}'></i>`;return `<div class='fw${w.cur?' cur':''}${w.fut?' fut':''}'><b>S${w.i+1}</b><span class=fdt>${dots}</span><em>${w.dl?'récup · ':''}${w.done}/${w.plan}</em></div>`}).join('')}
function nxt24(b){const li=hist.findIndex(x=>b.ks.some(k=>b.P.d[k].n==x.day));return b.ks[li<0?0:(b.ks.findIndex(k=>b.P.d[k].n==hist[li].day)+1)%b.ks.length]}
function facts24(b,nk){const f=[],ph=phase();
if(!b.over&&ph.dl)f.push('Semaine de récupération : une série de moins, 4-5 reps en réserve.');
if(new Date().getDay()==1&&user)f.push(`Le rapport de la semaine dernière est prêt. ${B('Voir','wrep',-1,'ghost')}`);
try{const pls=b.P.d[nk].e.filter(e=>plateau(e[0])).slice(0,2).map(e=>e[0]);if(pls.length)f.push('Stagne depuis 3 séances : '+esc(pls.join(', '))+'. Essaie −10 % de charge puis remonte.')}catch(e){}
try{const lim=Date.now()-7*864e5,rec=[];Object.keys(SR).forEach(k=>{const a=SR[k];if(!a||a.length<2)return;const l=a[a.length-1],mx=Math.max(...a.map(x=>x.e1));if(l.e1>=mx&&l.e1>0&&new Date(l.d+'T12:00:00').getTime()>=lim)rec.push(k)});if(rec.length)f.push('Record cette semaine : '+esc(rec.slice(0,2).join(', '))+'.')}catch(e){}
try{const m=LS('forge_feel')||{},v=[];for(let i=0;i<3;i++){const o=m[cdDay(Date.now()-i*864e5)];if(o&&o.k1!=null)v.push(o.k1)}if(v.length&&v.reduce((s,x)=>s+x,0)/v.length>=4)f.push('Courbatures élevées ces derniers jours : allège si besoin.')}catch(e){}
const s=streak();if(s>=2)f.push(s+' semaines d’affilée. Bravo !');return f.slice(0,3)}
function week24(b){const ws=weekStart(),L=['L','M','M','J','V','S','D'],set=new Set(hist.map(x=>ds24(x.d))),fx=b.fixed?b.pl.days:[];
return `<div class=wkstrip>${L.map((l,i)=>{const t=ad24(ws,i);return `<div class='wd${set.has(t)?' on':''}${t==b.T?' td':''}${fx.includes(i)&&!set.has(t)?' pl':''}'><small>${l}</small><i></i></div>`}).join('')}</div>`}
home=function(){const b=blk24(),P=b.P,nk=nxt24(b),ph=phase(),wc=weekCount(),hasP=!!LS('forge_progs');
if(!srTried&&!Object.keys(SR).length){srTried=true;loadProg().then(()=>{if(view=='home'&&!cur)render()}).catch(()=>{})}
const st=stt24(b),fa=vis24('facts')?facts24(b,nk):[];
let h=head(user?esc(user.email):'Mode local (sans compte)');
if(vis24('hero'))h+=heroCard();
if(cur)h+=`<div class='card hero'><b>Séance en cours</b><small>${esc(gp(cur.p).d[cur.k].n)}</small>${B('Reprendre','resume',null,'pri')}</div>`;
if(!hasP)h+=`<div class='card hero'><b>Crée ton programme sur mesure</b><small>Objectif, niveau, matériel, jours disponibles : Forge génère ton plan.</small>${B('Générer mon programme','gnew',null,'pri')}</div>`;
if(vis24('coach'))h+=`<div class=card><div class=row2><b>${b.over?'Bloc de 8 semaines terminé':'Semaine '+b.w+'/8'}</b><span>${b.over?'':esc(ph.t||'')}</span></div><div class='stt ${st[1]}'>${esc(st[0])}</div>${b.over?B('Nouveau bloc','newblock',null,'pri'):`<small>Fin du bloc le ${fd24(ad24(b.end,-1))}</small>${B('Suivre mon programme','nav','progs','ghost')}`}</div>`;
const rows=P.d[nk].e.slice(0,4).map(e=>{const t=target(e[0],e[3]);return `<div class=ex><span>${esc(e[0])}<small>${e[2]}×${esc(e[3])}</small></span><em>${t?t.t:'—'}</em></div>`}).join(''),more=P.d[nk].e.length-4;
h+=`<div class='card hero'><div class=row2><b>Prochaine séance</b><span>${esc(P.d[nk].n)}</span></div>${rows}${more>0?`<small>+ ${more} autre${more>1?'s':''} exercice${more>1?'s':''}</small>`:''}${B('Commencer','start',nk,'pri')}</div>`;
if(vis24('week')){const goal=b.goal;h+=`<div class=card><div class=row2><b>Cette semaine</b><span>${wc}/${goal} séances</span></div><div class=bar><i style='width:${Math.min(100,wc/goal*100)}%'></i></div>${week24(b)}${B('Voir le calendrier','nav','cal','ghost')}</div>`}
if(fa.length)h+=`<div class=card><b>Le coach</b>${fa.map(x=>`<div class=fact>${x}</div>`).join('')}</div>`;
let mo='';
if(vis24('act')){const s=actStats(wkList()),last=cdl[0];mo+=`<div class=card><div class=row2><b>Activités</b><span>${s.mn} min</span></div><small>Cette semaine : ${s.n} activité${s.n>1?'s':''}${s.kc?' · ≈ '+s.kc+' kcal':''}</small><div class=chips>${QK.map(k=>`<button class=chip data-a=cdq data-v='${escA(k)}'>${esc(k)}</button>`).join('')}</div>${last?B('Refaire : '+esc(lbl7(last)),'cdrep',null,'ghost'):''}</div>`}
if(vis24('free')){const f=LS('forge_free');mo+=`<div class=card><b>Séance de poids libre</b><small>Choisis tes exercices au fil de la séance.</small>${B('Composer une séance','fr0',null,'pri')}${f&&f.last&&f.last.length?B('Refaire la dernière ('+f.last.length+' exercices)','frlast',null,'ghost'):''}</div>`}
if(vis24('his'))mo+=hisCard();
if(mo)h+=`<details class=more${UI24().more?' open':''}><summary>Plus</summary>${mo}</details>`;
return h};
A.hmore=()=>{const u=UI24();u.more=u.more?0:1;sv('ui',u)};
document.addEventListener('toggle',e=>{const t=e.target;if(t&&t.classList&&t.classList.contains('more')){const u=UI24();if((u.more?1:0)!=(t.open?1:0)){u.more=t.open?1:0;sv('ui',u)}}},true);
/* ---- Programmes : suivi du bloc ---- */
A.pdy=v=>{const p=PL24(),i=+v,k=p.days.indexOf(i);if(k<0)p.days.push(i);else p.days.splice(k,1);p.days.sort();sv('plan',p);render()};
A.pmd=v=>{const p=PL24();p.mode=v=='fixed'?'fixed':'free';sv('plan',p);render()};
A.pwk=v=>{const n=+v;if(!(n>=1&&n<=8))return;if(!confirm('Placer ton programme à la semaine '+n+' ?'))return;sv('start',ad24(ds24(Date.now()),-(n-1)*7));render();toast('Programme placé à la semaine '+n)};
function track24(){const b=blk24(),P=b.P,st=stt24(b),pl=b.pl,nk=nxt24(b);
const ses=b.ks.map(k=>{const l=hist.find(x=>x.day==P.d[k].n),da=l?Math.max(0,Math.round((b.T-ds24(l.d))/864e5)):null;return `<div class=ex><span>${esc(P.d[k].n)}${k==nk?' · suggérée':''}<small>${da==null?'Pas encore faite':da==0?'Faite aujourd’hui':'Dernière fois : il y a '+da+' jour'+(da>1?'s':'')}</small></span>${B('Débuter','start',k,k==nk?'pri':'ghost')}</div>`}).join('');
const adj=`<details class=more><summary>Ajuster mon suivi</summary><div class=ui24><small>Jours d’entraînement</small><div class=chips>${[['free','Libre'],['fixed','Jours fixes']].map(x=>`<button class='chip${pl.mode==x[0]?' on':''}' data-a=pmd data-v=${x[0]}>${x[1]}</button>`).join('')}</div>${pl.mode=='fixed'?`<div class=chips>${WDL24.map((l,i)=>`<button class='chip${pl.days.includes(i)?' on':''}' data-a=pdy data-v=${i}>${l}</button>`).join('')}</div><small>${pl.days.length?pl.days.length+' séance'+(pl.days.length>1?'s':'')+' par semaine, marquées dans le calendrier.':'Choisis tes jours : ils seront marqués dans le calendrier.'}</small>`:'<small>Libre : seul le nombre de séances par semaine compte.</small>'}<small>Aller à la semaine</small><div class=chips>${[1,2,3,4,5,6,7,8].map(n=>`<button class='chip${b.w==n?' on':''}' data-a=pwk data-v=${n}>${n}</button>`).join('')}</div>${B('Recommencer le bloc','newblock',null,'ghost')}</div></details>`;
return `<div class='card sel'><div class=row2><b>${esc(P.n)}</b><span>${b.over?'Terminé':'Semaine '+b.w+'/8'}</span></div><div class='stt ${st[1]}'>${esc(st[0])}</div><small>${fd24(b.S)} → ${fd24(ad24(b.end,-1))} · ${b.done} séance${b.done>1?'s':''} faite${b.done>1?'s':''} sur ${b.due} prévue${b.due>1?'s':''} à ce jour</small>${frise24(b)}</div><div class=card><b>Séances du programme</b>${ses}</div>${adj}`}
const plist24=plist;plist=function(){const h=plist24();let t='';try{t=track24()}catch(e){return h}const k="<button class='pri' data-a='gnew'",i=h.indexOf(k);return i<0?h+t:h.slice(0,i)+t+h.slice(i)};
/* ---- Calendrier : jours prévus ---- */
const calv24=calv;calv=function(){const h=calv24(),pl=PL24();if(!(pl.mode=='fixed'&&pl.days.length&&calM))return h;const T=ds24(Date.now()),dn=new Set(hist.map(x=>ds24(x.d))),S=ds24(startD()),E=ad24(S,56);
return h.replace(/<div class='cd( td)?'>(\d+)<\/div>/g,(m,td,d)=>{const t=new Date(calM.y,calM.m,+d).getTime();if(!pl.days.includes(wdi24(t))||t<S||t>=E)return m;return `<div class='cd${td||''} ${t<T&&!dn.has(t)?'ms':'pl'}'>${d}</div>`})};
/* ---- Profil : affichage ---- */
const CARDS24=[['coach','Suivi du bloc'],['week','Ma semaine'],['facts','Le coach'],['act','Activités'],['free','Séance libre'],['his','Histoire'],['hero','Photo d’accueil']];
A.uit=k=>{const u=UI24(),on=vis24(k);u.hide[k]=on?1:0;sv('ui',u);render()};
const mev24=mev;mev=function(){return mev24().replace('<div class=card><b>Outils</b>',`<div class='card ui24'><b>Affichage de l’accueil</b><small>Touche pour afficher ou masquer chaque carte.</small><div class=chips>${CARDS24.map(c=>`<button class='chip${vis24(c[0])?' on':''}' data-a=uit data-v=${c[0]}>${c[1]}</button>`).join('')}</div></div><div class=card><b>Outils</b>`).replace(/Forge v\d+/,'Forge v30')};
render();
