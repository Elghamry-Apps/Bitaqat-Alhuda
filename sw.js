// © 2026 Ahmed El-Ghamry. All rights reserved.
const V="huda-v224";const FILES=["./","./index.html","./manifest.json","./icon-c-192.png","./icon-c-512.png","./icon-c-maskable-192.png","./icon-c-maskable-512.png","./logo.svg","./apple-touch-icon-c.png","./bg/kaaba.jpg","./bg/nabawi.jpg","./bg/dome2.jpg","./bg/dome3.jpg","./bg/lantern.jpg","./bg/minbar.jpg","./bg/mosque.jpg","./bg/zayed.jpg","./quran.json"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!=="huda-audio"&&k!=="huda-ml").map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// الشبكة أولاً (لتصل التحديثات تلقائيًا) ثم النسخة المحفوظة عند عدم وجود إنترنت
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;if(!e.request.url.startsWith(self.location.origin))return;if(e.request.url.includes("?u="))return;
 if(e.request.url.includes("/ml/")){e.respondWith(caches.open("huda-ml").then(c=>c.match(e.request).then(m=>m||fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}))));return}
 e.respondWith((e.request.mode==="navigate"?fetch(e.request.url.split("#")[0],{cache:"no-store"}):fetch(e.request)).then(r=>{const cp=r.clone();caches.open(V).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(m=>m||caches.match("./index.html"))))});
