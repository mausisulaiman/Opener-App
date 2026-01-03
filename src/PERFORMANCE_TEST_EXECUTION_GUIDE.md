
# ⚡ Performance Test Execution Guide

## Overview

Complete guide for running performance tests, analyzing results, and optimizing your application for production.

---

## 🎯 Performance Testing Checklist

### 1. Lighthouse Audit (Target: 90+)

#### Run Lighthouse

```bash
# Install Lighthouse CLI
npm install -g lighthouse

# Run audit on local build
npm run build
npm run preview

# In another terminal, run Lighthouse
lighthouse http://localhost:4173 --view

# Run for mobile
lighthouse http://localhost:4173 --preset=mobile --view

# Run for desktop
lighthouse http://localhost:4173 --preset=desktop --view

# Save results as JSON
lighthouse http://localhost:4173 --output=json --output-path=./lighthouse-report.json

# Run all categories
lighthouse http://localhost:4173 --only-categories=performance,accessibility,best-practices,seo,pwa --view
```

#### Expected Lighthouse Scores

| Category | Target | Minimum |
|----------|--------|---------|
| Performance | 95+ | 90 |
| Accessibility | 98+ | 95 |
| Best Practices | 95+ | 90 |
| SEO | 98+ | 95 |
| PWA | 100 | 100 |

#### Key Metrics to Monitor

**Core Web Vitals:**
- **LCP (Largest Contentful Paint):** < 2.5s ✅
- **FID (First Input Delay):** < 100ms ✅
- **CLS (Cumulative Layout Shift):** < 0.1 ✅

**Other Important Metrics:**
- **FCP (First Contentful Paint):** < 1.8s
- **TTI (Time to Interactive):** < 3.8s
- **TBT (Total Blocking Time):** < 300ms
- **Speed Index:** < 3.4s

---

### 2. Bundle Size Analysis

#### Check Bundle Size

```bash
# Build with stats
npm run build -- --stats

# Analyze bundle with visualizer
npm install --save-dev rollup-plugin-visualizer
npm run build

# Or use vite-bundle-visualizer
npx vite-bundle-visualizer
```

#### Add to vite.config.js

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { visualizer } from 'rollup-plugin-visualizer'

export default defineConfig({
  plugins: [
    react(),
    visualizer({
      open: true,
      gzipSize: true,
      brotliSize: true,
    }),
  ],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'ui-vendor': ['lucide-react'],
          'query-vendor': ['@tanstack/react-query'],
        },
      },
    },
  },
})
```

#### Target Bundle Sizes

| Chunk | Gzipped | Uncompressed |
|-------|---------|--------------|
| Main JS | < 150KB | < 500KB |
| Vendor | < 150KB | < 500KB |
| CSS | < 30KB | < 100KB |
| **Total Initial** | **< 300KB** | **< 1MB** |

#### Analyze Results

```bash
# After build, check dist folder
ls -lh dist/assets/

# Expected output:
# index-abc123.js      234K (should be < 500K)
# index-abc123.css     45K  (should be < 100K)
# vendor-def456.js     189K (should be < 500K)
```

---

### 3. Verify Lazy Loading

#### Test Lazy Loading in DevTools

1. **Open Chrome DevTools**
2. **Go to Network tab**
3. **Navigate through app**
4. **Verify:**
   - Initial load only loads main chunks
   - Route changes load new chunks
   - Components load on demand

#### Expected Behavior

```
Initial Load:
✅ index.js (main bundle)
✅ vendor.js (React, etc.)
✅ index.css (styles)

Navigate to /browse:
✅ BrowsePage-abc123.js (lazy loaded)

Navigate to /messages:
✅ MessagesPage-def456.js (lazy loaded)

Open modal:
✅ Modal-ghi789.js (lazy loaded)
```

#### Test Script

```javascript
// Add to your test file
describe('Lazy Loading', () => {
  test('Routes are code-split', async () => {
    const { container } = render(<App />)
    
    // Initial load should not have all routes
    expect(container.innerHTML).not.toContain('BrowsePage')
    
    // Navigate to browse
    fireEvent.click(screen.getByText(/browse/i))
    
    // Wait for lazy load
    await waitFor(() => {
      expect(screen.getByTestId('browse-page')).toBeInTheDocument()
    })
  })
})
```

---

### 4. Test with Slow 3G Network

#### Chrome DevTools Network Throttling

1. **Open DevTools**
2. **Network tab**
3. **Throttling dropdown**
4. **Select "Slow 3G"**
5. **Reload page**

#### Slow 3G Specifications

- **Download:** 400 Kbps
- **Upload:** 400 Kbps
- **Latency:** 2000ms

#### What to Test

- [ ] Page loads in < 5 seconds
- [ ] Images load progressively
- [ ] Skeleton loaders show
- [ ] No layout shift
- [ ] Critical content visible first
- [ ] Non-critical content deferred

#### Custom Network Profile

```javascript
// Create custom profile in DevTools
{
  "download": 400, // Kbps
  "upload": 400,   // Kbps
  "latency": 2000  // ms
}
```

#### Lighthouse with Throttling

```bash
# Run Lighthouse with slow 3G simulation
lighthouse http://localhost:4173 \
  --throttling-method=simulate \
  --throttling.rttMs=2000 \
  --throttling.throughputKbps=400 \
  --view
```

---

### 5. Optimize Images

#### Convert to WebP

```bash
# Install sharp for image optimization
npm install --save-dev sharp

# Create optimization script
```

Create `scripts/optimize-images.js`:

```javascript
const sharp = require('sharp')
const fs = require('fs')
const path = require('path')

const inputDir = './public/images'
const outputDir = './public/images/optimized'

// Create output directory
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true })
}

// Get all images
const images = fs.readdirSync(inputDir)
  .filter(file => /\.(jpg|jpeg|png)$/i.test(file))

// Optimize each image
images.forEach(async (image) => {
  const inputPath = path.join(inputDir, image)
  const outputPath = path.join(outputDir, image.replace(/\.(jpg|jpeg|png)$/i, '.webp'))
  
  await sharp(inputPath)
    .webp({ quality: 80 })
    .toFile(outputPath)
  
  console.log(`Optimized: ${image} -> ${path.basename(outputPath)}`)
})
```

#### Add to package.json

```json
{
  "scripts": {
    "optimize:images": "node scripts/optimize-images.js"
  }
}
```

#### Run Optimization

```bash
npm run optimize:images
```

#### Use Optimized Images

```typescript
// Use LazyImage component with WebP
<LazyImage
  src="/images/optimized/hero.webp"
  alt="Hero image"
  width={1200}
  height={600}
/>

// Or use picture element for fallback
<picture>
  <source srcSet="/images/hero.webp" type="image/webp" />
  <source srcSet="/images/hero.jpg" type="image/jpeg" />
  <img src="/images/hero.jpg" alt="Hero" />
</picture>
```

#### Image Size Guidelines

| Use Case | Max Width | Max Height | Quality | Format |
|----------|-----------|------------|---------|--------|
| Hero | 1920px | 1080px | 80% | WebP |
| Thumbnail | 400px | 300px | 75% | WebP |
| Avatar | 200px | 200px | 85% | WebP |
| Icon | 64px | 64px | 90% | SVG/WebP |

---

### 6. Enable Compression

#### Vite Configuration

Add to `vite.config.js`:

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import viteCompression from 'vite-plugin-compression'

export default defineConfig({
  plugins: [
    react(),
    // Gzip compression
    viteCompression({
      algorithm: 'gzip',
      ext: '.gz',
    }),
    // Brotli compression (better than gzip)
    viteCompression({
      algorithm: 'brotliCompress',
      ext: '.br',
    }),
  ],
})
```

#### Install Plugin

```bash
npm install --save-dev vite-plugin-compression
```

#### Verify Compression

```bash
# Build with compression
npm run build

# Check compressed files
ls -lh dist/assets/

# You should see:
# index-abc123.js
# index-abc123.js.gz   (gzip)
# index-abc123.js.br   (brotli)
```

#### Server Configuration

**Nginx:**
```nginx
# /etc/nginx/nginx.conf
http {
    # Gzip
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript 
               application/x-javascript application/xml+rss 
               application/javascript application/json;
    
    # Brotli (if module installed)
    brotli on;
    brotli_comp_level 6;
    brotli_types text/plain text/css text/xml text/javascript 
                 application/x-javascript application/xml+rss 
                 application/javascript application/json;
}
```

**Vercel/Netlify:**
- Compression enabled by default
- No configuration needed

---

## 📊 Performance Testing Results Template

### Test Execution Report

**Date:** [Date]  
**Environment:** Production Build  
**Network:** Fast 3G / Slow 3G  

#### Lighthouse Scores

| Category | Score | Status | Notes |
|----------|-------|--------|-------|
| Performance | 94 | ✅ Pass | LCP: 2.1s |
| Accessibility | 98 | ✅ Pass | No issues |
| Best Practices | 95 | ✅ Pass | HTTPS enabled |
| SEO | 97 | ✅ Pass | Meta tags good |
| PWA | 100 | ✅ Pass | All criteria met |

#### Core Web Vitals

| Metric | Value | Target | Status |
|--------|-------|--------|--------|
| LCP | 2.1s | < 2.5s | ✅ Pass |
| FID | 45ms | < 100ms | ✅ Pass |
| CLS | 0.05 | < 0.1 | ✅ Pass |
| FCP | 1.4s | < 1.8s | ✅ Pass |
| TTI | 3.2s | < 3.8s | ✅ Pass |

#### Bundle Size

| Chunk | Size (Gzipped) | Status |
|-------|----------------|--------|
| Main JS | 142KB | ✅ Pass |
| Vendor JS | 138KB | ✅ Pass |
| CSS | 28KB | ✅ Pass |
| **Total** | **308KB** | ✅ Pass |

#### Lazy Loading

- [x] Routes code-split properly
- [x] Components load on demand
- [x] Images lazy load
- [x] No unnecessary initial loads

#### Network Performance (Slow 3G)

- [x] Page loads in < 5s
- [x] Critical content visible in < 3s
- [x] Progressive enhancement works
- [x] Offline mode functional

#### Image Optimization

- [x] All images converted to WebP
- [x] Proper sizing implemented
- [x] Lazy loading enabled
- [x] Fallbacks provided

#### Compression

- [x] Gzip enabled
- [x] Brotli enabled
- [x] Assets compressed
- [x] Server configured

---

## 🚀 Optimization Strategies

### If Performance Score < 90

#### 1. Reduce JavaScript Bundle

```bash
# Find large dependencies
npx vite-bundle-visualizer

# Common culprits:
# - moment.js (use date-fns instead)
# - lodash (use lodash-es)
# - large icon libraries (lazy load)
```

**Fix:**
```javascript
// ❌ Bad - imports entire library
import _ from 'lodash'
import moment from 'moment'

// ✅ Good - imports only what's needed
import debounce from 'lodash/debounce'
import { format } from 'date-fns'
```

#### 2. Optimize Images

```bash
# Compress images
npm run optimize:images

# Use responsive images
<img
  srcSet="small.webp 400w, medium.webp 800w, large.webp 1200w"
  sizes="(max-width: 400px) 400px, (max-width: 800px) 800px, 1200px"
  src="medium.webp"
  alt="..."
/>
```

#### 3. Implement Code Splitting

```javascript
// Split routes
const BrowsePage = lazy(() => import('./pages/BrowsePage'))
const MessagesPage = lazy(() => import('./pages/MessagesPage'))

// Split large components
const Chart = lazy(() => import('./components/Chart'))
const VideoPlayer = lazy(() => import('./components/VideoPlayer'))
```

#### 4. Reduce CSS

```bash
# Remove unused CSS with PurgeCSS
npm install --save-dev @fullhuman/postcss-purgecss

# Configure in postcss.config.js
```

#### 5. Optimize Fonts

```html
<!-- Preload critical fonts -->
<link rel="preload" href="/fonts/inter.woff2" as="font" type="font/woff2" crossorigin>

<!-- Use font-display: swap -->
<style>
  @font-face {
    font-family: 'Inter';
    src: url('/fonts/inter.woff2') format('woff2');
    font-display: swap;
  }
</style>
```

#### 6. Implement Caching

```javascript
// Service worker caching
const CACHE_NAME = 'opener-v1'
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/assets/index.js',
  '/assets/index.css',
]

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS)
    })
  )
})
```

---

## 🎯 Quick Performance Commands

```bash
# Build for production
npm run build

# Preview production build
npm run preview

# Run Lighthouse
lighthouse http://localhost:4173 --view

# Analyze bundle
npx vite-bundle-visualizer

# Optimize images
npm run optimize:images

# Check bundle size
ls -lh dist/assets/

# Test with slow network
# (Use Chrome DevTools Network throttling)

# Run all performance tests
npm run test:performance
```

---

## 📈 Continuous Monitoring

### Set Up Performance Monitoring

**1. Add to CI/CD:**
```yaml
# .github/workflows/performance.yml
name: Performance Tests

on: [push, pull_request]

jobs:
  lighthouse:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npm run build
      - run: npm run preview &
      - run: npx lighthouse http://localhost:4173 --output=json
      - run: npx lighthouse-ci assert
```

**2. Monitor in Production:**
```javascript
// Track Core Web Vitals
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals'

function sendToAnalytics(metric) {
  // Send to your analytics service
  console.log(metric)
}

getCLS(sendToAnalytics)
getFID(sendToAnalytics)
getFCP(sendToAnalytics)
getLCP(sendToAnalytics)
getTTFB(sendToAnalytics)
```

---

## ✅ Performance Checklist

Your app is performant when:

- [ ] Lighthouse score 90+ all categories
- [ ] Bundle size < 300KB gzipped
- [ ] Lazy loading verified
- [ ] Works on slow 3G (< 5s load)
- [ ] Images optimized (WebP)
- [ ] Compression enabled (Gzip/Brotli)
- [ ] Core Web Vitals pass
- [ ] No console errors
- [ ] Service worker caching works
- [ ] Progressive enhancement works

---

## 🎉 Ready for Launch!

Once all performance tests pass, your app is optimized and ready for production deployment.

**Next Steps:**
1. Run all tests: `npm run test:performance`
2. Fix any issues found
3. Re-test until all pass
4. Deploy to production
5. Monitor performance continuously

**Your app is fast, optimized, and ready to scale! 🚀**
