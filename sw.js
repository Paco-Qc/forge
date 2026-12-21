const C='forge-v41',CDN='forge-cdn';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','style.css?v=41','ext.css?v=41','ext2.css?v=41','ext3.css?v=41','app.js?v=41','ext.js?v=41','ext2.js?v=41','ext3.js?v=41','ext4.js?v=41','ext5.js?v=41','ext6.js?v=41','ext7.js?v=41','ext8.js?v=41','ext9.js?v=41','ext10.js?v=41','ext11.js?v=41','ext12.js?v=41','ext13.js?v=41','ext14.js?v=41','ext15.js?v=41','ext16.js?v=41','ext17.js?v=41','ext18.js?v=41','ext19.js?v=41','ext20.js?v=41','ext21.js?v=41','ext22.js?v=41','ext23.js?v=41','ext24.js?v=41','ext25.js?v=41','ext26.js?v=41','ext27.js?v=41','ext28.js?v=41','ext29.js?v=41','ext30.js?v=41','ext31.js?v=41','ext32.js?v=41','ext33.js?v=41','ext34.js?v=41','ext35.js?v=41','ext36.js?v=41','logo.svg','manifest.json'])));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!=='forge-img'&&x!==CDN).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
if(u.origin!==self.location.origin){
if(r.destination==='image'&&/\.wikimedia\.org$/.test(u.hostname)){e.respondWith(caches.match(r).then(h=>h||fetch(r).then(x=>{const y=x.clone();caches.open('forge-img').then(c=>c.put(r,y));return x}).catch(()=>Response.error())));return}
if(u.hostname==='cdn.jsdelivr.net'&&r.destination==='script'){e.respondWith(caches.open(CDN).then(c=>c.match(r).then(h=>{const n=fetch(r).then(x=>{c.put(r,x.clone());return x}).catch(()=>h);return h||n.then(x=>x||Response.error())})));return}
return}
const nav=r.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('/index.html');
if(nav){e.respondWith(Promise.race([fetch(r),new Promise((_,j)=>setTimeout(j,3000))]).then(x=>{const y=x.clone();caches.open(C).then(c=>c.put(r,y));return x}).catch(()=>caches.match(r,{ignoreSearch:true}).then(h=>h||caches.match('index.html'))));return}
e.respondWith(caches.match(r).then(h=>h||fetch(r).then(x=>{const y=x.clone();caches.open(C).then(c=>c.put(r,y));return x}).catch(()=>caches.match(r,{ignoreSearch:true}))))});
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(x){}e.waitUntil(self.registration.showNotification(d.title||'Forge',{body:d.body||'',tag:'forge-rest',renotify:true}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if('focus' in c)return c.focus()}return clients.openWindow('./')}))});
