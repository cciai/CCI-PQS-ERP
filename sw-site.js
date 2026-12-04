/* CCI Site service worker - makes the app installable. Always loads fresh from the network; nothing is cached. */
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => { /* network passthrough */ });
