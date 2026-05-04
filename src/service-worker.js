/**
 * Service Worker for PWA
 * 
 * Provides offline capabilities, caching, and background sync
 */

const CACHE_VERSION = 'v1';
const CACHE_NAME = `opener-cache-${CACHE_VERSION}`;

// Assets to cache immediately
const PRECACHE_ASSETS = ['/', '/index.html', '/manifest.json', '/offline.html'];

// Cache strategies
const CACHE_STRATEGIES = {
  CACHE_FIRST: 'cache-first',
  NETWORK_FIRST: 'network-first',
  STALE_WHILE_REVALIDATE: 'stale-while-revalidate',
  NETWORK_ONLY: 'network-only',
  CACHE_ONLY: 'cache-only'
};

// Route patterns and their strategies
const ROUTE_STRATEGIES = [{
  pattern: /\.(js|css|woff2?)$/,
  strategy: CACHE_STRATEGIES.CACHE_FIRST,
  cacheName: 'static-assets'
}, {
  pattern: /\.(png|jpg|jpeg|svg|gif|webp)$/,
  strategy: CACHE_STRATEGIES.CACHE_FIRST,
  cacheName: 'images'
}, {
  pattern: /\/api\//,
  strategy: CACHE_STRATEGIES.NETWORK_FIRST,
  cacheName: 'api-cache'
}, {
  pattern: /\//,
  strategy: CACHE_STRATEGIES.NETWORK_FIRST,
  cacheName: 'pages'
}];

/**
 * Install event - precache assets
 */
self.addEventListener('install', event => {
  console.log('[SW] Installing service worker...');
  event.waitUntil(caches.open(CACHE_NAME).then(cache => {
    console.log('[SW] Precaching assets');
    return cache.addAll(PRECACHE_ASSETS);
  }).then(() => {
    console.log('[SW] Skip waiting');
    return self.skipWaiting();
  }));
});

/**
 * Activate event - clean up old caches
 */
self.addEventListener('activate', event => {
  console.log('[SW] Activating service worker...');
  event.waitUntil(caches.keys().then(cacheNames => {
    return Promise.all(cacheNames.filter(cacheName => {
      return cacheName !== CACHE_NAME && cacheName.startsWith('opener-cache-');
    }).map(cacheName => {
      console.log('[SW] Deleting old cache:', cacheName);
      return caches.delete(cacheName);
    }));
  }).then(() => {
    console.log('[SW] Claiming clients');
    return self.clients.claim();
  }));
});

/**
 * Fetch event - handle requests with caching strategies
 */
self.addEventListener('fetch', event => {
  const {
    request
  } = event;
  const url = new URL(request.url);

  // Skip non-GET requests
  if (request.method !== 'GET') {
    return;
  }

  // Skip chrome extensions
  if (url.protocol === 'chrome-extension:') {
    return;
  }

  // Find matching strategy
  const route = ROUTE_STRATEGIES.find(r => r.pattern.test(url.pathname));
  if (!route) {
    return;
  }

  // Apply strategy
  switch (route.strategy) {
    case CACHE_STRATEGIES.CACHE_FIRST:
      event.respondWith(cacheFirst(request, route.cacheName));
      break;
    case CACHE_STRATEGIES.NETWORK_FIRST:
      event.respondWith(networkFirst(request, route.cacheName));
      break;
    case CACHE_STRATEGIES.STALE_WHILE_REVALIDATE:
      event.respondWith(staleWhileRevalidate(request, route.cacheName));
      break;
    case CACHE_STRATEGIES.NETWORK_ONLY:
      event.respondWith(fetch(request));
      break;
    case CACHE_STRATEGIES.CACHE_ONLY:
      event.respondWith(caches.match(request));
      break;
  }
});

/**
 * Cache First Strategy
 */
async function cacheFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);
  if (cached) {
    return cached;
  }
  try {
    const response = await fetch(request);
    if (response.ok) {
      cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    return new Response('Offline', {
      status: 503
    });
  }
}

/**
 * Network First Strategy
 */
async function networkFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  try {
    const response = await fetch(request);
    if (response.ok) {
      cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    const cached = await cache.match(request);
    if (cached) {
      return cached;
    }

    // Return offline page for navigation requests
    if (request.mode === 'navigate') {
      const offlinePage = await cache.match('/offline.html');
      if (offlinePage) {
        return offlinePage;
      }
    }
    return new Response('Offline', {
      status: 503
    });
  }
}

/**
 * Stale While Revalidate Strategy
 */
async function staleWhileRevalidate(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);
  const fetchPromise = fetch(request).then(response => {
    if (response.ok) {
      cache.put(request, response.clone());
    }
    return response;
  });
  return cached || fetchPromise;
}

/**
 * Background Sync
 */
self.addEventListener('sync', event => {
  console.log('[SW] Background sync:', event.tag);
  if (event.tag === 'sync-applications') {
    event.waitUntil(syncApplications());
  }
  if (event.tag === 'sync-messages') {
    event.waitUntil(syncMessages());
  }
});
async function syncApplications() {
  // Sync pending applications
  console.log('[SW] Syncing applications...');
  // Implementation would sync with IndexedDB and API
}
async function syncMessages() {
  // Sync pending messages
  console.log('[SW] Syncing messages...');
  // Implementation would sync with IndexedDB and API
}

/**
 * Push Notifications
 */
self.addEventListener('push', event => {
  console.log('[SW] Push notification received');
  const data = event.data ? event.data.json() : {};
  const options = {
    body: data.body || 'New notification',
    icon: '/icon-192.png',
    badge: '/badge-72.png',
    vibrate: [200, 100, 200],
    data: {
      url: data.url || '/'
    },
    actions: data.actions || [{
      action: 'open',
      title: 'Open'
    }, {
      action: 'close',
      title: 'Close'
    }]
  };
  event.waitUntil(self.registration.showNotification(data.title || 'Opener', options));
});

/**
 * Notification Click
 */
self.addEventListener('notificationclick', event => {
  console.log('[SW] Notification clicked:', event.action);
  event.notification.close();
  if (event.action === 'close') {
    return;
  }
  const url = event.notification.data.url || '/';
  event.waitUntil(clients.matchAll({
    type: 'window',
    includeUncontrolled: true
  }).then(clientList => {
    // Focus existing window if available
    for (const client of clientList) {
      if (client.url === url && 'focus' in client) {
        return client.focus();
      }
    }

    // Open new window
    if (clients.openWindow) {
      return clients.openWindow(url);
    }
  }));
});

/**
 * Message Handler
 */
self.addEventListener('message', event => {
  console.log('[SW] Message received:', event.data);
  if (event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
  if (event.data.type === 'CACHE_URLS') {
    event.waitUntil(caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(event.data.urls);
    }));
  }
  if (event.data.type === 'CLEAR_CACHE') {
    event.waitUntil(caches.keys().then(cacheNames => {
      return Promise.all(cacheNames.map(cacheName => caches.delete(cacheName)));
    }));
  }
});

/**
 * Periodic Background Sync
 */
self.addEventListener('periodicsync', event => {
  console.log('[SW] Periodic sync:', event.tag);
  if (event.tag === 'update-content') {
    event.waitUntil(updateContent());
  }
});
async function updateContent() {
  // Update cached content in background
  console.log('[SW] Updating content...');
}