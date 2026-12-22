// Приложение целиком лежит в кэше телефона и открывается без интернета. Запросы к серверу друзей (Supabase) не трогаем.
const CACHE = 'sessiya-679e9539b5', FILES = ["./", "manifest.webmanifest", "icon-180.png", "icon-192.png", "fonts/0961bae2e6.woff2", "fonts/0a932ced30.woff2", "fonts/136caeb9c1.woff2", "fonts/36f8f2e78f.woff2", "fonts/37e64138cf.woff2", "fonts/3dad28a981.woff2", "fonts/408d3ad735.woff2", "fonts/4201993091.woff2", "fonts/4230ff7b3d.woff2", "fonts/4f21fb9b33.woff2", "fonts/51709cec0d.woff2", "fonts/562a5c5ef8.woff2", "fonts/6f160f9591.woff2", "fonts/86ad3435b2.woff2", "fonts/9823b29d2a.woff2", "fonts/9ae50d302d.woff2", "fonts/9b59fd250b.woff2", "fonts/a2311cc3d3.woff2", "fonts/b13b4422c5.woff2", "fonts/b2e9e44d0c.woff2", "fonts/c8ed4e8165.woff2", "fonts/cb504d5f33.woff2", "fonts/ccdeea157a.woff2", "fonts/f00cccc40e.woff2", "fonts/f2784e0246.woff2", "fonts/f64780c724.woff2", "fonts/f7b5c4e569.woff2"];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'}))))));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(ks => Promise.all(ks.filter(k => k.startsWith('sessiya-') && k !== CACHE).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));
self.addEventListener('message', e => { if (e.data === 'update') self.skipWaiting(); });
// нажатие на системное уведомление открывает приложение
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(self.clients.matchAll({type: 'window', includeUncontrolled: true}).then(cs => cs.length ? cs[0].focus() : self.clients.openWindow('./'))); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  const key = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(caches.open(CACHE).then(c => c.match(key, {ignoreSearch: true})).then(r => r || fetch(e.request)));
});
