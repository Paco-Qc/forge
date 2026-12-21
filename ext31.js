'use strict';
/* ---- v37 : import des pas depuis Apple Santé (raccourci iOS + presse-papiers) ---- */
const st31=document.createElement('style');st31.textContent=`
.hk31 textarea{width:100%;min-height:74px;font:inherit;font-size:16px;padding:12px;border-radius:14px;border:1px solid var(--ln);background:#0b0b10;color:var(--tx);resize:vertical;margin-top:8px}
.hk31 ol{margin:8px 0 4px;padding-left:20px;font-size:13px;color:#c9c9d3;line-height:1.4}.hk31 li{margin:3px 0}
.hk31 .ok31{color:#8be3a0;font-size:13px;margin:6px 0 0}
`;document.head.appendChild(st31);
const NUM31='(\\d{1,3}(?:[\\s\\u00a0\\u202f.,]\\d{3})+(?:[.,]\\d{1,2})?|\\d+(?:[.,]\\d{1,2})?)(?!\\d)';
function parsePas31(txt){const out={},re=new RegExp('(\\d{4}-\\d{2}-\\d{2})\\s*[=:]\\s*'+NUM31,'g'),t0=Date.now();let m;const s=String(txt||'');
while((m=re.exec(s))){let r=m[2].replace(/[\s\u00a0\u202f]/g,'');if(/[.,]\d{1,2}$/.test(r))r=r.replace(/[.,]\d{1,2}$/,'');r=r.replace(/[.,]/g,'');const n=+r,t=new Date(m[1]+'T12:00:00').getTime();
const dd=new Date(t),z=q=>String(q).padStart(2,'0'),back=dd.getFullYear()+'-'+z(dd.getMonth()+1)+'-'+z(dd.getDate());
if(isFinite(n)&&n>=0&&n<=100000&&isFinite(t)&&back==m[1]&&t<=t0+864e5*1.5&&t>=t0-864e5*400)out[m[1]]=Math.round(n)}return out}
function impPas31(txt){const o=parsePas31(txt),ks=Object.keys(o);if(!ks.length)return 0;const st=Object.assign({},STG());ks.forEach(d=>{st[d]=o[d]});sv('steps',st);const last=ks.slice().sort().pop();SV('forge_pas_imp',{t:Date.now(),n:ks.length,d:last});return ks.length}
A.pimp=async function(){let txt='';try{txt=await navigator.clipboard.readText()}catch(e){return toast('Colle le texte dans le champ ci-dessous, puis touche Importer')}
const n=impPas31(txt);if(!n)return toast('Aucun pas trouvé dans le presse-papiers');toast(n+' jour'+(n>1?'s':'')+' de pas importé'+(n>1?'s':''));render()};
A.ppaste=function(){const e=$('#pasi'),n=impPas31(e?e.value:'');if(!n)return toast('Aucun pas reconnu. Format attendu : 2026-12-21=8234');toast(n+' jour'+(n>1?'s':'')+' de pas importé'+(n>1?'s':''));render()};
const mev31=mev;mev=function(){const imp=LS('forge_pas_imp'),td=STG()[cdDay()],nm='Santé vers Forge';
const card=`<div class='card hk31'><b>Pas depuis Apple Santé</b><small>Un raccourci iOS lit tes pas dans Santé et les copie. Forge les récupère en un toucher. Fonctionne avec ou sans compte.</small>${imp?`<div class=ok31>Dernier import : ${new Date(imp.t).toLocaleDateString('fr-CA',{day:'numeric',month:'short'})} · ${imp.n} jour${imp.n>1?'s':''}${td!=null?' · aujourd’hui : '+ptxt(td)+' pas':''}</div>`:''}${B('Importer depuis le presse-papiers','pimp',null,'pri')}<textarea id=pasi placeholder='Ou colle ici : 2026-12-21=8234' aria-label='Pas à importer'></textarea>${B('Importer le texte collé','ppaste',null,'ghost')}<a class=chip href='shortcuts://run-shortcut?name=${encodeURIComponent(nm)}'>Lancer le raccourci « ${esc(nm)} »</a><small>Recette du raccourci « ${esc(nm)} » : 1) Dans Raccourcis, nouveau raccourci. 2) Action « Rechercher des échantillons Santé » : type Pas, date de début « est aujourd’hui ». 3) Action « Calculer des statistiques » : Somme. 4) Action « Formater la date » : date actuelle, format personnalisé yyyy-MM-dd. 5) Action « Texte » : la date formatée, puis un signe =, puis le résultat de la somme. 6) Action « Copier dans le presse-papiers ». Lance-le, ouvre Forge, touche Importer. Pour l’automatiser, crée une automatisation « Heure de la journée » (par exemple 21 h) qui exécute ce raccourci. Pour rattraper hier, duplique-le avec la date de début « est hier » et la date formatée d’hier.</small><small>Précaution : Raccourcis lit parfois les pas de l’iPhone et de l’Apple Watch sans les fusionner, ce qui peut gonfler le total. Compare avec l’app Santé la première fois, et filtre la source si besoin. Tu peux corriger un jour dans le calendrier.</small></div>`;
return mev31().replace('<div class=card><b>Outils</b>',card+'<div class=card><b>Outils</b>')};
const mev31b=mev;mev=function(){return mev31b().replace(/Forge v\d+/,'Forge v37')};
render();
