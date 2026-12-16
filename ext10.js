'use strict';
const PLS10={lb:[45,35,25,10,5,2.5],kg:[25,20,15,10,5,2.5,1.25]},BAR10={lb:[0,15,35,45],kg:[0,10,15,20]};
const PS10=()=>LS('forge_plates')||{};
function pst(name){const a=PS10()[name],u=unit();return a&&a.u==u?a:{u:u,bar:u=='kg'?20:45,per:1,c:{}}}
function psv(name,s){const a=PS10();a[name]=s;SV('forge_plates',a)}
function ptot(s){const side=Object.keys(s.c).reduce((t,p)=>t+(+p)*(s.c[p]||0),0);return Math.round(((s.per?side*2:side)+(+s.bar||0))*100)/100}
function pdesc(s){const p=Object.keys(s.c).filter(k=>s.c[k]>0).sort((a,b)=>b-a).map(k=>s.c[k]+'×'+k);return p.length?p.join(' + '):'aucun disque'}
function phtml(name){const s=pst(name),U=unit(),tot=ptot(s);
return `<div class=pl10><div class=chips>${[1,0].map(m=>`<button class='chip ${!!s.per==!!m?'on':''}' data-a=plmode data-v='${m}'>${m?'Disques par côté':'Total des disques'}</button>`).join('')}</div><small>Barre ou chariot (${U})</small><div class=chips>${BAR10[U].map(b=>`<button class='chip ${s.bar==b?'on':''}' data-a=plbar data-v='${b}'>${b||'Aucune'}</button>`).join('')}</div>${PLS10[U].map(p=>`<div class=pr><span>${p} ${U}</span><span><button class=chip data-a=plc data-v='${p}:-1'>−</button> <b>${s.c[p]||0}</b> <button class=chip data-a=plc data-v='${p}:1'>+</button></span></div>`).join('')}<div class=pt><b>${tot} ${U}</b><small>${s.per?'Par côté : ':'Disques : '}${pdesc(s)} · barre ${s.bar||0}${s.per?' · total = barre + 2 côtés':''}</small></div><div class=row>${B('Appliquer aux séries restantes','plap',null,'pri')}${B('Effacer','plclr',null,'ghost')}</div></div>`}
function pcard(b){const card=b&&b.closest?b.closest('.card'):null,row=card&&card.querySelector('.set');return card&&row?{card:card,name:row.dataset.ex}:null}
function pref(c){const el=c.card.querySelector('.pl10');if(el)el.outerHTML=phtml(c.name)}
function pmod(b,fn){const c=pcard(b);if(!c)return;const s=pst(c.name);fn(s);psv(c.name,s);pref(c)}
A.pl=(v,b)=>{const c=pcard(b);if(!c)return;const old=c.card.querySelector('.pl10');if(old){old.remove();return}c.card.querySelector('.row2').insertAdjacentHTML('afterend',phtml(c.name))};
A.plc=(v,b)=>pmod(b,s=>{const p=v.split(':');s.c[p[0]]=Math.max(0,Math.min(40,(s.c[p[0]]||0)+(+p[1])))});
A.plbar=(v,b)=>pmod(b,s=>{s.bar=+v});
A.plmode=(v,b)=>pmod(b,s=>{s.per=+v?1:0});
A.plclr=(v,b)=>pmod(b,s=>{s.c={}});
A.plap=(v,b)=>{const c=pcard(b);if(!c)return;const t=ptot(pst(c.name));if(!(t>0))return toast('Ajoute des disques');let n=0;c.card.querySelectorAll('.set').forEach(r=>{const ck=r.querySelector('.ck');if(ck&&ck.checked)return;const w=r.querySelector('.w');if(w){w.value=t;n++}});saveDraft();if(typeof wstat=='function')wstat();toast(n?'Charge '+t+' '+unit()+' appliquée à '+n+' série'+(n>1?'s':''):'Toutes les séries sont déjà cochées')};
const wk10=wk;wk=function(){let h=wk10();if(!cur)return h;const d=gp(cur.p).d[cur.k];
return h.replace(/<button class='ghost' data-a='guide' data-v='(\d+)'>/g,(m,i)=>{const e=d.e[+i],nm=(cur.sw&&cur.sw[+i])||(e&&e[0]),x=EX.find(z=>z[0]==nm);return x&&x[2]=='b'?m:`<button class='ghost' data-a='pl' data-v='${i}'>Disques</button>`+m})};
const st10=document.createElement('style');st10.textContent='.pl10{margin:8px 0;padding:10px;border:1px solid #23232e;border-radius:12px}.pl10 .pr{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:8px 0}.pl10 .pt{margin:10px 0}.pl10 .pt b{font-size:22px;color:#ff6a2b;display:block}';document.head.appendChild(st10);
render();
