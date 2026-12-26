// internetsiz açılış: sayfa önce internetten, olmazsa saklanan kopyadan gelir
const DEPO='samata-2',DOSYA=['./','samata3.webmanifest','gizlilik.html','simge4-48.png','simge4-180.png','simge4-192.png','simge4-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(DEPO).then(c=>Promise.all(DOSYA.map(d=>c.add(new Request(d,{cache:'reload'})).catch(()=>{})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('samata-')&&x!==DEPO).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!==location.origin||u.pathname.endsWith('surum.txt'))return;
 if(e.request.mode=='navigate'){const ad=u.pathname.endsWith('gizlilik.html')?'gizlilik.html':'./';
  e.respondWith((async()=>{const c=await caches.open(DEPO),ag=fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(ad,r.clone());return r}),es=await c.match(ad);
   if(!es)return ag;e.waitUntil(ag.catch(()=>{}));return Promise.race([ag.catch(()=>es),new Promise(o=>setTimeout(()=>o(es),4000))])})());return}
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(m=>m||fetch(e.request)))});
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(x){}
 e.waitUntil(self.registration.showNotification(d.baslik||'Şamata',{body:d.metin||'',icon:'simge4-192.png',badge:'simge4-48.png',tag:d.tur||'samata',renotify:true,data:{url:d.url||'./'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=(e.notification.data&&e.notification.data.url)||'./';
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs)if('focus'in c)return c.focus();return self.clients.openWindow(u)}))});
