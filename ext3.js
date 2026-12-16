'use strict';
let rEnd=0;
function rtick(){rs=Math.ceil((rEnd-Date.now())/1000);if(rs<=0){clearInterval(rt);rt=null;rs=0;toast('Repos terminé');if(navigator.vibrate)navigator.vibrate([200,100,200])}tick()}
rest=function(s){clearInterval(rt);rEnd=Date.now()+s*1000;rs=s;tick();rt=setInterval(rtick,500)};
A.rp=()=>{if(rt){rEnd+=15000;rtick()}};
A.rm=()=>{if(rt){rEnd-=15000;rtick()}};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&rt)rtick()});
document.addEventListener('change',e=>{const t=e.target;if(!t.classList||!(t.classList.contains('w')||t.classList.contains('r')))return;const row=t.closest('.set');if(!row||row.dataset.wu=='1')return;const ck=row.querySelector('.ck');if(ck.checked)return;if(+row.querySelector('.r').value>0){ck.checked=true;rest(+row.dataset.rs||90);saveDraft();wstat()}});
home=function(){const P=gp(),ks=Object.keys(P.d),ph=phase(),wc=weekCount(),pf=LS('forge_profile'),goal=pf&&pf.days?pf.days:ks.length,L=last(),s=streak();
const li=hist.findIndex(x=>ks.some(k=>P.d[k].n==x.day)),nx=li<0?0:(ks.findIndex(k=>P.d[k].n==hist[li].day)+1)%ks.length,nk=ks[nx];
const exl=k=>P.d[k].e.map(e=>{const l=L[e[0]]||[],t=l.length?Math.max(...l.map(z=>+z[0]||0)):0;return `<div class=ex><span>${esc(e[0])}<small>${esc(e[1])} · ${e[2]}×${esc(e[3])}</small></span><em>${t?t+' '+unit():'—'}</em></div>`}).join('');
return head(user?esc(user.email):'Mode local (sans compte)')+
(cur?`<div class='card hero'><b>Séance en cours</b><small>${esc(gp(cur.p).d[cur.k].n)}</small>${B('Reprendre','resume',null,'pri')}</div>`:'')+
(ph.done?`<div class=ban>Bloc de 8 semaines terminé. Bravo ! ${B('Nouveau bloc','newblock',null,'pri')}</div>`:`<div class=ban>Semaine ${ph.w}/8 · ${ph.t}</div>`)+
`<div class='card hero'><div class=row2><b>Prochaine séance</b><span>${esc(P.d[nk].n)}</span></div><small>Dernière charge utilisée à droite</small>${exl(nk)}${B('Commencer','start',nk,'pri')}</div>`+
`<div class=card><div class=row2><b>Cette semaine</b><span>${wc}/${goal} séances</span></div><div class=bar><i style='width:${Math.min(100,wc/goal*100)}%'></i></div><small>${s} semaine${s>1?'s':''} d'affilée · ${hist.length} séance${hist.length>1?'s':''} au total</small></div>`+
`<b style='display:block;margin:18px 0 6px'>Mon programme · ${esc(P.n)}</b>`+
ks.filter(k=>k!=nk).map(k=>`<div class=card><div class=row2><b>${esc(P.d[k].n)}</b>${B('Commencer','start',k)}</div>${exl(k)}</div>`).join('')+
B('Gérer mes programmes','nav','progs','ghost')+(LS('forge_progs')?'':`<div class=card><b>Un plan sur mesure ?</b><small>Choisis ton accomplissement, ton niveau et ton matériel : Forge génère le programme.</small>${B('Générer mon programme','gnew',null)}</div>`)};
render();
