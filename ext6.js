'use strict';
const PFN='https://jwzicexasrxjftmwbhqf.supabase.co/functions/v1/rest-push',PKEY='sb_publishable_p_5YLX04hWrNY1tyMs6lXA_RPaadX5f';
let tokC='',pend=false;
const pOK=()=>('serviceWorker' in navigator)&&('PushManager' in window)&&('Notification' in window);
function refTok(){if(SB&&user)SB.auth.getSession().then(r=>{tokC=(r.data&&r.data.session)?r.data.session.access_token:''}).catch(()=>{})}
function pcall(b,keep){return fetch(PFN,{method:'POST',keepalive:!!keep,headers:{'Content-Type':'application/json','Authorization':'Bearer '+tokC,'apikey':PKEY},body:JSON.stringify(b)}).then(r=>r.json().catch(()=>({}))).catch(()=>null)}
function u8(b64){const p='='.repeat((4-b64.length%4)%4),s=(b64+p).replace(/-/g,'+').replace(/_/g,'/'),r=atob(s),o=new Uint8Array(r.length);for(let i=0;i<r.length;i++)o[i]=r.charCodeAt(i);return o}
A.pushon=async()=>{if(!user)return toast('Connecte-toi pour activer les notifications');if(!pOK())return toast("Ajoute d'abord Forge \u00e0 l'\u00e9cran d'accueil, puis ouvre-le depuis son ic\u00f4ne");
try{const perm=await Notification.requestPermission();if(perm!=='granted')return toast('Notifications refus\u00e9es dans les r\u00e9glages du t\u00e9l\u00e9phone');
const sess=await SB.auth.getSession();tokC=(sess.data&&sess.data.session)?sess.data.session.access_token:'';const k=await pcall({action:'key'});if(!k||!k.publicKey)return toast('Serveur de notifications indisponible');
const reg=await navigator.serviceWorker.ready;let sub=await reg.pushManager.getSubscription();if(!sub)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:u8(k.publicKey)});
const r=await pcall({action:'subscribe',subscription:sub.toJSON()});if(!r||!r.ok)return toast("Abonnement refus\u00e9 par le serveur");SV('forge_push',{on:true,endpoint:sub.endpoint});toast('Notifications activ\u00e9es');render()}catch(e){toast("Impossible d'activer les notifications")}};
A.pushoff=async()=>{try{const reg=await navigator.serviceWorker.ready,sub=await reg.pushManager.getSubscription();if(sub){await pcall({action:'unsubscribe',endpoint:sub.endpoint});await sub.unsubscribe()}}catch(e){}SV('forge_push',{on:false});toast('Notifications d\u00e9sactiv\u00e9es');render()};
A.pushtest=async()=>{refTok();await new Promise(r=>setTimeout(r,300));const r=await pcall({action:'rest',seconds:8});toast(r&&r.ok?'Mets Forge en arri\u00e8re-plan : notification dans 8 secondes':'Test impossible pour le moment');pend=!!(r&&r.ok)};
function pushCard(){const p=LS('forge_push')||{};let b;
if(!user)b='<small>Connecte-toi pour activer les notifications.</small>';
else if(!pOK())b="<small>Ajoute Forge \u00e0 l'\u00e9cran d'accueil (Partager, puis Sur l'\u00e9cran d'accueil), ouvre-le depuis son ic\u00f4ne, puis reviens ici. Sur iPhone, il faut iOS 16.4 ou plus r\u00e9cent.</small>";
else if(p.on&&typeof Notification!=='undefined'&&Notification.permission==='granted')b=`<small>Activ\u00e9es. Quand tu quittes l'app pendant un repos, Forge t'envoie une notification \u00e0 la fin.</small>${B('Tester (8 secondes)','pushtest',null,'pri')}${B('D\u00e9sactiver','pushoff',null,'ghost')}`;
else b=`<small>Re\u00e7ois une notification quand ton repos se termine, m\u00eame si l'app est ferm\u00e9e ou l'\u00e9cran verrouill\u00e9.</small>${B('Activer les notifications','pushon',null,'pri')}`;
return `<div class=card><b>Notifications du chrono</b>${b}</div>`}
const rest6=rest;rest=function(s){refTok();rest6(s)};
document.addEventListener('visibilitychange',()=>{const p=LS('forge_push');if(!p||!p.on||!user||!tokC)return;
if(document.hidden){if(rt&&rEnd){const rem=Math.round((rEnd-Date.now())/1000);if(rem>=3&&rem<=290){pcall({action:'rest',seconds:rem},true);pend=true}}}
else if(pend){pend=false;pcall({action:'cancel'})}});
const mev6=mev;mev=function(){return mev6().replace('<div class=card><b>Chrono de repos</b>',pushCard()+'<div class=card><b>Chrono de repos</b>')};
setTimeout(refTok,1500);
render();
