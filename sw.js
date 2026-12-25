// Only static files in this project's directory are eligible. Never handle a POST,
// a message API, the admin site, or requests from other GitHub Pages projects.
const scope = self.registration.scope;
const prefix = "tsukumo-table-cp33-static-";
const version = "172";
const cacheName = prefix + version;
const core = ["", "app.js?v="+version, "style.css?v="+version,"measure.js?v="+version];
const allowed = new Set(["assets/game-missing-room.webp","assets/thumb-detective-cover-d67ee0f6e9.webp","assets/game-game-desktop-pet-d8d0ad9593.webp","assets/game-game-fishing-568d20355b.webp","assets/game-game-rowing-04cf5c37c4.webp","assets/game-game-ryocube-1658192570.webp","assets/thumb-glass-bird-30a7ebc2a4.webp","assets/game-live-art-9563e95209.webp","assets/detail-live-back-6c966fe401.webp","assets/detail-live-front-e6abe1a269.webp","assets/thumb-live-front-8b5b8793cf.webp","assets/detail-not-friends-e182a19866.webp","assets/thumb-not-friends-b6482a416a.webp","assets/detail-pass-1-0af9bdaf67.webp","assets/detail-pass-2-9bdb96fe18.webp","assets/detail-pins-fcc802ce7b.webp","assets/detail-postcard-cos-1-f5b72bb5b0.webp","assets/thumb-postcard-cos-1-307552ba13.webp","assets/detail-postcard-cos-2-6e4adbf722.webp","assets/thumb-postcard-cos-2-dbbfa263c6.webp","assets/detail-postcard-cos-extra-1-a212da5890.webp","assets/detail-postcard-cos-extra-2-a098fa705e.webp","assets/detail-postcard-cos-extra-3-f0e7cf84fe.webp","assets/detail-postcard-lanlan-ducks-e6f9a9e31e.webp","assets/thumb-postcard-lanlan-ducks-6cc91560d8.webp","assets/detail-postcard-lanlan-orange-8ef02dd918.webp","assets/thumb-postcard-lanlan-orange-ae3bd838ca.webp","assets/detail-postcard-night-1c7ab3484a.webp","assets/thumb-postcard-night-e94810c643.webp","assets/detail-postcard-yuchuan-holiday-646cc88675.webp","assets/thumb-postcard-yuchuan-holiday-6193678d6e.webp","assets/detail-postcard-yuchuan-snow-c417488478.webp","assets/thumb-postcard-yuchuan-snow-10868955a7.webp","assets/thumb-shiryo-stickers-5c1e353474.webp","assets/thumb-zool-cover-d7fd3ea4cf.webp","assets/page-zool-preview-1-61e51adaed.webp","assets/page-zool-preview-2-b6b9e76d0f.webp","assets/page-zool-preview-3-1213b40f6c.webp","assets/page-zool-preview-4-8711a6a102.webp","assets/mask-stamp-1-c92b77128d.webp","assets/mask-stamp-2-b0478f4855.webp","assets/home-booth-characters-526187bfd4.webp","assets/large-booth-characters-142d9d48d2.webp","assets/shiryo-stickers.webp","assets/detective-cover.webp","assets/zool-cover.webp","assets/glass-bird.webp","assets/oswald-latin.woff2","assets/cover-kuaile.ttf"]);
function asset(url){
  return url.startsWith(scope) && allowed.has(url.slice(scope.length));
}
self.addEventListener("install",event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(cacheName);
    const files=await Promise.all(core.map(async path=>{
      const response=await fetch(scope+path,{cache:"force-cache",credentials:"omit"});
      if(!response.ok||response.redirected)throw Error("Missing static file");
      return response;
    }));
    const matches=async response=>{
      if(!response.ok||response.redirected)return false;
      const html=await response.clone().text();
      return core.slice(1).every(path=>html.includes(path));
    };
    // Visitors can arrive via a new QR query while the canonical URL still
    // has an older document in the HTTP cache. Only revalidate on mismatch.
    if(!await matches(files[0])){
      files[0]=await fetch(scope,{cache:"reload",credentials:"omit"});
      if(!await matches(files[0]))throw Error("Version mismatch");
    }
    await Promise.all(files.map((file,i)=>cache.put(scope+core[i],file)));
  })());
});
self.addEventListener("activate",event=>{
  event.waitUntil((async()=>{
    const keys=(await caches.keys()).filter(k=>k.startsWith(prefix)&&k!==cacheName);
    for(const key of keys.slice(0,-1))await caches.delete(key);
    await self.clients.claim();
  })());
});
// Pick up images loaded before activation only from the browser's HTTP cache.
self.addEventListener("message",event=>{
  const data=event.data;
  if(data?.type!=="warm"||!Array.isArray(data.paths))return;
  event.waitUntil((async()=>{
    const cache=await caches.open(cacheName);
    for(const path of new Set(data.paths.slice(0,60))){
      const url=new URL(path,scope).href;
      if(!asset(url)||await cache.match(url))continue;
      try{
        const response=await fetch(url,{mode:"same-origin",cache:"only-if-cached",credentials:"omit"});
        if(response.ok&&!response.redirected)await cache.put(url,response);
      }catch{}
    }
  })());
});
async function page(request){
  try{
    const response=await fetch(request);
    if(response.status<500)return response;
  }catch{}
  const original=await (await caches.open(cacheName)).match(scope);
  if(!original)return Response.error();
  const html=(await original.text()).replace("<body>",'<body><div role="status" style="background:#281a40;color:white;text-align:center;font-size:.875rem;padding:.4em">当前使用离线副本，展品信息请以现场为准</div>');
  return new Response(html,{headers:{"Content-Type":"text/html;charset=utf-8","Cache-Control":"no-store"}});
}
async function cached(request,event){
  let cache;
  try{
    cache=await caches.open(cacheName);
    const hit=await cache.match(request);
    if(hit)return hit;
  }catch{}
  const response=await fetch(request);
  if(cache&&response.ok&&response.status===200&&!response.redirected){
    event.waitUntil(cache.put(request,response.clone()).catch(()=>{}));
  }
  return response;
}
self.addEventListener("fetch",event=>{
  const req=event.request;
  if(req.method!=="GET"||!req.url.startsWith(scope))return;
  const relative=req.url.slice(scope.length);
  if(req.mode==="navigate"&&["","index.html"].includes(relative.split("?")[0])){
    event.respondWith(page(req));
  }else if(core.slice(1).includes(relative)||relative==="recital.js?v="+version||asset(req.url)){
    event.respondWith(cached(req,event));
  }
});
