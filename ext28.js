'use strict';
/* ---- v34 : habillage visuel (accueil, navigation, suivi des progrès sur mobile) ---- */
const st28=document.createElement('style');st28.textContent=`
.card{border-radius:20px;border-color:#262633;background:linear-gradient(180deg,#171720,#0f0f15)}
.card>b:first-child,.card>.row2:first-child b{font-size:16px;letter-spacing:-.01em}
.pri{background:linear-gradient(135deg,#ff7a2b,#ff3d54);box-shadow:0 10px 26px rgba(255,80,60,.32);letter-spacing:.01em}
nav{left:10px;right:10px;padding:6px 6px;gap:4px;border-radius:26px;background:rgba(14,14,20,.88)}
nav button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;font-size:11px;font-weight:600;padding:8px 2px 7px;min-height:54px;letter-spacing:.02em}
nav button svg{width:22px;height:22px;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
nav button.on{color:#fff;background:linear-gradient(180deg,rgba(255,106,43,.28),rgba(255,61,84,.14));box-shadow:inset 0 0 0 1px rgba(255,106,43,.35)}
.st28{display:flex;align-items:center;gap:16px;padding:16px;background:linear-gradient(135deg,#221215,#12101a);border-color:#3a2024}
.st28 .rg{flex:none}.st28 .rg svg{display:block}
.st28 .tx{flex:1;min-width:0}
.k28{font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#ffb48a}
.v28{font-size:19px;font-weight:700;margin:4px 0 2px;line-height:1.2;letter-spacing:-.01em}
.v28.ok{color:#8be3a0}.v28.lt{color:#ffb347}
.st28 small{margin:2px 0 0}
.nx28{padding:0;overflow:hidden;border-color:#3a2220}
.nx28 .hd{padding:16px 16px 12px;background:linear-gradient(135deg,#2c1511,#16101a)}
.nx28 .hd .k28{display:block}
.nx28 .hd .t{font-size:22px;font-weight:800;letter-spacing:-.02em;margin-top:3px}
.nx28 .bd{padding:6px 16px 4px}
.nx28 .ex28{display:flex;align-items:center;gap:12px;padding:11px 0;border-top:1px solid #22222c}
.nx28 .ex28:first-child{border-top:0}
.ex28 .dot{width:10px;height:10px;border-radius:50%;flex:none}
.ex28 .nm{flex:1;min-width:0;font-size:15px;line-height:1.25}
.ex28 .nm small{margin:2px 0 0;font-size:12px}
.ex28 .tg{flex:none;font-size:13px;font-weight:700;color:#ffb48a;background:rgba(255,106,43,.12);border-radius:10px;padding:5px 9px;white-space:nowrap}
.nx28 .ft{padding:6px 16px 16px}
.nx28 .ft small{margin:4px 0 6px}
.wk28 .wkstrip{gap:4px;margin:12px 0 8px}
.wk28 .wd small{font-size:11px;margin:0 0 6px;color:#8a8a99}
.wk28 .wd i{width:30px;height:30px}
.wk28 .wd.pl i{background:transparent;box-shadow:inset 0 0 0 2px #ffb347}
.wk28 .bar{height:10px;margin:12px 0 0}
.co28{border-left:3px solid #ff6a2b;padding-left:14px}
.co28 .fact{display:flex;gap:10px;align-items:flex-start;font-size:14px;line-height:1.35;margin:9px 0;color:#e6e6ee}
.co28 .fact:before{content:'';flex:none;width:8px;height:8px;border-radius:50%;background:#ffb347;margin-top:6px}
.tl28{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:12px 0}
.tl28 button{display:flex;flex-direction:column;align-items:center;gap:8px;padding:14px 4px 12px;margin:0;min-height:88px;border-radius:18px;background:linear-gradient(180deg,#171720,#0f0f15);border:1px solid #262633;font-size:12.5px;font-weight:600;color:#e6e6ee}
.tl28 button svg{width:26px;height:26px;stroke:#ff7a4a;fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.sub28{display:flex;gap:8px;overflow-x:auto;margin:10px -16px 6px;padding:2px 16px 8px;scrollbar-width:none;-webkit-overflow-scrolling:touch}
.sub28::-webkit-scrollbar{display:none}
.sub28 button{flex:none;width:auto;min-height:40px;padding:8px 16px;margin:0;border-radius:999px;font-size:14px;background:#16161d;color:#c9c9d3}
.seg28{display:flex;background:#0d0d13;border:1px solid #24242e;border-radius:14px;padding:3px;gap:3px;margin:10px 0 0}
.seg28 button{flex:1;margin:0;min-height:38px;padding:7px 4px;border:0;border-radius:11px;background:transparent;color:#9a9aa8;font-size:13.5px;width:auto}
.seg28 button.on{background:linear-gradient(135deg,rgba(255,106,43,.9),rgba(255,61,84,.85));color:#fff;box-shadow:0 4px 14px rgba(255,80,60,.3)}
.kp28{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px 0 2px}
.kp28 div{background:#0d0d13;border:1px solid #22222c;border-radius:14px;padding:10px 6px;text-align:center}
.kp28 b{display:block;font-size:19px;font-variant-numeric:tabular-nums}
.kp28 small{margin:2px 0 0;font-size:11px}
.kp28 .up{color:#8be3a0}.kp28 .dn{color:#ff8b8b}
.barl{display:flex;justify-content:space-between;font-size:11px;color:#8a8a99;margin-top:6px}
.bars{height:110px}.bars i{opacity:.5}.bars i:last-child{opacity:1}
.mrow span{width:98px;font-size:14px;color:#d6d6de}.mbar{height:10px}.mrow em{width:30px}
.stats3 .card{background:linear-gradient(180deg,#1a1a24,#101017)}
.stats3 b{font-size:24px;background:linear-gradient(135deg,#ff9a5a,#ff4d62);-webkit-background-clip:text;background-clip:text;color:transparent}
.lc,.spark{max-width:100%;height:auto}
#app .card select.full{background:#0d0d13}
.sec28{font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#8a8a99;margin:20px 4px 4px}
.hh{box-shadow:0 14px 34px rgba(0,0,0,.5)}
.cgrid{grid-template-columns:repeat(7,minmax(0,1fr));gap:5px}.cgrid .ch{min-width:0}button.cd{padding:0;min-height:0;width:auto;margin:0;border:0;font-weight:500;font-size:14px;border-radius:12px;position:relative}
`;document.head.appendChild(st28);
const IC28={home:"<path d='M3 11l9-8 9 8'/><path d='M5 10v10h14V10'/><path d='M10 20v-6h4v6'/>",prog:"<path d='M8 6h13M8 12h13M8 18h13'/><path d='M3 6h.01M3 12h.01M3 18h.01'/>",chart:"<path d='M4 20V10M10 20V4M16 20v-7M22 20H2'/>",user:"<circle cx='12' cy='8' r='4'/><path d='M4 21c0-4 4-6 8-6s8 2 8 6'/>",act:"<path d='M3 12h4l3-8 4 16 3-8h4'/>",dumb:"<path d='M6 7v10M3 9v6M18 7v10M21 9v6M6 12h12'/>",ana:"<path d='M4 19V9M10 19V5M16 19v-8M3 21h18'/><path d='M17 4l3 3-3 3'/>"};
const ico28=k=>`<svg viewBox='0 0 24 24' aria-hidden='true'>${IC28[k]}</svg>`;
navh=function(){return `<nav>${[['home','Séances','home'],['progs','Programmes','prog'],['prog','Progrès','chart'],['me','Profil','user']].map(t=>`<button class='${(view==t[0]||(t[0]=='me'&&view=='tools'))?'on':''}' data-a=nav data-v=${t[0]} aria-label='${t[1]}'>${ico28(t[2])}<span>${t[1]}</span></button>`).join('')}</nav>`};
{const u=UI24();if(!('hero' in u.hide)){u.hide.hero=0;SV('forge_ui',u)}}
const MC28={Pectoraux:'#ff6a2b',Dos:'#4fc3f7',Épaules:'#ffb347',Quadriceps:'#7ad98b',Ischios:'#b48cff',Fessiers:'#ff7aa8',Biceps:'#5ee0d0',Triceps:'#ffd166',Mollets:'#9aa0ff',Abdos:'#e6d36a'};
function ring28(v,m){const r=30,c=2*Math.PI*r,p=Math.min(1,m?v/m:0);return `<svg viewBox='0 0 80 80' width='80' height='80' role='img' aria-label='${v} séances sur ${m}'><defs><linearGradient id='rg28' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#ff7a2b'/><stop offset='1' stop-color='#ff3d54'/></linearGradient></defs><circle cx='40' cy='40' r='${r}' fill='none' stroke='#2a2a36' stroke-width='8'/><circle cx='40' cy='40' r='${r}' fill='none' stroke='url(#rg28)' stroke-width='8' stroke-linecap='round' stroke-dasharray='${(c*p).toFixed(1)} ${c.toFixed(1)}' transform='rotate(-90 40 40)'/><text x='40' y='41' text-anchor='middle' fill='#fff' font-size='21' font-weight='700'>${v}</text><text x='40' y='55' text-anchor='middle' fill='#8a8a99' font-size='10'>sur ${m}</text></svg>`}
home=function(){const b=blk24(),P=b.P,nk=nxt24(b),ph=phase(),wc=weekCount(),hasP=!!LS('forge_progs');
if(!srTried&&!Object.keys(SR).length){srTried=true;loadProg().then(()=>{if(view=='home'&&!cur)render()}).catch(()=>{})}
const st=stt24(b),fa=vis24('facts')?facts24(b,nk):[],sp=actStats(wkList());
let h=head(user?esc(user.email):'Mode local (sans compte)');
if(vis24('hero'))h+=heroCard();
if(cur)h+=`<div class='card hero'><b>Séance en cours</b><small>${esc(gp(cur.p).d[cur.k].n)}</small>${B('Reprendre','resume',null,'pri')}</div>`;
if(!hasP)h+=`<div class='card hero'><b>Crée ton programme sur mesure</b><small>Objectif, niveau, matériel, jours disponibles : Forge génère ton plan.</small>${B('Générer mon programme','gnew',null,'pri')}</div>`;
if(vis24('coach'))h+=`<div class='card st28'><div class=rg>${ring28(wc,b.goal)}</div><div class=tx><div class=k28>${b.over?'Bloc terminé':'Semaine '+b.w+' sur 8'}</div><div class='v28 ${st[1]}'>${esc(st[0])}</div><small>${b.over?'Prêt pour un nouveau bloc ?':esc(ph.t||'')+' · fin le '+fd24(ad24(b.end,-1))}</small></div></div>${b.over?B('Nouveau bloc','newblock',null,'pri'):''}`;
const rows=P.d[nk].e.slice(0,4).map(e=>{const t=target(e[0],e[3]);return `<div class=ex28><span class=dot style='background:${MC28[e[1]]||'#8a8a99'}'></span><div class=nm>${esc(e[0])}<small>${esc(e[1])} · ${e[2]}×${esc(e[3])}</small></div><span class=tg>${t?t.t:'—'}</span></div>`}).join(''),more=P.d[nk].e.length-4;
h+=`<div class='card nx28'><div class=hd><span class=k28>Prochaine séance</span><div class=t>${esc(P.d[nk].n)}</div></div><div class=bd>${rows}</div><div class=ft>${more>0?`<small>+ ${more} autre${more>1?'s':''} exercice${more>1?'s':''}</small>`:''}${B('Commencer la séance','start',nk,'pri')}</div></div>`;
if(vis24('week'))h+=`<div class='card wk28'><div class=row2><b>Cette semaine</b><span>${wc} sur ${b.goal} séances</span></div><div class=bar><i style='width:${Math.min(100,wc/b.goal*100)}%'></i></div>${week24(b)}<small>${sp.n?sp.n+' activité'+(sp.n>1?'s':'')+' · '+sp.mn+' min'+(sp.kc?' · ≈ '+sp.kc+' kcal':''):'Aucune autre activité cette semaine'}</small>${B('Ouvrir le calendrier','nav','cal','ghost')}</div>`;
if(fa.length)h+=`<div class='card co28'><b>Le coach</b>${fa.map(x=>`<div class=fact><span>${x}</span></div>`).join('')}</div>`;
const tl=[];if(vis24('act'))tl.push(['cdq','Marche inclinée','act','Activité']);if(vis24('free'))tl.push(['fr0',null,'dumb','Séance libre']);tl.push(['ana',null,'ana','Analyse']);
h+=`<div class=tl28>${tl.map(t=>`<button data-a='${t[0]}'${t[1]?` data-v='${escA(t[1])}'`:''}>${ico28(t[2])}<span>${t[3]}</span></button>`).join('')}</div>`;
if(vis24('his'))h+=`<details class=more${UI24().more?' open':''}><summary>Plus</summary>${hisCard()}</details>`;
return h};
/* ---- Progrès : adapté au mobile ---- */
const progv28=progv;progv=function(){let h=progv28();
h=h.replace(/<div class=row>((?:<button[^>]*>[^<]*<\/button>)+)<\/div>/,(m,b)=>`<div class=sub28>${b.replace(/<button class=''/g,"<button class='chip'")}<button class='chip' data-a='ana'>Analyse</button><button class='chip' data-a='wrep'>Rapport</button></div>`);
h=h.replace(/<div class=chips>((?:<button class='chip[^']*' data-a=cmet[^>]*>[^<]*<\/button>)+)<\/div>/,(m,b)=>`<div class=seg28>${b.replace(/class='chip /g,"class='")}</div>`);
h=h.replace(/<div class=rng>((?:<button[^>]*>[^<]*<\/button>)+)<\/div>/,(m,b)=>`<div class=seg28>${b.replace(/class='chip /g,"class='")}</div>`);
h=h.replace(/(<div class=bars>[\s\S]*?<\/div>)/,'$1<div class=barl><span>il y a 8 semaines</span><span>cette semaine</span></div>');
try{const ex=ps&&ps.ex||((prg[0]||{}).ex),a=SR[ex];if(a&&a.length){const k=ps.met||'e1',v=x=>+x[k]||0,n=ps.n||12,cut=cdDay(Date.now()-n*7*864e5),w=a.filter(x=>x.d>=cut),z=w.length?w:a,last=v(a[a.length-1]),best=Math.max(...a.map(v)),first=v(z[0]),ch=first?Math.round((last/first-1)*1000)/10:0,u=k=='vol'?'':' '+unit();
const kp=`<div class=kp28><div><b>${Math.round(last)}${u}</b><small>dernier</small></div><div><b>${Math.round(best)}${u}</b><small>meilleur</small></div><div><b class='${ch>0?'up':ch<0?'dn':''}'>${ch>0?'+':''}${String(ch).replace('.',',')} %</b><small>sur la période</small></div></div>`;
h=h.replace(/(<select id=cx[\s\S]*?<\/select>)/,'$1'+kp)}}catch(e){}
return h};
const render28=render;render=function(){render28();document.querySelectorAll('#app nav button').forEach(b=>{const k=b.dataset.v,ic={home:'home',progs:'prog',prog:'chart',me:'user'}[k];if(ic&&!b.querySelector('svg')){const t=b.textContent;b.innerHTML=ico28(ic)+'<span>'+esc(t)+'</span>';b.setAttribute('aria-label',t)}})};
const mev28=mev;mev=function(){return mev28().replace(/Forge v\d+/,'Forge v34')};
render();
