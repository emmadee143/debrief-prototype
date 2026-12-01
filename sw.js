const CACHE='debrief-pwa-v4-onboarding';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon.svg','./icon-maskable.svg','./styles.css','./aura.css','./typography.css','./edge-layout.css','./scroll.css','./editorial.css','./person-flow.css','./profile-details.css','./calendar-view.css','./availability.css','./recap-flow.css','./schedule-flow.css','./voice-input.css','./launch.css','./flow-fit.css','./iphone-shell.css','./onboarding.css','./app.js'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||new URL(event.request.url).origin!==self.location.origin)return;
 event.respondWith(fetch(event.request).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy))}return response}).catch(()=>caches.match(event.request,{ignoreSearch:true}).then(cached=>cached||(event.request.mode==='navigate'?caches.match('./index.html'):undefined))));
});
