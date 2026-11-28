const CACHE='dernotifica-github-v16';const SHELL=['./','./index.html','./campo.html','./cco.html','./app.js?v=16','./documents.js?v=16','./location.js?v=16','./source-qr.png','./apple-touch-icon.png','./apple-touch-icon.png?v=16','./app.css?v=16','./cco.css?v=16','./accessibility.css?v=16','./config.js','./logo-der.jpg','./icon-192.png','./icon-512.png','./manifest.webmanifest','./cco.webmanifest','./vendor/pdf-lib.min.js','./vendor/exceljs.min.js'];self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('dernotifica-github-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));self.addEventListener('message',e=>{if(e.data?.type==='OFFLINE_STATUS'&&e.ports[0])e.waitUntil(caches.open(CACHE).then(async c=>e.ports[0].postMessage({ready:(await Promise.all(SHELL.map(k=>c.match(k)))).every(Boolean),version:CACHE})))});self.addEventListener('fetch',e=>{const url=new URL(e.request.url);if(e.request.method!=='GET'||url.origin!==location.origin||!url.pathname.startsWith(new URL('./',location.href).pathname))return;const staticAsset=/\.(?:js|css|png|jpg|jpeg|svg|woff2?)$/.test(url.pathname)&&!url.pathname.endsWith('/sw.js');e.respondWith((staticAsset?caches.match(e.request).then(cached=>cached||fetch(e.request)):fetch(e.request,{cache:'no-cache'})).then(r=>{if(r.ok){const clone=r.clone();caches.open(CACHE).then(c=>c.put(e.request,clone))}return r}).catch(async()=>{const r=await caches.match(e.request);return r?new Response(r.body,{status:200,headers:r.headers}):Response.error()}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const url=e.notification.data?.url||new URL('./',location.href).href;e.waitUntil(self.clients.openWindow(url))});









