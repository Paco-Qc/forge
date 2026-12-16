'use strict';
const PL10={lb:[45,35,25,10,5,2.5],kg:[25,20,15,10,5,2.5,1.25]},BR10={lb:[45,35,15,0],kg:[20,15,10,0]};
const PH10={lb:{45:80,35:70,25:58,10:42,5:32,2.5:24},kg:{25:80,20:74,15:64,10:54,5:40,2.5:28,1.25:22}};
const PC10={lb:{45:'#3b82f6',35:'#eab308',25:'#22c55e',10:'#e5e7eb',5:'#ef4444',2.5:'#a78bfa'},kg:{25:'#ef4444',20:'#3b82f6',15:'#eab308',10:'#22c55e',5:'#e5e7eb',2.5:'#a78bfa',1.25:'#9ca3af'}};
let wp=null,ov10=null,b10=null;
const ps2=()=>LS('forge_plates2')||{};
function pget(name){const a=ps2()[name],u=unit();return a&&a.u==u&&Array.isArray(a.o)?{u:u,bar:a.bar,per:a.per?1:0,o:a.o.slice()}:{u:u,bar:u=='kg'?20:45,per:1,o:[]}}
function psave(name,s){const a=ps2();a[name]={u:s.u,bar:s.bar,per:s.per,o:s.o};SV('forge_plates2',a)}
function ptot(s){const side=s.o.reduce((t,p)=>t+p,0);return Math.round(((s.per?side*2:side)+(+s.bar||0))*100)/100}
function precon(w,bar,per,U){let rem=(w-bar)/(per?2:1);if(!(rem>=0))return null;const o=[];PL10[U].forEach(p=>{while(rem+1e-9>=p&&o.length<12){o.push(p);rem-=p}});return Math.abs(rem)<1e-6?o:null}
function pcnt(o){const c={};o.forEach(p=>c[p]=(c[p]||0)+1);return Object.keys(c).map(Number).sort((a,b)=>b-a).map(p=>c[p]+'×'+p).join(' + ')||'aucun disque'}
function pbar(s){const U=s.u,H=PH10[U],C=PC10[U],o=s.o.slice().sort((a,b)=>b-a);let L='',R='';
o.forEach((p,i)=>{const h=H[p]||30,x=158+i*11,y=50-h/2,r=`<rect x='${x}' y='${y}' width='9' height='${h}' rx='2' fill='${C[p]||'#888'}'/>`;R+=r;if(s.per)L+=`<rect x='${300-x-9}' y='${y}' width='9' height='${h}' rx='2' fill='${C[p]||'#888'}'/>`});
return `<svg viewBox='0 0 300 100' class=bsv><line x1='6' y1='50' x2='294' y2='50' stroke='#6b6b7a' stroke-width='6' stroke-linecap='round'/><rect x='144' y='36' width='12' height='28' rx='3' fill='#4a4a5c'/>${L}${R}</svg>`}
const hint10=s=>"Touche un disque pour l'ajouter"+(s.per?' de chaque côté':'');
const pt10=s=>`<b>${ptot(s)} ${s.u}</b><small>${s.per?'Par côté : ':'Disques : '}${pcnt(s.o)} · barre ${s.bar||0}</small>`;
function sheet10(){const s=wp.s,U=s.u,t=ptot(s);
return `<div class=bk data-a=wpx></div><div class=sh><div class=row2><b>${esc(wp.name)}</b>${B('Fermer','wpx',null,'ghost')}</div>${pbar(s)}<div class=pt>${pt10(s)}</div><small class=hint>${hint10(s)}</small><div class=pg>${PL10[U].map(p=>`<button data-a=wpa data-v='${p}' style='border-color:${PC10[U][p]}'><i style='background:${PC10[U][p]}'></i>${p}</button>`).join('')}</div><div class=row>${B('Retirer le dernier','wpu',null,'ghost')}${B('Vider','wpc',null,'ghost')}</div><small>Barre ou chariot</small><div class=chips>${BR10[U].map(b=>`<button class='chip ${s.bar==b?'on':''}' data-a=wpbar data-v='${b}'>${b||'Aucune'}</button>`).join('')}${[1,0].map(m=>`<button class='chip ${s.per==m?'on':''}' data-a=wpmode data-v='${m}'>${m?'Par côté':'Total'}</button>`).join('')}</div><div class=row>${B('Cette série','wp1',null,'pri')}${B('Séries restantes','wpall',null,'pri')}</div></div>`}
function pshow(){if(!ov10){ov10=document.createElement('div');ov10.id='wpk';document.body.appendChild(ov10)}ov10.style.display='flex';document.body.style.overflow='hidden';
if(b10===wp&&ov10.querySelector('.sh')){const s=wp.s,g=q=>ov10.querySelector(q);if(g('.bsv'))g('.bsv').outerHTML=pbar(s);if(g('.pt'))g('.pt').innerHTML=pt10(s);if(g('.hint'))g('.hint').textContent=hint10(s);ov10.querySelectorAll('[data-a=wpbar]').forEach(x=>x.classList.toggle('on',+x.dataset.v==s.bar));ov10.querySelectorAll('[data-a=wpmode]').forEach(x=>x.classList.toggle('on',+x.dataset.v==s.per));return}
ov10.innerHTML=sheet10();b10=wp}
function pclose(){if(ov10){ov10.style.display='none';ov10.innerHTML=''}document.body.style.overflow='';wp=null;b10=null}
A.wpk=(v,b)=>{const row=b&&b.closest?b.closest('.set'):null;if(!row)return;const name=row.dataset.ex,s=pget(name),inp=row.querySelector('.w'),cw=inp?parseFloat(String(inp.value).replace(',','.')):NaN;
if(cw>0&&Math.abs(ptot(s)-cw)>1e-6){const r=precon(cw,s.bar,s.per,s.u);s.o=r||[]}wp={name:name,row:row,s:s};pshow()};
A.wpa=v=>{if(!wp)return;if(wp.s.o.length>=12)return toast('12 disques par côté au maximum');wp.s.o.push(+v);psave(wp.name,wp.s);pshow()};
A.wpu=()=>{if(!wp)return;wp.s.o.pop();psave(wp.name,wp.s);pshow()};
A.wpc=()=>{if(!wp)return;wp.s.o=[];psave(wp.name,wp.s);pshow()};
A.wpbar=v=>{if(!wp)return;wp.s.bar=+v;psave(wp.name,wp.s);pshow()};
A.wpmode=v=>{if(!wp)return;wp.s.per=+v?1:0;psave(wp.name,wp.s);pshow()};
A.wpx=()=>pclose();
function papply(all){if(!wp)return;const t=ptot(wp.s);if(!(t>0))return toast('Ajoute des disques');const all0=[...wp.row.closest('.card').querySelectorAll('.set')],ix=Math.max(0,all0.indexOf(wp.row)),rows=all?all0.slice(ix).filter(r=>r===wp.row||!(r.querySelector('.ck')||{}).checked):[wp.row];let n=0;rows.forEach(r=>{const w=r.querySelector('.w');if(w){w.value=t;n++}});saveDraft();if(typeof wstat=='function')wstat();psave(wp.name,wp.s);pclose();toast(t+' '+unit()+' · '+n+' série'+(n>1?'s':''))}
A.wp1=()=>papply(0);A.wpall=()=>papply(1);
const wk10=wk;wk=function(){const h=wk10();if(!cur)return h;return h.replace(/<div class='set'([^>]*?)data-ex='([^']*)'([^>]*)>([\s\S]*?)(<input class=w [^>]*>)/g,(m,a,ex,c,mid,inp)=>{const nm=ex.replace(/&#39;/g,"'"),x=EX.find(z=>z[0]==nm);return x&&x[2]=='b'?m:m+`<button type=button class=wpk data-a=wpk aria-label='Entrer la charge avec les disques'>⊕</button>`})};
const st10=document.createElement('style');st10.textContent='.set button.wpk{width:46px;flex:none;padding:0;margin:0;min-height:46px;border-radius:12px;font-size:20px;color:#ff6a2b}#wpk{position:fixed;left:0;right:0;top:0;bottom:0;z-index:60;display:none;align-items:flex-end}#wpk .bk{position:absolute;left:0;right:0;top:0;bottom:0;background:rgba(0,0,0,.6)}#wpk .sh{position:relative;width:100%;max-height:90vh;overflow:auto;background:#101016;border-radius:22px 22px 0 0;border-top:1px solid #24242e;padding:16px 16px calc(18px + env(safe-area-inset-bottom))}#wpk .bsv{width:100%;height:auto;margin:6px 0}#wpk .pt{text-align:center;margin:4px 0 10px}#wpk .pt b{font-size:34px;color:#ff6a2b;display:block}#wpk .pg{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:8px 0}#wpk .pg button{font-size:20px;font-weight:800;border-width:2px;display:flex;align-items:center;justify-content:center;gap:8px;margin:0;min-height:58px}#wpk .pg i{width:14px;height:14px;border-radius:50%;display:inline-block}';document.head.appendChild(st10);
render();
