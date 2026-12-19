const prefix='tingya-neccs:'+self.registration.scope+':';
const cacheName=prefix+'v1';
const assets=['./','./index.html','./style.css','./app.js','./bank.js','./audio.js','./mentor.js','./manifest.webmanifest',...['mark.svg','180.png','192.png','512.png','campus.webp','tools.webp','listen0.mp3','listen1.mp3','listen2.mp3','listen3.mp3'].map(x=>'./assets/'+x)];
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(assets.map(a=>new Request(a,{cache:'reload',credentials:'same-origin'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(list=>Promise.all(list.filter(k=>k.startsWith(prefix)&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const req=e.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==location.origin||url.search||!assets.some(a=>new URL(a,self.registration.scope).pathname===url.pathname))return;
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
