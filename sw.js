// Retire the older cache-first entry page for existing installs only.
// The current site does not register a worker. No cache or player data is deleted.
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 if(self.registration.scope===new URL('./',self.location.href).href){
  await self.clients.claim()
  await self.registration.unregister()
 }
})()))
