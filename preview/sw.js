// © 2026 Ahmed El-Ghamry. All rights reserved.
const V="hudaprev-v151";const FILES=["./","./index.html","./manifest.json","./icon-c-192.png","./icon-c-512.png","./icon-c-maskable-192.png","./icon-c-maskable-512.png","./logo.svg","./apple-touch-icon-c.png","./bg/kaaba.jpg","./bg/nabawi.jpg","./bg/dome2.jpg","./bg/dome3.jpg","./bg/lantern.jpg","./bg/minbar.jpg","./bg/mosque.jpg","./bg/zayed.jpg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k.startsWith("hudaprev-")).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// الشبكة أولاً (لتصل التحديثات تلقائيًا) ثم النسخة المحفوظة عند عدم وجود إنترنت
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;if(!e.request.url.startsWith(self.location.origin))return;if(e.request.url.includes("?u="))return;
 e.respondWith((e.request.mode==="navigate"?fetch(e.request.url.split("#")[0],{cache:"no-store"}):fetch(e.request)).then(r=>{const cp=r.clone();caches.open(V).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(m=>m||caches.match("./index.html"))))});
