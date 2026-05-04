
# 🚀 Deployment Guide

## Quick Deploy Options

### Option 1: Vercel (Recommended - Easiest)

**Why Vercel?**
- Zero-config React deployment
- Automatic HTTPS
- Global CDN
- Preview deployments for PRs
- Excellent performance

**Steps:**

1. **Install Vercel CLI**
```bash
npm install -g vercel
```

2. **Login to Vercel**
```bash
vercel login
```

3. **Deploy**
```bash
vercel
```

4. **Set Environment Variables**
```bash
vercel env add REACT_APP_API_URL
vercel env add REACT_APP_GA_ID
# Add all other env vars
```

5. **Deploy to Production**
```bash
vercel --prod
```

**Custom Domain:**
```bash
vercel domains add opener.com
```

---

### Option 2: Netlify

**Steps:**

1. **Install Netlify CLI**
```bash
npm install -g netlify-cli
```

2. **Login**
```bash
netlify login
```

3. **Initialize**
```bash
netlify init
```

4. **Deploy**
```bash
netlify deploy --prod
```

5. **Configure Build Settings**
```toml
# netlify.toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-Content-Type-Options = "nosniff"
    X-XSS-Protection = "1; mode=block"
```

---

### Option 3: CloudFlare Pages

**Steps:**

1. **Connect GitHub Repository**
   - Go to CloudFlare Pages dashboard
   - Click "Create a project"
   - Connect your GitHub repo

2. **Configure Build**
   - Build command: `npm run build`
   - Build output: `dist`
   - Root directory: `/`

3. **Set Environment Variables**
   - Add all `REACT_APP_*` variables

4. **Deploy**
   - Automatic on every push to main

---

### Option 4: AWS Amplify

**Steps:**

1. **Install Amplify CLI**
```bash
npm install -g @aws-amplify/cli
amplify configure
```

2. **Initialize**
```bash
amplify init
```

3. **Add Hosting**
```bash
amplify add hosting
```

4. **Deploy**
```bash
amplify publish
```

---

## Backend Deployment

### Option 1: Railway (Easiest)

**For Node.js/Express Backend:**

1. **Install Railway CLI**
```bash
npm install -g @railway/cli
```

2. **Login**
```bash
railway login
```

3. **Initialize**
```bash
railway init
```

4. **Deploy**
```bash
railway up
```

5. **Add Database**
```bash
railway add postgresql
```

---

### Option 2: Render

**Steps:**

1. Connect GitHub repository
2. Select "Web Service"
3. Configure:
   - Build: `npm install`
   - Start: `npm start`
   - Environment: Node
4. Add environment variables
5. Deploy

---

### Option 3: DigitalOcean App Platform

**Steps:**

1. Connect GitHub
2. Select repository
3. Configure build settings
4. Add database (PostgreSQL)
5. Deploy

---

## Database Setup

### Option 1: Supabase (Recommended)

**Why Supabase?**
- PostgreSQL database
- Built-in authentication
- Real-time subscriptions
- File storage
- Free tier available

**Setup:**

1. Create account at supabase.com
2. Create new project
3. Get connection string
4. Run migrations:
```sql
-- Create tables
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  username TEXT UNIQUE NOT NULL,
  role TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE openings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT,
  promoter_id UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Add more tables as needed
```

---

### Option 2: PlanetScale

**MySQL-compatible serverless database**

1. Create account
2. Create database
3. Get connection string
4. Use Prisma for migrations

---

### Option 3: Neon

**Serverless PostgreSQL**

1. Create account at neon.tech
2. Create project
3. Get connection string
4. Run migrations

---

## File Storage

### Option 1: CloudFlare R2

**S3-compatible, no egress fees**

```typescript
// Configure R2
import { S3Client } from '@aws-sdk/client-s3'

const s3 = new S3Client({
  region: 'auto',
  endpoint: process.env.R2_ENDPOINT,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
  },
})
```

---

### Option 2: AWS S3

**Industry standard**

```bash
# Install AWS CLI
aws configure

# Create bucket
aws s3 mb s3://opener-uploads

# Set CORS
aws s3api put-bucket-cors --bucket opener-uploads --cors-configuration file://cors.json
```

---

## CDN Setup

### CloudFlare (Recommended)

**Free tier includes:**
- Global CDN
- DDoS protection
- SSL certificate
- Caching rules

**Setup:**

1. Add domain to CloudFlare
2. Update nameservers
3. Enable "Always Use HTTPS"
4. Set cache rules:
```
Cache Level: Standard
Browser Cache TTL: 4 hours
```

---

## SSL Certificate

### Automatic (Vercel/Netlify/CloudFlare)
- SSL included automatically
- Auto-renewal
- No configuration needed

### Manual (Let's Encrypt)
```bash
# Install Certbot
sudo apt-get install certbot

# Get certificate
sudo certbot certonly --standalone -d opener.com -d www.opener.com

# Auto-renewal
sudo certbot renew --dry-run
```

---

## Environment Variables

### Production `.env`

```bash
# API
REACT_APP_API_URL=https://api.opener.com
REACT_APP_WS_URL=wss://api.opener.com

# Database
DATABASE_URL=postgresql://user:pass@host:5432/opener

# Redis
REDIS_URL=redis://host:6379

# Analytics
REACT_APP_GA_ID=G-XXXXXXXXXX
REACT_APP_MIXPANEL_TOKEN=xxx
REACT_APP_AMPLITUDE_KEY=xxx

# Error Tracking
REACT_APP_SENTRY_DSN=https://xxx@sentry.io/xxx
SENTRY_AUTH_TOKEN=xxx

# Payments
STRIPE_SECRET_KEY=sk_live_xxx
REACT_APP_STRIPE_PUBLIC_KEY=pk_live_xxx
STRIPE_WEBHOOK_SECRET=whsec_xxx

# Email
SENDGRID_API_KEY=SG.xxx
EMAIL_FROM=noreply@opener.com

# Storage
AWS_ACCESS_KEY_ID=xxx
AWS_SECRET_ACCESS_KEY=xxx
AWS_BUCKET=opener-uploads
AWS_REGION=us-east-1

# Auth
JWT_SECRET=your-super-secret-key-change-this
SESSION_SECRET=another-secret-key

# PWA
REACT_APP_VAPID_PUBLIC_KEY=xxx
VAPID_PRIVATE_KEY=xxx

# Maps
REACT_APP_MAPBOX_TOKEN=pk.xxx

# Feature Flags
ENABLE_BETA_FEATURES=false
ENABLE_MAINTENANCE_MODE=false
```

---

## CI/CD Pipeline

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run tests
        run: npm test
      
      - name: Build
        run: npm run build
        env:
          REACT_APP_API_URL: ${{ secrets.API_URL }}
          REACT_APP_GA_ID: ${{ secrets.GA_ID }}
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          vercel-args: '--prod'
```

---

## Monitoring Setup

### Sentry Error Tracking

```typescript
// index.tsx
import * as Sentry from '@sentry/react'

Sentry.init({
  dsn: process.env.REACT_APP_SENTRY_DSN,
  environment: process.env.NODE_ENV,
  tracesSampleRate: 0.1,
})
```

### Uptime Monitoring

**UptimeRobot (Free):**
1. Create account
2. Add monitor for https://opener.com
3. Set check interval: 5 minutes
4. Add alert contacts

---

## Performance Optimization

### Build Optimization

```json
// package.json
{
  "scripts": {
    "build": "vite build --mode production",
    "build:analyze": "vite build --mode production && vite-bundle-visualizer"
  }
}
```

### Compression

**Enable Gzip/Brotli:**

```javascript
// vite.config.js
import compression from 'vite-plugin-compression'

export default {
  plugins: [
    compression({
      algorithm: 'brotliCompress',
      ext: '.br',
    }),
  ],
}
```

---

## Security Headers

### CloudFlare Workers

```javascript
addEventListener('fetch', event => {
  event.respondWith(handleRequest(event.request))
})

async function handleRequest(request) {
  const response = await fetch(request)
  const newHeaders = new Headers(response.headers)
  
  newHeaders.set('X-Frame-Options', 'DENY')
  newHeaders.set('X-Content-Type-Options', 'nosniff')
  newHeaders.set('X-XSS-Protection', '1; mode=block')
  newHeaders.set('Strict-Transport-Security', 'max-age=31536000')
  
  return new Response(response.body, {
    status: response.status,
    headers: newHeaders,
  })
}
```

---

## Rollback Plan

### Quick Rollback

**Vercel:**
```bash
vercel rollback
```

**Netlify:**
```bash
netlify rollback
```

**Manual:**
```bash
# Revert to previous commit
git revert HEAD
git push origin main
```

---

## Launch Checklist

### Pre-Deploy
- [ ] Run `npm run build` successfully
- [ ] Test production build locally
- [ ] All tests passing
- [ ] Environment variables configured
- [ ] Database migrations ready

### Deploy
- [ ] Deploy frontend
- [ ] Deploy backend
- [ ] Run database migrations
- [ ] Verify deployment
- [ ] Test critical flows

### Post-Deploy
- [ ] Monitor error rates
- [ ] Check analytics
- [ ] Test from different locations
- [ ] Verify SSL certificate
- [ ] Check mobile experience

---

## Troubleshooting

### Build Fails
```bash
# Clear cache
rm -rf node_modules dist
npm install
npm run build
```

### Environment Variables Not Working
- Check variable names start with `REACT_APP_`
- Rebuild after changing env vars
- Verify in deployment platform

### 404 on Refresh
- Add redirect rules (see Netlify config above)
- Configure server for SPA routing

---

## Cost Estimates

### Minimal Setup (Free Tier)
- **Hosting:** Vercel/Netlify (Free)
- **Database:** Supabase (Free)
- **CDN:** CloudFlare (Free)
- **Monitoring:** UptimeRobot (Free)
- **Total:** $0/month

### Production Setup
- **Hosting:** Vercel Pro ($20/month)
- **Database:** Supabase Pro ($25/month)
- **Email:** SendGrid ($15/month)
- **Monitoring:** Sentry ($26/month)
- **Total:** ~$86/month

### Scale (1000+ users)
- **Hosting:** Vercel Pro ($20/month)
- **Database:** Supabase Pro ($25/month)
- **CDN:** CloudFlare Pro ($20/month)
- **Email:** SendGrid ($90/month)
- **Monitoring:** Sentry ($99/month)
- **Total:** ~$254/month

---

## 🎉 You're Ready to Deploy!

Follow the steps for your chosen platform and you'll be live in minutes.

**Remember:**
- Start with free tiers
- Scale as you grow
- Monitor everything
- Have a rollback plan
- Test thoroughly before launch

**Good luck! 🚀**
