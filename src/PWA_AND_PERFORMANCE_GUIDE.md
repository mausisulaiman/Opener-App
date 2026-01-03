
# PWA & Performance Optimization Guide

## 📚 Overview

Complete guide for Progressive Web App features, lazy loading, code splitting, and performance optimization.

---

## 🚀 Lazy Loading

### Route-Based Lazy Loading

```typescript
import { lazy, Suspense } from 'react'
import { LoadingFallback } from './components/LoadingFallback'

// Lazy load route
const BrowsePage = lazy(() => import('./pages/BrowsePage'))

function App() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <BrowsePage />
    </Suspense>
  )
}
```

### Using Lazy Routes

```typescript
import { BrowsePage, OpeningDetailPage } from './routes/lazyRoutes'
import { Routes, Route } from 'react-router-dom'

function App() {
  return (
    <Routes>
      <Route path="/browse" element={<BrowsePage />} />
      <Route path="/opening/:id" element={<OpeningDetailPage />} />
    </Routes>
  )
}
```

### Preload Critical Routes

```typescript
import { preloadCriticalRoutes } from './routes/lazyRoutes'

// Preload after initial render
useEffect(() => {
  preloadCriticalRoutes()
}, [])
```

---

## 🖼️ Image Lazy Loading

### Basic Lazy Image

```typescript
import { LazyImage } from './components/LazyImage'

function OpeningCard({ opening }) {
  return (
    <div>
      <LazyImage
        src={opening.image}
        alt={opening.title}
        width={400}
        height={300}
        className="rounded-lg"
      />
    </div>
  )
}
```

### Background Image

```typescript
import { LazyBackgroundImage } from './components/LazyImage'

function Hero() {
  return (
    <LazyBackgroundImage
      src="/hero-background.jpg"
      className="h-screen"
    >
      <h1>Welcome to Opener</h1>
    </LazyBackgroundImage>
  )
}
```

### Responsive Images

```typescript
import { ResponsiveImage } from './components/LazyImage'

function Gallery({ image }) {
  return (
    <ResponsiveImage
      src={image.src}
      alt={image.alt}
      sources={[
        {
          srcSet: image.mobile,
          media: '(max-width: 768px)',
        },
        {
          srcSet: image.tablet,
          media: '(max-width: 1024px)',
        },
        {
          srcSet: image.desktop,
          media: '(min-width: 1025px)',
        },
      ]}
    />
  )
}
```

---

## 📦 Code Splitting

### Component-Level Splitting

```typescript
import { lazy, Suspense } from 'react'

// Split large components
const Chart = lazy(() => import('./components/Chart'))
const VideoPlayer = lazy(() => import('./components/VideoPlayer'))

function Dashboard() {
  return (
    <div>
      <Suspense fallback={<div>Loading chart...</div>}>
        <Chart data={data} />
      </Suspense>
      
      <Suspense fallback={<div>Loading video...</div>}>
        <VideoPlayer src={videoUrl} />
      </Suspense>
    </div>
  )
}
```

### Library Code Splitting

```typescript
// Split large libraries
const moment = lazy(() => import('moment'))
const lodash = lazy(() => import('lodash'))

// Use only when needed
function DateFormatter() {
  const [Moment, setMoment] = useState(null)
  
  useEffect(() => {
    import('moment').then(m => setMoment(m))
  }, [])
  
  if (!Moment) return <div>Loading...</div>
  
  return <div>{Moment.format(date)}</div>
}
```

### Prefetch on Interaction

```typescript
import { prefetchOnInteraction } from './lib/codeSplitting'

function NavigationLink({ to, children }) {
  const ref = useRef(null)
  
  useEffect(() => {
    if (ref.current) {
      prefetchOnInteraction(ref.current, () => import(`./pages/${to}`))
    }
  }, [to])
  
  return (
    <Link ref={ref} to={to}>
      {children}
    </Link>
  )
}
```

---

## 📱 PWA Setup

### Install Service Worker

```typescript
// index.tsx
import { registerServiceWorker, setupInstallPrompt } from './lib/pwa'

// Register service worker
registerServiceWorker()

// Setup install prompt
setupInstallPrompt()

ReactDOM.createRoot(document.getElementById('root')!).render(<App />)
```

### Add to App

```typescript
import { PWAInstallPrompt, PWAUpdatePrompt } from './components/PWAInstallPrompt'

function App() {
  return (
    <div>
      <YourApp />
      <PWAInstallPrompt />
      <PWAUpdatePrompt />
    </div>
  )
}
```

### Manifest Configuration

The `manifest.json` is already configured with:
- App name and icons
- Display mode (standalone)
- Theme colors
- Shortcuts
- Share target
- Screenshots

---

## 🔔 Push Notifications

### Request Permission

```typescript
import { requestNotificationPermission, subscribeToPushNotifications } from './lib/pwa'

async function enableNotifications() {
  const permission = await requestNotificationPermission()
  
  if (permission === 'granted') {
    const subscription = await subscribeToPushNotifications()
    
    // Send subscription to backend
    await fetch('/api/push-subscribe', {
      method: 'POST',
      body: JSON.stringify(subscription),
    })
  }
}
```

### Show Notification

```typescript
// From service worker
self.registration.showNotification('New Message', {
  body: 'You have a new message from John',
  icon: '/icon-192.png',
  badge: '/badge-72.png',
  vibrate: [200, 100, 200],
  data: {
    url: '/messages/123',
  },
  actions: [
    { action: 'open', title: 'Open' },
    { action: 'close', title: 'Close' },
  ],
})
```

---

## 🔄 Background Sync

### Register Sync

```typescript
import { registerBackgroundSync } from './lib/pwa'

async function submitApplication(data) {
  try {
    await fetch('/api/applications', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  } catch (error) {
    // Queue for background sync
    await saveToIndexedDB(data)
    await registerBackgroundSync('sync-applications')
  }
}
```

### Handle Sync in Service Worker

```typescript
// service-worker.js
self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-applications') {
    event.waitUntil(syncApplications())
  }
})

async function syncApplications() {
  const pending = await getFromIndexedDB()
  
  for (const application of pending) {
    try {
      await fetch('/api/applications', {
        method: 'POST',
        body: JSON.stringify(application),
      })
      await removeFromIndexedDB(application.id)
    } catch (error) {
      console.error('Sync failed:', error)
    }
  }
}
```

---

## 📊 Performance Monitoring

### Measure Load Time

```typescript
import { codeSplitMonitor } from './lib/codeSplitting'

const startTime = performance.now()

const Component = lazy(() => {
  return import('./Component').then((module) => {
    codeSplitMonitor.trackLoad('Component', startTime)
    return module
  })
})
```

### Core Web Vitals

```typescript
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals'

function reportWebVitals() {
  getCLS(console.log)
  getFID(console.log)
  getFCP(console.log)
  getLCP(console.log)
  getTTFB(console.log)
}

reportWebVitals()
```

---

## 🎯 Performance Best Practices

### 1. Optimize Bundle Size

```bash
# Analyze bundle
npm run build -- --stats

# Use webpack-bundle-analyzer
npm install --save-dev webpack-bundle-analyzer
```

### 2. Code Splitting Strategy

```typescript
// ✅ Good - Split by route
const Dashboard = lazy(() => import('./pages/Dashboard'))

// ✅ Good - Split large libraries
const Chart = lazy(() => import('recharts'))

// ❌ Bad - Over-splitting small components
const Button = lazy(() => import('./Button')) // Too small!
```

### 3. Image Optimization

```typescript
// ✅ Good - Lazy load images
<LazyImage src={image} alt="..." />

// ✅ Good - Use WebP format
<picture>
  <source srcSet="image.webp" type="image/webp" />
  <img src="image.jpg" alt="..." />
</picture>

// ✅ Good - Responsive images
<img
  srcSet="small.jpg 400w, medium.jpg 800w, large.jpg 1200w"
  sizes="(max-width: 400px) 400px, (max-width: 800px) 800px, 1200px"
  src="medium.jpg"
  alt="..."
/>
```

### 4. Preload Critical Assets

```html
<!-- index.html -->
<link rel="preload" href="/fonts/inter.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/critical.css" as="style">
<link rel="preconnect" href="https://api.opener.com">
```

### 5. Cache Strategy

```typescript
// Cache static assets aggressively
const STATIC_CACHE = {
  pattern: /\.(js|css|woff2?)$/,
  strategy: 'cache-first',
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
}

// Cache API responses with revalidation
const API_CACHE = {
  pattern: /\/api\//,
  strategy: 'stale-while-revalidate',
  maxAge: 5 * 60 * 1000, // 5 minutes
}
```

---

## 🔍 Debugging

### Service Worker

```typescript
// Check service worker status
navigator.serviceWorker.getRegistration().then((reg) => {
  console.log('Service Worker:', reg?.active?.state)
})

// Unregister for testing
navigator.serviceWorker.getRegistrations().then((regs) => {
  regs.forEach((reg) => reg.unregister())
})
```

### Cache Inspection

```typescript
// View cache contents
caches.keys().then((names) => {
  names.forEach((name) => {
    caches.open(name).then((cache) => {
      cache.keys().then((keys) => {
        console.log(`Cache ${name}:`, keys.length, 'items')
      })
    })
  })
})

// Clear all caches
caches.keys().then((names) => {
  names.forEach((name) => caches.delete(name))
})
```

---

## 📈 Performance Metrics

### Target Metrics

- **First Contentful Paint (FCP)**: < 1.8s
- **Largest Contentful Paint (LCP)**: < 2.5s
- **First Input Delay (FID)**: < 100ms
- **Cumulative Layout Shift (CLS)**: < 0.1
- **Time to Interactive (TTI)**: < 3.8s

### Lighthouse Score Goals

- **Performance**: 90+
- **Accessibility**: 95+
- **Best Practices**: 95+
- **SEO**: 95+
- **PWA**: 100

---

## 🛠️ Tools

### Development

- **Lighthouse** - Performance auditing
- **Chrome DevTools** - Network, Performance tabs
- **React DevTools** - Component profiling
- **Bundle Analyzer** - Bundle size analysis

### Production

- **Sentry** - Error tracking
- **LogRocket** - Session replay
- **Google Analytics** - User metrics
- **Web Vitals** - Core metrics

---

## ✨ Summary

You now have:

1. ✅ **Lazy Loading** - Routes and components split efficiently
2. ✅ **Image Optimization** - Progressive loading with blur-up
3. ✅ **Code Splitting** - Smart bundle optimization
4. ✅ **PWA Features** - Offline support, install prompt, push notifications
5. ✅ **Service Worker** - Caching strategies and background sync
6. ✅ **Performance Monitoring** - Track and optimize metrics

Your app is now **fast**, **installable**, and **offline-capable**! 🚀
