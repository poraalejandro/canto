/* Estudio de canto: aísla la página (para usar varios núcleos) y guarda la app y sus librerías para usarla sin conexión */
const C='canto-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const iso=r=>{if(!r||r.status===0)return r;const h=new Headers(r.headers);h.set('Cross-Origin-Opener-Policy','same-origin');h.set('Cross-Origin-Embedder-Policy','credentialless');h.set('Cross-Origin-Resource-Policy','cross-origin');return new Response(r.body,{status:r.status,statusText:r.statusText,headers:h})};
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url),same=u.origin===location.origin,cdn=u.hostname==='cdn.jsdelivr.net';
 if(!same&&!cdn)return;
 e.respondWith((async()=>{
  const c=await caches.open(C);
  if(same&&(r.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('.html')||u.pathname.endsWith('sw.js'))){
   try{const n=await fetch(r);if(n.ok)c.put(r,n.clone());return iso(n)}
   catch(err){const h=await c.match(r,{ignoreSearch:true});if(h)return iso(h);throw err}
  }
  const h=await c.match(r);if(h)return iso(h);
  const n=await fetch(r);if(n.ok)c.put(r,n.clone());return iso(n);
 })());
});
