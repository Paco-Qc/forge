'use strict';
/* ---- v50 : base d'aliments rapides (valeurs de Santé Canada) + Mes aliments ---- */
if(!SYNC.includes('nfoods'))SYNC.push('nfoods');
const FD45=[
['Poitrine de poulet sans peau, rôtie','75 g cuit',119,25,'Viandes'],
['Poitrine de poulet avec peau, rôtie','75 g cuit',142,19,'Viandes'],
['Dinde, viande blanche rôtie','75 g cuit',116,21,'Viandes'],
['Dinde hachée, cuite','75 g cuit',176,21,'Viandes'],
['Bœuf, rôti de ronde','75 g cuit',148,24,'Viandes'],
['Bœuf, filet grillé','75 g cuit',170,24,'Viandes'],
['Bœuf, faux-filet grillé','75 g cuit',191,23,'Viandes'],
['Porc, côtelette de longe grillée','75 g cuit',180,22,'Viandes'],
['Saumon de l’Atlantique d’élevage, cuit','75 g cuit',155,17,'Poissons'],
['Thon pâle en conserve dans l’eau, égoutté','75 g',87,19,'Poissons'],
['Œuf dur','1 gros',78,6,'Œufs'],
['Œufs brouillés','2 œufs',189,13,'Œufs'],
['Blanc d’œuf cuit','1 gros',16,3,'Œufs'],
['Lait 2 %','250 mL',129,9,'Laitiers'],
['Lait écrémé','250 mL',88,9,'Laitiers'],
['Yogourt nature sans gras','175 mL',79,8,'Laitiers'],
['Yogourt grec nature sans gras','170 g',100,17,'Laitiers'],
['Fromage cottage 1 %','125 mL',86,15,'Laitiers'],
['Cheddar','50 g',202,12,'Laitiers'],
['Ricotta partiellement écrémée','125 mL',181,15,'Laitiers'],
['Lentilles bouillies','175 mL',170,13,'Légumineuses'],
['Pois chiches en conserve','175 mL',211,9,'Légumineuses'],
['Fèves de soja bouillies','175 mL',220,21,'Légumineuses'],
['Tofu ferme','150 g',189,21,'Légumineuses'],
['Beurre d’arachide naturel','30 mL',184,7,'Noix'],
['Amandes séchées','60 mL',208,8,'Noix'],
['Beurre d’amande','30 mL',205,5,'Noix'],
['Pain de blé entier','1 tranche',86,3,'Féculents'],
['Riz blanc cuit','125 mL',109,2,'Féculents'],
['Riz brun cuit','125 mL',115,3,'Féculents'],
['Macaroni cuit','250 mL',209,7,'Féculents'],
['Spaghetti de blé entier cuit','250 mL',183,8,'Féculents']];
const FC45=['Viandes','Poissons','Œufs','Laitiers','Légumineuses','Noix','Féculents','Mes aliments'];
njAdd=function(t,p,c,d){p=+p||0;c=+c||0;if(!(p>0||c>0)||p<0||c<0||p>300||c>5000)return false;const L=nlog44(),k=d||njKey();(L[k]=L[k]||{e:[]}).e.push({id:Date.now()+Math.floor(Math.random()*1000),t:String(t||'').trim().slice(0,80),p:p,c:c});njSave(L);return true};
const NQ={cat:'Viandes',q:'',m:1};
const nrm45=s=>nrm21(String(s).replace(/œ/gi,'oe').replace(/Œ/g,'oe'));
const nfc45=()=>(LS('forge_nfoods')||[]).filter(x=>x&&x.t);
const nfm45=x=>String(x).replace('.',',');
function nfAll45(){return FD45.map((f,i)=>({id:'f'+i,t:f[0],u:f[1],c:f[2],p:f[3],k:f[4]})).concat(nfc45().map((x,i)=>({id:'c'+i,t:x.t,u:'ma portion',c:+x.c||0,p:+x.p||0,k:'Mes aliments',cu:1})))}
function nfList45(){const q=nrm45(NQ.q.trim()),tk=q.split(/[^a-z0-9]+/).filter(Boolean),all=nfAll45(),r=all.filter(x=>{if(!tk.length)return x.k==NQ.cat;const w=nrm45(x.t).split(/[^a-z0-9]+/);return tk.every(t=>w.some(y=>y.startsWith(t)))}),m=NQ.m,rd=v=>Math.round(v*10)/10;
if(!r.length)return `<small>${NQ.cat=='Mes aliments'&&!q?'Aucun aliment enregistré. Dans « Ajouter », entre un nom et des valeurs, puis touche « Enregistrer comme aliment ».':'Aucun résultat.'}</small>`;
return r.map(x=>`<div class=ex><span>${esc(x.t)}<small>${esc(x.u)}${m!=1?' × '+nfm45(m):''} · ${nfm45(rd(x.p*m))} g de protéines · ${Math.round(x.c*m)} kcal</small></span><button class=ghost data-a=nfa data-v='${x.id}' aria-label='Ajouter ${escA(x.t)}'>+</button>${x.cu?`<button class=ghost data-a=nfx data-v='${x.id}' aria-label='Retirer de mes aliments'>×</button>`:''}</div>`).join('')}
function nfCard45(){return `<div class='card nf45'><b>Aliments rapides</b><small>Touche + pour ajouter une portion à aujourd’hui.</small><input id=nfq type=text placeholder='Chercher un aliment' value='${escA(NQ.q)}'><div class=fv44>${FC45.map(c=>`<button class='chip${!NQ.q&&NQ.cat==c?' on':''}' data-a=nfc data-v='${escA(c)}'>${esc(c)}</button>`).join('')}</div><div class=fv44>${[0.5,1,1.5,2,3].map(m=>`<button class='chip${NQ.m==m?' on':''}' data-a=nfm data-v=${m}>${m==1?'1 portion':'× '+nfm45(m)}</button>`).join('')}</div><div id=nfl>${nfList45()}</div><small>Valeurs de Santé Canada (<a href='https://www.canada.ca/en/health-canada/services/food-nutrition/healthy-eating/nutrient-data/nutrient-value-some-common-foods-2008.html' target=_blank rel=noopener>Valeur nutritive de quelques aliments usuels, 2008</a>), pour les portions indiquées ; le yogourt grec vient de l’<a href='https://fdc.nal.usda.gov/' target=_blank rel=noopener>USDA FoodData Central</a>. Les protéines sont arrondies au gramme et varient selon la marque et la préparation.</small></div>`}
A.nfc=v=>{NQ.cat=v;NQ.q='';render()};
A.nfm=v=>{NQ.m=+v;render()};
A.nfa=v=>{const f=nfAll45().find(x=>x.id==v);if(!f)return;const m=NQ.m,p=Math.round(f.p*m*10)/10,c=Math.round(f.c*m);if(njAdd(f.t+' ('+f.u+(m!=1?', ×'+nfm45(m):'')+')',p,c)){render();toast('Ajouté')}};
A.nfs=()=>{const g=id=>{const e=$(id);return e?e.value:''},t=String(g('#njl')).trim().slice(0,40),p=+g('#njp')||0,c=+g('#njc')||0;if(!t||!(p>0||c>0)||p<0||c<0||p>300||c>5000){toast('Entre un nom et des protéines ou des calories');return}const L=nfc45().filter(x=>nrm45(x.t)!=nrm45(t));L.push({t:t,p:p,c:c});sv('nfoods',L.slice(-40));NQ.cat='Mes aliments';NQ.q='';render();toast('Enregistré dans Mes aliments')};
A.nfx=v=>{const i=+String(v).slice(1),L=nfc45();if(i>=0&&i<L.length){L.splice(i,1);sv('nfoods',L);render()}};
document.addEventListener('input',e=>{if(e.target&&e.target.id=='nfq'){NQ.q=e.target.value;const l=$('#nfl');if(l)l.innerHTML=nfList45()}});
const njv45=njv;njv=function(){return njv45().replace("<div class=card><b>Entrées</b>",nfCard45()+"<div class=card><b>Entrées</b>").replace(/(<button class='pri' data-a='nja'>[^<]*<\/button>)/,'$1'+B('Enregistrer comme aliment','nfs',null,'ghost'))};
const st45=document.createElement('style');st45.textContent='html .nf45 input[type=text]{width:100%;box-sizing:border-box;font-size:16px;margin:8px 0}html .nf45 .ex{gap:6px}html .nf45 .ex button{flex:0 0 44px}html .nf45 a{color:var(--ac)}html .nf45 small a{text-decoration:underline}';document.head.appendChild(st45);
const mev45=mev;mev=function(){return mev45().replace(/Forge v\d+/,'Forge v50')};
