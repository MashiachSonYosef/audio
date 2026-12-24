// the page itself, with no signal: the newest one when it answers, else the one kept. The chapters are kept by the page's own button.
const K="fh-audio-page-v1";
self.addEventListener("install",(e)=>{self.skipWaiting();e.waitUntil(caches.open(K).then((c)=>c.addAll(["./","index.json"])))});
self.addEventListener("activate",(e)=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",(e)=>{const u=new URL(e.request.url),p=u.pathname;if(e.request.method!=="GET"||u.origin!==location.origin||!(p.endsWith("/")||p.endsWith("index.json")))return;
 e.respondWith(fetch(e.request).then((r)=>{if(r.ok){const c=r.clone();caches.open(K).then((k)=>k.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
