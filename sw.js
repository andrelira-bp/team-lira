// L Body — service worker
// Estratégia: abre na hora com o que está salvo (rápido) e atualiza em segundo plano; sem internet, usa o que está salvo.
const CACHE_NAME = 'l-body-v113';
const CORE = [
  './',
  'index.html',
  'translations.js',
  'treinos.js',
  'nav.js',
  'extras.js',
  'painelaluno.js',
  'guia-fotos.jpg',
  'ficha.js',
  'i18n-extra.js',
  'manifest.json',
  'icon-192.png',
  'icon-512.png',
  'logo-lbody.png',
  'selo-lira.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => Promise.all(CORE.map(u => fetch(new Request(u, { cache: 'reload' })).then(r => r.ok && cache.put(u, r)).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // Firebase e outros: direto da rede
  // Abre na hora com o que está salvo e atualiza em segundo plano; a versão nova vale na próxima abertura.
  event.respondWith(caches.match(req).then(cached => {
    const net = fetch(req).then(res => {
      if (res && res.ok) { const copy = res.clone(); caches.open(CACHE_NAME).then(c => c.put(req, copy)).catch(() => {}); }
      return res;
    }).catch(() => cached || caches.match('index.html'));
    if (cached) { event.waitUntil(net.catch(() => {})); return cached; }
    return net;
  }));
});

// Toque na notificação (vencimento): abre o app
self.addEventListener('notificationclick', function(e){
  e.notification.close();
  var url = (e.notification.data && e.notification.data.url) || './';
  var go = null; try { go = new URL(url, self.location.href).searchParams.get('go'); } catch (x) {}
  e.waitUntil(self.clients.matchAll({type:'window', includeUncontrolled:true}).then(function(cs){
    for (var i=0;i<cs.length;i++){ if ('focus' in cs[i]) { if (go) cs[i].postMessage({ type: 'go', go: go }); return cs[i].focus(); } }
    return self.clients.openWindow(url);
  }));
});

// Push (Firebase Cloud Messaging): mostra o aviso mesmo com o app fechado
self.addEventListener('push', function(e){
  var p = {};
  try { p = e.data ? e.data.json() : {}; } catch (x) { try { p = { data: { title: 'L Body', body: e.data.text() } }; } catch (y) {} }
  var d = p.data || (p.notification ? { title: p.notification.title, body: p.notification.body } : {});
  var tag = d.tag || 'lb';
  // descanso: se o próprio app já avisou (notificação "rest" na tela), só substitui, sem vibrar de novo
  var prev = d.kind === 'rest' ? self.registration.getNotifications({ tag: tag }) : Promise.resolve([]);
  e.waitUntil(prev.then(function(list){
    return self.registration.showNotification(d.title || 'L Body', {
      body: d.body || '', icon: 'icon-192.png', badge: 'icon-192.png', tag: tag, renotify: !(list && list.length), data: { url: d.url || './' },
      vibrate: d.kind === 'rest' ? [500, 200, 500, 200, 500] : undefined
    });
  }));
});
