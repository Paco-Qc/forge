'use strict';
/* ---- v26 : rapport hebdomadaire, plages du graphique de progression, supersets ---- */
const st20=document.createElement('style');st20.textContent=".wrd{display:flex;gap:6px;margin:8px 0 2px}.wrd i{flex:1;height:30px;border-radius:8px;background:#1b1b24;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:11px;color:#8a8a99}.wrd i.on{background:#ff6a2b;color:#120a10;font-weight:700}.wrd i.act{background:#3a2a14;color:#ffb347}.rng{display:flex;gap:6px;margin:6px 0}.up{color:#6bd38a}.dn{color:#ff8a7a}button.ghost.on{border-color:#ffb347;color:#ffb347}";document.head.appendChild(st20);
/* ---- rapport hebdomadaire ---- */
let WR=null;
function monOf(p){const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7)+7*p);return d.getTime()}
function wrBuild(D,p){const now=Date.now(),s=monOf(p),e=monOf(p+1),ps=monOf(p-1),a4=monOf(p-4),inR=(t,a,b)=>t>=a&&t<b;
const W=D.w.map(x=>Object.assign({},x,{t:+new Date(x.performed_at)})),byId={};W.forEach(x=>byId[x.id]=x);
const cu=W.filter(x=>inR(x.t,s,e)),pv=W.filter(x=>inR(x.t,ps,s)),sets=D.s.filter(x=>!x.is_warmup&&byId[x.workout_id]);
const nowk=sets.filter(x=>inR(byId[x.workout_id].t,s,e)),prv=sets.filter(x=>inR(byId[x.workout_id].t,ps,s)),n4=sets.filter(x=>inR(byId[x.workout_id].t,a4,s)),mu={};
nowk.forEach(x=>{const m=x.muscle||'Autre';(mu[m]=mu[m]||{n:0,a:0}).n++});n4.forEach(x=>{const m=x.muscle||'Autre';(mu[m]=mu[m]||{n:0,a:0}).a++});Object.keys(mu).forEach(m=>mu[m].a/=4);
const sd=cdDay(s),ed=cdDay(e),acts=D.a.filter(x=>x.cat!='muscu'&&x.d>=sd&&x.d<ed),days=[0,1,2,3,4,5,6].map(i=>{const d=cdDay(monOf(p)+i*864e5+43200000);return{w:cu.some(x=>cdDay(x.t)==d),a:acts.some(x=>x.d==d)}});
const prs=[];Object.keys(SR).forEach(k=>{let bw=0,bb=0,bs='';SR[k].forEach(z=>{if(z.d>=sd&&z.d<ed){if(z.e1>bw){bw=z.e1;bs=z.best}}else if(z.d<sd&&z.e1>bb)bb=z.e1});if(bw>0&&bb>0&&bw>bb*1.0001)prs.push({ex:k,v:bs,g:(bw/bb-1)*100})});
const o=coachCalc(D,Math.min(now,e-1));
return{s:s,e:e,p:p,n:cu.length,np:pv.length,sets:nowk.length,setsP:prv.length,dur:cu.reduce((a,x)=>a+(+x.duration_min||0),0),mu:mu,days:days,prs:prs.sort((a,b)=>b.g-a.g).slice(0,6),am:acts.reduce((a,x)=>a+(+x.m||0),0),an:acts.length,ak:acts.reduce((a,x)=>a+(+x.kcal||0),0),adv:coachAdv(o).slice(0,2)}}
A.wrep=async v=>{const p=v==null||v===''?((new Date().getDay()==1)?-1:0):+v;WR={wait:1,p:p};view='wrep';render();
try{await loadCd();await loadProg();if(!user||!SB){WR={guest:1,p:p}}else{const D=await coachFetch();WR=wrBuild(D,p)}}catch(e){WR={err:1,p:p}}render()};
function dl20(n,m){const d=n-m;return d==0?'comme la semaine d’avant':`<span class='${d>0?'up':'dn'}'>${d>0?'+':''}${d}</span> par rapport à la semaine d'avant`}
function wrv(){let h=head('Rapport de la semaine');if(!WR||WR.wait)return h+'<div class=card><small>Préparation de ton rapport…</small></div>';
if(WR.guest)return h+'<div class=card><b>Connecte-toi</b><small>Le rapport lit les séances enregistrées dans ton compte.</small></div>'+B('Retour','nav','prog','ghost');
if(WR.err)return h+'<div class=card><b>Rapport impossible</b><small>Réessaie dans un instant.</small></div>'+B('Réessayer','wrep',WR.p,'pri')+B('Retour','nav','prog','ghost');
const f=t=>new Date(t).toLocaleDateString('fr-CA',{day:'numeric',month:'short'}),lab=['L','M','M','J','V','S','D'],R=WR;
h+=`<div class=rng>${B('Semaine dernière','wrep',-1,R.p==-1?'chip on':'chip')}${B('Cette semaine','wrep',0,R.p==0?'chip on':'chip')}</div>`;
h+=`<div class=card><b>${R.p==0?'Semaine en cours':'Semaine dernière'} · ${f(R.s)} au ${f(R.e-864e5)}</b><div class=wrd>${R.days.map((d,i)=>`<i class='${d.w?'on':d.a?'act':''}'>${lab[i]}</i>`).join('')}</div><small>Orange : séance de poids. Jaune : autre activité.</small></div>`;
h+=`<div class=stats3><div class=card><b>${R.n}</b><small>séance${R.n>1?'s':''} de poids</small></div><div class=card><b>${R.sets}</b><small>séries de travail</small></div><div class=card><b>${Math.round(R.am)}</b><small>min d'autres activités</small></div></div><small>${dl20(R.n,R.np)}${R.setsP||R.sets?' · séries : '+R.sets+' contre '+R.setsP:''}${R.dur?' · '+R.dur+' min de poids':''}.</small>`;
const rows=Object.keys(R.mu).filter(m=>m!='Autre').sort((a,b)=>R.mu[b].n-R.mu[a].n);
h+=`<div class=card><b>Séries directes par muscle</b><small>Cette semaine, avec ta moyenne des 4 semaines d'avant entre parenthèses.</small>${rows.map(m=>{const x=R.mu[m];return `<div class=ex><span>${esc(m)}</span><em>${x.n} <small>(${x.a.toFixed(1)})</small></em></div>`}).join('')||'<small>Aucune série cette semaine.</small>'}</div>`;
h+=`<div class=card><b>Records de la semaine</b>${R.prs.length?R.prs.map(x=>`<div class=ex><span>${esc(x.ex)}<small>${esc(x.v)} ${unit()}</small></span><em class=up>+${x.g.toFixed(1)} %</em></div>`).join(''):'<small>Pas de nouveau record cette semaine. C’est normal, ils viennent par vagues.</small>'}</div>`;
if(R.an)h+=`<div class=card><b>Autres activités</b><small>${R.an} activité${R.an>1?'s':''} · ${Math.round(R.am)} min${R.ak?' · ≈ '+Math.round(R.ak)+' kcal':''}</small></div>`;
h+=`<div class=card><b>Priorités pour la suite</b>${R.adv.length?R.adv.map(x=>`<div class=dd><small style='color:var(--tx);font-size:14px'>${esc(x[1])}</small></div>`).join(''):'<small>Rien d’urgent. Continue comme ça.</small>'}</div>`;
return h+B('Ouvrir le coach','coach',null,'ghost')+B('Retour aux progrès','nav','prog','ghost')}
const coachv20=coachv;coachv=function(){let h=coachv20();if(CO&&!CO.wait&&!CO.guest&&!CO.err)h=h.replace('<div class=card><b>Priorités</b>',B('Rapport de la semaine','wrep',null,'pri')+'<div class=card><b>Priorités</b>');return h};
const home20=home;home=function(){let h=home20();if(new Date().getDay()!=1||!user)return h;const k="<div class='card hh'>",i=h.indexOf(k);if(i<0)return h;const j=endCard(h,i);return h.slice(0,j)+`<div class=card><b>Ton rapport de la semaine</b><small>La semaine dernière est terminée : séances, records et priorités.</small>${B('Voir le rapport','wrep',-1,'pri')}</div>`+h.slice(j)};
/* ---- plages du graphique de progression ---- */
weekly=function(k,met){const g={};(SR[k]||[]).forEach(s=>{const w=wkey(s.d),v=met=='top'?s.top:met=='vol'?s.vol:s.e1;g[w]=met=='vol'?(g[w]||0)+v:Math.max(g[w]||0,v)});return Object.keys(g).sort().slice(-(ps.n||12)).map(w=>({w:w,v:g[w]}))};
A.crng=v=>{ps.n=+v;render()};
const prog20=progv;progv=function(){let h=prog20();const n=ps.n||12,rc=`<div class=rng>${[[12,'12 sem.'],[26,'6 mois'],[9999,'Tout']].map(x=>`<button class='chip ${n==x[0]?'on':''}' data-a=crng data-v=${x[0]}>${x[1]}</button>`).join('')}</div>`;
return h.replace(/(<div class=chips>(?:(?!<\/div>)[\s\S])*<\/div>)(?=<svg viewBox='0 0 320|<small>Pas encore de données)/,'$1'+rc).replace('(12 dernières)',n==12?'(12 dernières)':n==26?'(26 dernières)':'(toutes)')};
/* ---- supersets ---- */
const ssGet=()=>{const x=LS('forge_ss');return x&&cur&&x.t==cur.t?x.l:{}};
A.ssl=v=>{if(!cur)return;const l=ssGet();l[v]=!l[v];SV('forge_ss',{t:cur.t,l:l});if(typeof saveDraft=='function')saveDraft();render();toast(l[v]?'Superset : pas de repos entre cet exercice et le suivant':'Superset retiré')};
const wk20=wk;wk=function(){let h=wk20();if(!cur||!cur.p)return h;let d;try{d=gp(cur.p).d[cur.k]}catch(e){return h}if(!d||!d.e)return h;const ss=ssGet();
return h.replace(/<button class='ghost' data-a='swap' data-v='(\d+)'>/g,(m,i)=>{i=+i;if(i>=d.e.length-1)return m;return `<button class='ghost${ss[i]?' on':''}' data-a='ssl' data-v='${i}'>${ss[i]?'⇄ Superset ✓':'⇄ Superset'}</button>`+m})};
document.addEventListener('change',e=>{const t=e.target;if(!(t&&t.classList&&t.classList.contains('ck')&&t.checked&&cur))return;const r=t.closest('.set');if(!r||!r.dataset)return;const i=+r.dataset.o,l=ssGet();if(!l[i])return;stopRest();let nx='';try{const d=gp(cur.p).d[cur.k];nx=(cur.sw&&cur.sw[i+1])||(d.e[i+1]&&d.e[i+1][0])||''}catch(x){}toast('Superset : enchaîne avec '+(nx||'l’exercice suivant'))});
/* ---- rendu ---- */
const render20=render;render=function(){if(view=='wrep'){$('#app').innerHTML=wrv()+(()=>{view='prog';const n=navh();view='wrep';return n})();window.scrollTo(0,0);return}render20()};
render();
