const V='tjsp-shell-v7',M='tjsp-media-v1';
const SHELL=['./','index.html','manifest.webmanifest','provas.json','coment.json','edital2026.json','flashcards.json','icons/azul-192.png','icons/azul-512.png','icons/azul-apple.png','icons/azul-32.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('tjsp-shell-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  const font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(u.origin!==location.origin&&!font)return;
  if(font||/\/(c|pg|pdf|icons)\//.test(u.pathname)){
    e.respondWith(caches.match(r,{ignoreSearch:true}).then(h=>h||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const cl=res.clone();caches.open(M).then(c=>c.put(r,cl))}return res})));return}
  if(/firebase\.json$/.test(u.pathname))return;
  e.respondWith(fetch(r).then(res=>{if(res.ok){const cl=res.clone();caches.open(V).then(c=>c.put(r,cl))}return res})
    .catch(()=>caches.match(r,{ignoreSearch:true}).then(h=>h||(r.mode==='navigate'?caches.match('index.html'):Response.error()))));
});
