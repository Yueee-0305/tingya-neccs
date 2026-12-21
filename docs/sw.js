const prefix='tingya-neccs:'+self.registration.scope+':';
const cacheName=prefix+'v2';
const assets=['./','./index.html','./style.css?rev=2','./app.js?rev=2','./c-data.js','./c-papers.js','./bank.js','./audio.js','./mentor.js','./manifest.webmanifest',...['mark.svg','180.png','192.png','512.png','campus.webp','tools.webp','listen0.mp3','listen1.mp3','listen2.mp3','listen3.mp3'].map(x=>'./assets/'+x)];
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(assets.map(a=>new Request(a,{cache:'reload',credentials:'same-origin'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(list=>Promise.all(list.filter(k=>k.startsWith(prefix)&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const req=e.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==location.origin)return;
 // Cache only paper parts opened in this installation, never foreign assets.
 const rel=req.url.startsWith(self.registration.scope)?req.url.slice(self.registration.scope.length):'';
 if(/^papers\/(?:1[5-9]|20)[pf]-[0-7]\.webp$/.test(rel)){
   e.respondWith((async()=>{
     const cache=await caches.open(cacheName), hit=await cache.match(req.url);
     if(hit)return hit;
     const response=await fetch(req);
     if(response.ok&&response.headers.get('content-type')?.startsWith('image/')){
       try{await cache.put(req.url,response.clone())}catch{}
     }
     return response;
   })());
   return;
 }
 if(!assets.some(a=>new URL(a,self.registration.scope).href===req.url))return;
 e.respondWith((async()=>{
 const found=await (await caches.open(cacheName)).match(req.url);
 if(!found)return fetch(req);
 if(req.headers.has('Range')&&url.pathname.endsWith('.mp3')){
 const m=/^bytes=(\d+)-(\d*)$/.exec(req.headers.get('Range'));if(!m)return fetch(req);
 const data=await found.arrayBuffer(),n=data.byteLength,start=+m[1],end=m[2]?Math.min(+m[2],n-1):n-1;
 if(start>end)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+n}});
 return new Response(data.slice(start,end+1),{status:206,headers:{'Content-Type':'audio/mpeg','Content-Length':String(end-start+1),'Content-Range':'bytes '+start+'-'+end+'/'+n,'Accept-Ranges':'bytes'}})}
 if(req.mode==='navigate'){try{return await fetch(req)}catch{return found}}
 return found})());
});
