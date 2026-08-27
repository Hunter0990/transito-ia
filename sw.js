self.addEventListener('install', (e) => {
  console.log('Tránsito IA Instalada');
});

self.addEventListener('fetch', (e) => {
  e.respondWith(fetch(e.request));
});
