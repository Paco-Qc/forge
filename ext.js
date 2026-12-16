'use strict';
const ACH=[
{id:'muscle',t:'Prendre du muscle',d:'Masse musculaire générale et physique équilibré',goal:'hyper',foc:[]},
{id:'esth',t:'Silhouette athlétique',d:'Épaules larges, dos en V, bras dessinés',goal:'hyper',foc:['Épaules','Dos']},
{id:'bras',t:'Gros bras',d:'Priorité biceps et triceps',goal:'hyper',foc:['Biceps','Triceps']},
{id:'pecs',t:'Pectoraux développés',d:'Priorité poitrine, épaules et triceps',goal:'hyper',foc:['Pectoraux','Triceps']},
{id:'bas',t:'Jambes et fessiers',d:'Bas du corps puissant et galbé',goal:'hyper',foc:['Fessiers','Quadriceps']},
{id:'bench',t:'Plus fort au développé couché',d:'Développé couché lourd deux fois par semaine',goal:'force',foc:['Pectoraux','Triceps'],lifts:['Développé couché barre','Presse convergente','Pompes'],ls:4,lr:'3-5'},
{id:'jambes',t:'Plus fort aux jambes',d:'Mouvement de jambes lourd deux fois par semaine',goal:'force',foc:['Quadriceps','Fessiers'],lifts:['Hack squat','Presse à cuisses','Squat gobelet'],ls:4,lr:'4-6'},
{id:'pullup',t:'Mes tractions (premières ou plus)',d:'Tractions deux fois par semaine avec rowing de soutien',goal:'force',foc:['Dos','Biceps'],lifts:['Tractions','Tirage vertical neutre','Rowing inversé'],ls:4,lr:'3-6'},
{id:'gras',t:'Perdre du gras, garder le muscle',d:'Séances denses et volume modéré',goal:'gras',foc:[]},
{id:'sante',t:'Santé et énergie',d:'Routine simple et durable',goal:'sante',foc:[]}];
function xpool(p){const al=p.eq=='gym'?['g','d','b']:p.eq=='dumb'?['d','b']:['b'],bad=[],l=p.lim||[];if(l.includes('sd'))bad.push('hinge');if(l.includes('ss'))bad.push('squat');if(l.includes('sh'))bad.push('oh');if(l.includes('sk'))bad.push('knee');return EX.filter(x=>al.includes(x[2])&&!bad.includes(x[4]))}
const gen0=gen;
gen=function(p,seed){const r=gen0(p,seed),a=ACH.find(x=>x.id==p.ach);if(!a)return r;const pool=xpool(p),ks=Object.keys(r.d);
(p.foc||[]).forEach(m=>{const has=ks.filter(k=>r.d[k].e.some(e=>e[1]==m)),need=Math.min(2,ks.length)-has.length;if(need<=0)return;
ks.filter(k=>!has.includes(k)).sort((x,y)=>r.d[x].e.length-r.d[y].e.length).slice(0,need).forEach(k=>{const used=r.d[k].e.map(e=>e[0]),c=pool.filter(x=>x[1]==m&&x[3]=='i'&&!used.includes(x[0])),c2=c.length?c:pool.filter(x=>x[1]==m&&!used.includes(x[0]));if(c2.length)r.d[k].e.push([c2[0][0],m,3,reps(p,c2[0][3],false)])})});
if(a.lifts){const nm=a.lifts.find(n=>pool.some(x=>x[0]==n));if(nm){const mu=EX.find(x=>x[0]==nm)[1];let tg=ks.filter(k=>r.d[k].e.some(e=>e[1]==mu)).slice(0,2);if(tg.length<2)tg=tg.concat(ks.filter(k=>!tg.includes(k)).slice(0,2-tg.length));
tg.forEach(k=>{r.d[k].e=r.d[k].e.filter(e=>e[0]!=nm);r.d[k].e.unshift([nm,mu,a.ls||4,a.lr||'3-5'])})}}
r.n=a.t+' · '+p.days+' jours';r.ach=a.id;return r};
A.gach=v=>{const a=ACH.find(x=>x.id==v);gs.ach=v;if(a){gs.goal=a.goal;gs.foc=a.foc.slice()}render()};
const genv0=genv;
genv=function(){if(gres)return genv0();const c=`<div class=card><b>Ton accomplissement</b><small>Choisis ce que tu veux atteindre. Forge règle l'objectif, les muscles prioritaires et les exercices clés.</small>`+ACH.map(a=>`<button class='ach ${gs.ach==a.id?'on':''}' data-a='gach' data-v='${a.id}'><b>${a.t}</b><small>${a.d}</small></button>`).join('')+`</div>`;return genv0().replace('<div class=card>',c+'<div class=card>')};
let SR={},SM={},ps={ex:'',met:'e1'};
loadProg=async function(){let sets=[];if(user){try{const {data,error}=await SB.from('workout_sets').select('exercise,muscle,weight,reps,workouts(performed_at)').limit(5000);if(error)throw error;sets=data.map(s=>({ex:s.exercise,mu:s.muscle,w:+s.weight,r:s.reps,d:((s.workouts&&s.workouts.performed_at)||'').slice(0,10)}))}catch(e){}}
(LS('forge_hist')||[]).concat(LS('forge_pending')||[]).forEach(h=>(h.rows||[]).forEach(x=>sets.push({ex:x.ex,mu:x.mu,w:x.w,r:x.r,d:h.d.slice(0,10)})));
const m={};sets.forEach(s=>{if(!s.d||s.r<1||s.w<0)return;const o2=m[s.ex]=m[s.ex]||{},q=o2[s.d]=o2[s.d]||{d:s.d,top:0,e1:0,vol:0,n:0,best:''},e=s.w*(1+s.r/30);q.vol+=s.w*s.r;q.n++;if(e>q.e1){q.e1=e;q.best=s.w+'×'+s.r}if(s.w>q.top)q.top=s.w});
SR={};Object.keys(m).forEach(k=>{SR[k]=Object.keys(m[k]).map(d=>m[k][d]).sort((a,b)=>a.d<b.d?-1:1)});
const ks=Object.keys(SR).sort((a,b)=>SR[b].length-SR[a].length);if(!SR[ps.ex])ps.ex=ks[0]||'';
prg=ks.map(k=>({ex:k,n:SR[k].length,l:SR[k][SR[k].length-1].e1,f:SR[k][0].e1}));
const lim=Date.now()-7*864e5;SM={};sets.forEach(s=>{if(s.mu&&s.d&&new Date(s.d+'T12:00:00').getTime()>=lim)SM[s.mu]=(SM[s.mu]||0)+1})};
function wkey(d){const t=new Date(d+'T12:00:00');t.setDate(t.getDate()-((t.getDay()+6)%7));return t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0')}
function weekly(k,met){const g={};(SR[k]||[]).forEach(s=>{const w=wkey(s.d),v=met=='top'?s.top:met=='vol'?s.vol:s.e1;g[w]=met=='vol'?(g[w]||0)+v:Math.max(g[w]||0,v)});return Object.keys(g).sort().slice(-12).map(w=>({w:w,v:g[w]}))}
function lchart(pts,met){const W=320,H=170,L=40,R=12,T=14,Bm=26;if(!pts.length)return '<small>Pas encore de données pour cet exercice</small>';const vs=pts.map(p=>p.v),mn0=Math.min(...vs),mx0=Math.max(...vs);let mn=met=='vol'?0:Math.floor(mn0*0.95),mx=Math.ceil(mx0*1.03);if(mx<=mn)mx=mn+1;
const X=i=>pts.length==1?(L+W-R)/2:L+i*(W-R-L)/(pts.length-1),Y=v=>T+(H-T-Bm)*(1-(v-mn)/(mx-mn));
const path=pts.map((p,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+Y(p.v).toFixed(1)).join(' ');
const area=pts.length>1?path+' L'+X(pts.length-1).toFixed(1)+' '+(H-Bm)+' L'+X(0).toFixed(1)+' '+(H-Bm)+' Z':'';
let run=-1;const dots=pts.map((p,i)=>{const pr=p.v>run;if(pr)run=p.v;return `<circle cx='${X(i).toFixed(1)}' cy='${Y(p.v).toFixed(1)}' r='${pr?4.5:3}' fill='${pr?'#ff6a2b':'#1b1b24'}' stroke='#ff6a2b' stroke-width='2'/>`}).join('');
const grid=[0,.5,1].map(f=>{const v=mn+(mx-mn)*f,y=Y(v);return `<line x1='${L}' x2='${W-R}' y1='${y.toFixed(1)}' y2='${y.toFixed(1)}' stroke='#24242e' stroke-width='1'/><text x='${L-6}' y='${(y+3).toFixed(1)}' fill='#8a8a99' font-size='10' text-anchor='end'>${Math.round(v)}</text>`}).join('');
const dl=w=>w.slice(8,10)+'/'+w.slice(5,7);
const xl=[0,Math.floor((pts.length-1)/2),pts.length-1].filter((v,i,a)=>a.indexOf(v)==i).map(i=>`<text x='${X(i).toFixed(1)}' y='${H-8}' fill='#8a8a99' font-size='10' text-anchor='middle'>${dl(pts[i].w)}</text>`).join('');
return `<svg viewBox='0 0 ${W} ${H}' class=lc><defs><linearGradient id=lg x1=0 y1=0 x2=0 y2=1><stop offset=0 stop-color='#ff6a2b' stop-opacity='0.35'/><stop offset=1 stop-color='#ff6a2b' stop-opacity='0'/></linearGradient></defs>${grid}${area?`<path d='${area}' fill='url(#lg)'/>`:''}<path d='${path}' fill=none stroke='#ff6a2b' stroke-width=3 stroke-linecap=round stroke-linejoin=round />${dots}${xl}</svg>`}
const MET=[['top','Charge max'],['e1','1RM estimé'],['vol','Volume']];
A.cmet=v=>{ps.met=v;render()};
document.addEventListener('change',e=>{if(e.target&&e.target.id=='cx'){ps.ex=e.target.value;render()}});
progv=function(){const ks=Object.keys(SR).sort((a,b)=>SR[b].length-SR[a].length),k=ps.ex,met=ps.met,pts=weekly(k,met),u=unit(),fd=d=>new Date(d+'T12:00:00').toLocaleDateString('fr-CA');
let stat='';if(pts.length){const c=pts[pts.length-1].v,best=Math.max(...pts.map(p=>p.v)),prev=pts.length>4?pts[pts.length-5].v:pts[0].v,dv=prev?(c/prev-1)*100:0;stat=`<div class=stats><div><b>${Math.round(c)}</b><small>Actuel (${met=='vol'?u+' total':u})</small></div><div><b>${Math.round(best)}</b><small>Record</small></div><div><b>${dv>=0?'+':''}${dv.toFixed(1)} %</b><small>${pts.length>4?'sur 4 sem.':'depuis le début'}</small></div><div><b>${SR[k].length}</b><small>Séances</small></div></div>`}
const rec=(SR[k]||[]).slice(-6).reverse().map(s=>`<div class=ex><span>${fd(s.d)}<small>Meilleure série ${s.best} ${u}</small></span><em>${Math.round(s.vol)}</em></div>`).join('');
const tracker=ks.length?`<div class=card><b>Suivi des charges</b><select id=cx class=full>${ks.map(x=>`<option${x==k?' selected':''}>${escA(x)}</option>`).join('')}</select><div class=chips>${MET.map(m=>`<button class='chip ${met==m[0]?'on':''}' data-a=cmet data-v=${m[0]}>${m[1]}</button>`).join('')}</div>${lchart(pts,met)}<small>Meilleure valeur par semaine (12 dernières). Point plein = nouveau record.</small>${stat}</div>${rec?`<div class=card><b>Dernières séances</b>${rec}</div>`:''}`:`<div class=card><b>Suivi des charges</b><small>Termine une séance pour voir ta progression semaine après semaine.</small></div>`;
const mb=MU.filter(m=>SM[m]).map(m=>`<div class=mrow><span>${m}</span><div class=mbar><i style='width:${Math.min(100,SM[m]/16*100)}%'></i></div><em>${SM[m]}</em></div>`).join('')||'<small>Aucune série ces 7 derniers jours</small>';
const m30=hist.filter(x=>new Date(x.d).getTime()>=Date.now()-30*864e5).length,v7=hist.filter(x=>new Date(x.d).getTime()>=Date.now()-7*864e5).reduce((a,x)=>a+x.vol,0);
return head('Progrès')+`<div class=stats3><div class=card><b>${m30}</b><small>Séances (30 j)</small></div><div class=card><b>${Math.round(v7)}</b><small>Volume (7 j)</small></div><div class=card><b>${ks.length}</b><small>Exercices suivis</small></div></div>`+tracker+`<div class=card><b>Séries par muscle (7 jours)</b>${mb}</div><div class=card><b>Volume hebdomadaire</b>${wbars()}</div><div class=card><b>Poids corporel</b><div class=row><input id=bw class=full type=number inputmode=decimal placeholder='${u}'>${B('Ajouter','bwadd',null,'pri')}</div>${spark()}</div><div class=card><b>Historique</b>`+(hist.length?hist.slice(0,15).map(x=>`<div class=ex><span>${esc(x.day)}<small>${new Date(x.d).toLocaleDateString('fr-CA')}${x.pend?' · à synchroniser':''}</small></span><em>${x.sets} séries</em></div>`).join(''):'<small>Aucune séance</small>')+`</div>`};
render();
