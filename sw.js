self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).catch(() => new Response('<meta charset="utf-8"><p style="font-family:sans-serif;padding:24px">인터넷 연결을 확인해 주세요.</p>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
  }
});
