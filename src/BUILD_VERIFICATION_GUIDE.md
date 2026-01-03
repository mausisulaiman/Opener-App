
# 🏗️ Production Build Verification Guide

## Running Production Build

### Step 1: Clean Build
```bash
# Remove old build artifacts
rm -rf dist node_modules/.vite

# Clean install dependencies
npm ci

# Run production build
npm run build
```

### Step 2: Expected Output
You should see output similar to:
```
vite v4.x.x building for production...
✓ 1234 modules transformed.
dist/index.html                   0.45 kB
dist/assets/index-abc123.css     45.67 kB │ gzip: 12.34 kB
dist/assets/index-def456.js     234.56 kB │ gzip: 78.90 kB
✓ built in 12.34s
```

### Step 3: Verify Build Output
```bash
# Check dist folder exists
ls -la dist/

# Expected structure:
# dist/
#   ├── index.html
#   ├── manifest.json
#   ├── service-worker.js
#   ├── assets/
#   │   ├── index-[hash].js
#   │   ├── index-[hash].css
#   │   └── [other chunks]
#   └── [static assets]
```

---

## Build Checklist

### ✅ Pre-Build Checks

- [ ] All dependencies installed: `npm install`
- [ ] No TypeScript errors: `npx tsc --noEmit`
- [ ] All tests passing: `npm test`
- [ ] Linting passes: `npm run lint`
- [ ] No console errors in dev mode
- [ ] Environment variables configured

### ✅ Build Success Indicators

- [ ] Build completes without errors
- [ ] No warnings about missing dependencies
- [ ] Bundle size is reasonable (< 500KB gzipped for main chunk)
- [ ] All routes are code-split properly
- [ ] Source maps generated (for debugging)
- [ ] Service worker compiled

### ✅ Post-Build Verification

```bash
# Preview production build locally
npm run preview

# Should start server at http://localhost:4173
```

Test these in preview mode:

- [ ] Homepage loads correctly
- [ ] Navigation works (all routes)
- [ ] Images load properly
- [ ] Lazy loading works (check Network tab)
- [ ] Service worker registers
- [ ] PWA install prompt appears (mobile)
- [ ] No console errors
- [ ] No 404s in Network tab

---

## Common Build Issues & Fixes

### Issue 1: Build Fails - Module Not Found
```
Error: Cannot find module 'xyz'
```

**Fix:**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Issue 2: TypeScript Errors
```
Error: Type 'X' is not assignable to type 'Y'
```

**Fix:**
```bash
# Check TypeScript errors
npx tsc --noEmit

# Fix errors in code
# Then rebuild
npm run build
```

### Issue 3: Out of Memory
```
FATAL ERROR: Reached heap limit
```

**Fix:**
```bash
# Increase Node memory
NODE_OPTIONS=--max-old-space-size=4096 npm run build
```

### Issue 4: Slow Build
```
Build taking > 2 minutes
```

**Fix:**
```bash
# Check bundle size
npm run build -- --stats

# Analyze what's large
npx vite-bundle-visualizer
```

### Issue 5: Missing Environment Variables
```
Undefined environment variable
```

**Fix:**
```bash
# Create .env.production
cp .env.example .env.production

# Add required variables
REACT_APP_API_URL=https://api.opener.com
# ... other vars

# Rebuild
npm run build
```

---

## Bundle Size Analysis

### Check Bundle Size
```bash
# Build with stats
npm run build -- --stats

# Analyze bundle
npx vite-bundle-visualizer
```

### Target Bundle Sizes
- **Main chunk:** < 200KB gzipped
- **Vendor chunk:** < 150KB gzipped
- **Route chunks:** < 50KB gzipped each
- **Total initial load:** < 350KB gzipped

### If Bundle Too Large

1. **Check for duplicate dependencies:**
```bash
npm dedupe
```

2. **Analyze what's large:**
```bash
npx vite-bundle-visualizer
```

3. **Common culprits:**
   - Moment.js (use date-fns instead)
   - Lodash (use lodash-es or individual imports)
   - Large icon libraries (lazy load)
   - Unused dependencies

4. **Optimize imports:**
```typescript
// ❌ Bad - imports entire library
import _ from 'lodash'

// ✅ Good - imports only what's needed
import debounce from 'lodash/debounce'
```

---

## Performance Verification

### Lighthouse Audit

```bash
# Install Lighthouse
npm install -g lighthouse

# Run audit (after deploying or running preview)
lighthouse http://localhost:4173 --view
```

### Target Scores
- **Performance:** 90+
- **Accessibility:** 95+
- **Best Practices:** 95+
- **SEO:** 95+
- **PWA:** 100

### Core Web Vitals
- **LCP (Largest Contentful Paint):** < 2.5s
- **FID (First Input Delay):** < 100ms
- **CLS (Cumulative Layout Shift):** < 0.1

---

## Security Verification

### Check for Vulnerabilities
```bash
# Audit dependencies
npm audit

# Fix automatically if possible
npm audit fix

# Check for high/critical issues
npm audit --audit-level=high
```

### Security Headers Check

After deploying, verify headers:
```bash
curl -I https://opener.com
```

Should include:
```
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
X-XSS-Protection: 1; mode=block
Strict-Transport-Security: max-age=31536000
Content-Security-Policy: ...
```

---

## Browser Compatibility

### Test in Multiple Browsers

- [ ] **Chrome/Edge** (latest)
- [ ] **Firefox** (latest)
- [ ] **Safari** (latest)
- [ ] **Mobile Safari** (iOS 14+)
- [ ] **Chrome Mobile** (Android)

### Check for Polyfills

If supporting older browsers:
```bash
# Check what needs polyfilling
npx browserslist

# Add polyfills if needed
npm install core-js
```

---

## PWA Verification

### Service Worker Check

```javascript
// Open DevTools Console
navigator.serviceWorker.getRegistrations().then(regs => {
  console.log('Service Workers:', regs)
})
```

### Manifest Check

```javascript
// Verify manifest
fetch('/manifest.json')
  .then(r => r.json())
  .then(console.log)
```

### Install Prompt

1. Open in Chrome on mobile
2. Wait for install prompt
3. Verify app installs correctly
4. Check app icon and splash screen

---

## Production Environment Variables

### Required Variables

```bash
# API
REACT_APP_API_URL=https://api.opener.com

# Analytics
REACT_APP_GA_ID=G-XXXXXXXXXX
REACT_APP_MIXPANEL_TOKEN=xxx
REACT_APP_AMPLITUDE_KEY=xxx

# Error Tracking
REACT_APP_SENTRY_DSN=https://xxx@sentry.io/xxx

# Payments
REACT_APP_STRIPE_PUBLIC_KEY=pk_live_xxx

# Maps
REACT_APP_MAPBOX_TOKEN=pk.xxx

# PWA
REACT_APP_VAPID_PUBLIC_KEY=xxx
```

### Verify Variables Loaded

```javascript
// In browser console after build
console.log({
  apiUrl: import.meta.env.REACT_APP_API_URL,
  gaId: import.meta.env.REACT_APP_GA_ID,
  // ... check all vars
})
```

---

## Deployment Readiness

### Final Checklist

- [ ] Production build succeeds
- [ ] Preview mode works perfectly
- [ ] All routes accessible
- [ ] No console errors
- [ ] Lighthouse score 90+
- [ ] Bundle size acceptable
- [ ] Service worker works
- [ ] PWA installable
- [ ] Analytics tracking works
- [ ] Error tracking configured
- [ ] Environment variables set
- [ ] Security headers configured
- [ ] HTTPS enabled
- [ ] Domain configured

---

## Quick Commands Reference

```bash
# Development
npm run dev                    # Start dev server
npm run build                  # Production build
npm run preview                # Preview production build

# Testing
npm test                       # Run tests
npm run test:coverage          # Test coverage
npx tsc --noEmit              # Type check

# Analysis
npm run build -- --stats       # Build with stats
npx vite-bundle-visualizer    # Analyze bundle
lighthouse http://localhost:4173  # Performance audit

# Deployment
vercel                         # Deploy to Vercel
netlify deploy --prod          # Deploy to Netlify
```

---

## Troubleshooting Build Errors

### Error: "Cannot find module"
```bash
rm -rf node_modules
npm install
```

### Error: "Out of memory"
```bash
NODE_OPTIONS=--max-old-space-size=4096 npm run build
```

### Error: "TypeScript errors"
```bash
npx tsc --noEmit  # See all errors
# Fix errors, then rebuild
```

### Error: "Vite config error"
```bash
# Check vite.config.js syntax
# Verify all plugins installed
npm install
```

---

## Success Criteria

Your build is ready for production when:

✅ Build completes in < 2 minutes  
✅ No errors or warnings  
✅ Bundle size < 500KB gzipped  
✅ Preview mode works perfectly  
✅ Lighthouse score 90+  
✅ All tests passing  
✅ No console errors  
✅ Service worker registers  
✅ PWA installable  

---

## Next Steps After Successful Build

1. **Deploy to staging** - Test in staging environment
2. **Run smoke tests** - Verify critical flows
3. **Check monitoring** - Ensure error tracking works
4. **Deploy to production** - Follow deployment guide
5. **Monitor closely** - Watch for errors first 24 hours

---

## 🎉 Ready to Deploy!

Once your build passes all checks, you're ready to deploy to production.

Follow the **DEPLOYMENT_GUIDE.md** for deployment instructions.

**Good luck with your launch! 🚀**
