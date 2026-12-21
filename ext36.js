'use strict';
/* ---- v41 : démarrage rapide (affichage immédiat depuis le cache local, synchronisation en arrière-plan) ---- */
let BOOT36=true;
let lh36=loadHist,cp36=cPull;
function fresh36(){try{if(!['home','progs','prog','me'].includes(view))return;const a=document.activeElement;if(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))return;render()}catch(e){}}
function save36(){try{if(user&&Array.isArray(hist))SV('forge_hc',{u:user.id,h:hist})}catch(e){}}
loadHist=async function(){const b=BOOT36;BOOT36=false;
if(b&&user){const c=LS('forge_hc');if(c&&c.u===user.id&&Array.isArray(c.h)&&c.h.length){hist=c.h;lh36().then(()=>{save36();fresh36()}).catch(()=>{});return}}
await lh36();save36()};
cPull=function(){if(BOOT36){Promise.resolve(cp36()).then(fresh36).catch(()=>{});return Promise.resolve()}return cp36()};
const mev36=mev;mev=function(){return mev36().replace(/Forge v\d+/,'Forge v41')};
