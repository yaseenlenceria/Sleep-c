
const CACHE_NAME = 'sleepcycle-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/style.css',
  '/script.js',
  '/terms.html',
  '/privacy.html',
  '/contact.html',
  '/404.html',
  '/site.webmanifest',
  '/attached_assets/favicon_1756129761225.png',
  '/attached_assets/logo-sleepcyclecalculator1_1756129755862.jpg',
  'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Playfair+Display:wght@400;500;600;700;800;900&display=swap'
];

// Install event - cache resources
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
  );
});

// Fetch event - serve cached content when offline
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Return cached version or fetch from network
        if (response) {
          return response;
        }
        return fetch(event.request);
      }
    )
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            console.log('Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// Background sync for offline calculations
self.addEventListener('sync', event => {
  if (event.tag === 'background-sync') {
    console.log('Background sync triggered');
  }
});

// Push notification support (for future features)
self.addEventListener('push', event => {
  const options = {
    body: event.data ? event.data.text() : 'Sleep reminder!',
    icon: '/attached_assets/favicon_1756129761225.png',
    badge: '/attached_assets/favicon_1756129761225.png',
    vibrate: [100, 50, 100],
    data: {
      dateOfArrival: Date.now(),
      primaryKey: 1
    },
    actions: [
      {
        action: 'explore',
        title: 'Open Sleep Calculator',
        icon: '/attached_assets/favicon_1756129761225.png'
      },
      {
        action: 'close',
        title: 'Close',
        icon: '/attached_assets/favicon_1756129761225.png'
      }
    ]
  };

  event.waitUntil(
    self.registration.showNotification('SleepCycle.io', options)
  );
});
