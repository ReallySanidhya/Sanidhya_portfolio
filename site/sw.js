// Retire the old Gatsby worker when a previous visitor opens the portfolio.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  await self.clients.claim();
  await self.registration.unregister();
  for (const client of await self.clients.matchAll({type: 'window'})) {
    const url = new URL(client.url);
    if (url.origin === self.location.origin && url.pathname === '/') {
      await client.navigate(client.url);
    }
  }
})()));
