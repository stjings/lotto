const CACHE='lotto-simple-shell-v1';
const ROOT=new URL('./',self.location.href);
const assetNames=['manifest.webmanifest','icon-192.svg','icon-512.svg'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(['./',...assetNames].map(p=>new Request(new URL(p,ROOT),{cache:'reload'})));await self.skipWaiting();})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('lotto-simple-shell-')&&k!==CACHE)await caches.delete(k);await self.clients.claim();})()));
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url);
 if(e.request.method!=='GET'||url.origin!==ROOT.origin||!url.pathname.startsWith(ROOT.pathname))return;
 if(e.request.mode==='navigate'&&(url.pathname===ROOT.pathname||url.pathname===ROOT.pathname+'index.html')){
  e.respondWith((async()=>{const cache=await caches.open(CACHE);try{const res=await fetch(e.request);if(res.ok)try{await cache.put(ROOT.href,res.clone());}catch{}return res;}catch{const stored=await cache.match(ROOT.href);return stored||new Response('오프라인입니다. 연결 후 다시 시도해 주세요.',{status:503});}})());return;
 }
 if(assetNames.some(x=>url.pathname===ROOT.pathname+x))e.respondWith(fetch(e.request).catch(async()=>await caches.match(e.request)||Response.error()));
});