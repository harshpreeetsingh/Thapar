const version='thapar-1.0.1'
const files=['./','./index.html','./site.webmanifest','./thapar.png']
self.addEventListener('install',event=>event.waitUntil(caches.open(version).then(cache=>cache.addAll(files)).then(()=>self.skipWaiting())))
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(names=>Promise.all(names.filter(n=>n.startsWith('thapar-')&&n!==version).map(n=>caches.delete(n)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url)
 if(event.request.method!=='GET'||!files.some(f=>new URL(f,self.registration.scope).href===url.origin+url.pathname))return
 event.respondWith((async()=>{
 const cache=await caches.open(version)
 try{
 const r=await fetch(event.request)
 if(r.ok)await cache.put(url.origin+url.pathname,r.clone())
 return r
 }catch{return await cache.match(url.origin+url.pathname)||Response.error()}
 })())
})
