const CACHE='abu-hamoudi-minimalist-street-assets-v5';
const IMAGE_COUNTS={
  burgers:13,
  sandwiches:9,
  rizo:6,
  'snack-plates':12,
  grills:15,
  shawarma:13,
  pastries:10,
  falafel:6,
  pizza:10,
  breakfast:8,
  soups:4,
  crispy:13,
  'hot-appetizers':12,
  'cold-appetizers':13,
  oriental:15,
  salads:10,
  pasta:4
};
const MENU_IMAGES=Object.entries(IMAGE_COUNTS).flatMap(([category,count])=>
  Array.from({length:count},(_,index)=>`./assets/menu-items/${category}-${String(index).padStart(2,'0')}.webp`)
);
const APP=['./','./index.html','./menu.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./assets/logo.png','./assets/hero-food.jpg',...MENU_IMAGES];

self.addEventListener('install',event=>{
  event.waitUntil(
    caches.open(CACHE)
      .then(cache=>Promise.allSettled(APP.map(url=>cache.add(url))))
      .then(()=>self.skipWaiting())
  );
});

self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});

self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return;
  event.respondWith(
    caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{
      const copy=response.clone();
      caches.open(CACHE).then(cache=>cache.put(event.request,copy)).catch(()=>{});
      return response;
    }).catch(()=>caches.match('./menu.html')))
  );
});
