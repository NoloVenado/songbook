self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
e.respondWith(fetch(r,r.url.startsWith(self.location.origin)?{cache:'no-cache'}:{}).then(x=>{const c=x.clone();caches.open('sb1').then(k=>k.put(r,c));return x}).catch(()=>caches.match(r,{ignoreSearch:true})))});
