self.addEventListener('install', e => {
  e.waitUntil(
    caches.open('insulin-app').then(cache => {
      return cache.addAll(['index.html']);
    })
  );
});
