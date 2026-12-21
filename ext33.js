'use strict';
/* ---- v39 : notifications du chrono fiables (état réel, réparation, tests, bip et secours local) ---- */
const st33=document.createElement('style');st33.textContent=`.ps33{margin:10px 0 2px;font-size:13px;line-height:1.35;padding:10px 12px;border-radius:12px;background:#12121a}.ps33.ok{border-left:3px solid #8be3a0}.ps33.lt{border-left:3px solid #ffb347}`;document.head.appendChild(st33);
let PS33=null,PSAT33=0,AC33=null;
async function pstate33(){if(!pOK())return 'unsupported';if(Notification.permission==='denied')return 'denied';if(Notification.permission!=='granted')return 'none';try{const reg=await navigator.serviceWorker.ready,sub=await reg.pushManager.getSubscription();return sub?'ok':'none'}catch(e){return 'none'}}
function chk33(){if(Date.now()-PSAT33<4000)return;PSAT33=Date.now();pstate33().then(s=>{if(s!==PS33){PS33=s;if(view=='me')render()}})}
async function sync33(force){if(!user||!pOK()||Notification.permission!=='granted')return false;
try{const sess=await SB.auth.getSession();tokC=(sess.data&&sess.data.session)?sess.data.session.access_token:'';if(!tokC)return false;
const k=await pcall({action:'key'});if(!k||!k.publicKey)return false;
const reg=await navigator.serviceWorker.ready;let sub=await reg.pushManager.getSubscription();
if(sub&&force){try{await pcall({action:'unsubscribe',endpoint:sub.endpoint});await sub.unsubscribe()}catch(e){}sub=null}
if(!sub)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:u8(k.publicKey)});
const r=await pcall({action:'subscribe',subscription:sub.toJSON()});if(!r||!r.ok)return false;
SV('forge_push',{on:true,endpoint:sub.endpoint});PS33='ok';return true}catch(e){return false}}
A.pushfix=async()=>{if(!user)return toast('Connecte-toi pour activer les notifications');if(!pOK())return toast("Ouvre Forge depuis l'icône de l'écran d'accueil");
if(Notification.permission!=='granted'){const p=await Notification.requestPermission();if(p!=='granted')return toast('Autorise les notifications dans Réglages, Notifications, Forge')}
const ok=await sync33(true);toast(ok?'Abonnement réparé : fais le test serveur':"Réparation impossible pour l'instant");PSAT33=0;render()};
A.pushlocal=async()=>{if(!pOK())return toast("Ouvre Forge depuis l'icône de l'écran d'accueil");
if(Notification.permission!=='granted'){const p=await Notification.requestPermission();if(p!=='granted')return toast('Autorise les notifications dans Réglages')}
try{const reg=await navigator.serviceWorker.ready;await reg.showNotification('Forge',{body:'Test local : les notifications s’affichent sur cet appareil.',tag:'forge-test'});toast('Notification locale envoyée')}catch(e){toast("Impossible d'afficher la notification")}};
const pushCard33=pushCard;pushCard=function(){let h=pushCard33();if(!user||!pOK())return h;chk33();
const st=PS33,msg={ok:['ok',"Abonnement actif sur cet appareil. Le test serveur doit afficher une notification en arrière-plan."],none:['lt',"Aucun abonnement sur cet appareil. Touche « Réparer l'abonnement »."],denied:['lt','Notifications bloquées. Ouvre Réglages, Notifications, Forge, puis autorise-les.']}[st];
const box=msg?`<div class='ps33 ${msg[0]}'>${esc(msg[1])}</div>`:'';
const btns=B('Test local (immédiat)','pushlocal',null,'ghost')+(st=='ok'?'':'')+B("Réparer l'abonnement",'pushfix',null,'ghost');
return h.replace(/<\/div>$/,box+btns+'</div>')};
setTimeout(()=>{if(user&&LS('forge_push')&&LS('forge_push').on)sync33(false)},4000);
/* ---- alarme : bip + secours local ---- */
document.addEventListener('pointerdown',()=>{try{if(!AC33&&(window.AudioContext||window.webkitAudioContext))AC33=new (window.AudioContext||window.webkitAudioContext)();if(AC33&&AC33.state==='suspended')AC33.resume()}catch(e){}},{passive:true});
function beep33(){try{if(!AC33)return 0;let n=0;[0,0.28,0.56].forEach(d=>{const o=AC33.createOscillator(),g=AC33.createGain();o.type='sine';o.frequency.value=880;g.gain.value=0.15;o.connect(g);g.connect(AC33.destination);o.start(AC33.currentTime+d);o.stop(AC33.currentTime+d+0.18);n++});return n}catch(e){return 0}}
function localNote33(){try{if(typeof Notification!=='undefined'&&Notification.permission==='granted'&&document.hidden&&navigator.serviceWorker)navigator.serviceWorker.ready.then(r=>r.showNotification('Repos terminé',{body:'Prochaine série !',tag:'forge-rest',renotify:true}))}catch(e){}}
const toast33=toast;toast=function(m){if(m==='Repos terminé'){beep33();localNote33()}return toast33(m)};
const mev33=mev;mev=function(){return mev33().replace(/Forge v\d+/,'Forge v39')};
render();
