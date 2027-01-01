// Permite abrir la app sin internet.
// Lo propio (página y código) se pide siempre primero a la red: la copia solo se usa si no hay señal o tarda más de 4 s,
// así nadie se queda en una versión vieja. Los datos de Supabase no pasan por aquí: su copia la maneja app.js.
const C='gym-v1';
const FIJOS=['cdn.jsdelivr.net','raw.githubusercontent.com','fonts.googleapis.com','fonts.gstatic.com']; // no cambian: primero la copia
const raiz=new URL('./',self.location).href;
const clave=u=>{const x=new URL(u);if(x.href.split(/[?#]/)[0]===raiz||x.href.split(/[?#]/)[0]===raiz+'index.html')return raiz;if(x.pathname.endsWith('.html'))x.search='';x.hash='';return x.href};
const pedir=u=>fetch(u,{mode:'cors',credentials:'omit'});

// Una librería de jsdelivr trae otras dentro: se guardan todas.
async function libreria(c,u,vistos=new Set()){
 if(vistos.has(u))return;vistos.add(u);
 let r=await c.match(u);
 if(!r){r=await pedir(u);if(!r.ok)throw new Error(u);await c.put(u,r.clone())}
 const t=await r.text();
 for(const m of t.matchAll(/(?:from|import)\s*\(?["'](\/npm\/[^"']+)["']/g))await libreria(c,new URL(m[1],u).href,vistos);
}
// app.js y store.js van juntos: app.js nuevo solo se guarda cuando ya está guardado el store.js que pide.
async function guardar(c,k,r){
 if(k===raiz+'app.js'){
  const t=await r.clone().text();
  for(const m of t.matchAll(/from '\.\/([\w.?=-]+)'/g)){const u=raiz+m[1],s=await fetch(u,{cache:'no-cache'});if(!s.ok)throw new Error(u);
   const ts=await s.clone().text();for(const n of ts.matchAll(/from '(https:\/\/cdn\.jsdelivr\.net[^']+)'/g))await libreria(c,n[1]);
   await c.put(u,s)}
 }
 await c.put(k,r);
}
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil((async()=>{const c=await caches.open(C);
 for(const u of ['','app.js','manifest.json']){const r=await fetch(raiz+u,{cache:'no-cache'});if(!r.ok)throw new Error(u);await guardar(c,raiz+u,r)}})())});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('gym-')&&k!==C)await caches.delete(k);await self.clients.claim()})()));

let lenta=0; // última vez que la red no contestó a tiempo: por 20 s lo demás sale de la copia, sin sumar esperas
async function redPrimero(e){
 const c=await caches.open(C),k=clave(e.request.url);
 const red=fetch(e.request).then(r=>{if(r.ok&&!r.redirected){const copia=r.clone();e.waitUntil(guardar(c,k,copia).catch(()=>{}))}return r});
 e.waitUntil(red.then(()=>{lenta=0},()=>{}));
 const tope=new Promise(ok=>setTimeout(ok,Date.now()-lenta<20000?0:4000,null));
 let r=null;try{r=await Promise.race([red,tope])}catch(x){}
 if(r&&r.status<500)return r;
 const h=await c.match(k);if(!h)return red;
 if(r===null)lenta=Date.now();
 return h;
}
async function copiaPrimero(e){
 const c=await caches.open(C),u=e.request.url,h=await c.match(u);if(h)return h;
 const r=await pedir(u);if(r.ok)e.waitUntil(c.put(u,r.clone()).catch(()=>{}));return r;
}
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;const u=new URL(e.request.url);
 if(u.href.startsWith(raiz)){e.respondWith(redPrimero(e));return}
 if(FIJOS.includes(u.hostname))e.respondWith(copiaPrimero(e).catch(()=>fetch(e.request)));
});
// La app manda las fotos de las rutinas para tenerlas guardadas antes de quedarse sin señal.
self.addEventListener('message',e=>{if(!e.data||!Array.isArray(e.data.fotos))return;e.waitUntil((async()=>{const c=await caches.open(C);
 for(const u of e.data.fotos){try{if(await c.match(u))continue;const r=await pedir(u);if(r.ok)await c.put(u,r)}catch(x){return}}})())});
