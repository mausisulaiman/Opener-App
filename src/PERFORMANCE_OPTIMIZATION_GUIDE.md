
# Performance Optimization Guide for Opener

## 🚀 Overview

This guide covers implementing top-tier performance optimizations for the Opener application, including SSR, image optimization, code splitting, CDN integration, sitemap generation, and SEO meta tags.

---

## 1. Server-Side Rendering (SSR)

### **Migration from Vite to Next.js**

For production-grade SSR, migrate from Vite (CSR) to Next.js 14+ with App Router.

#### **Setup Next.js**

```bash
npx create-next-app@latest opener-nextjs --typescript --tailwind --app
cd opener-nextjs
```

#### **Project Structure**

```
opener-nextjs/
├── app/
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Landing page (SSR)
│   ├── (auth)/
│   │   ├── login/page.tsx      # Login (SSR)
│   │   └── signup/page.tsx     # Signup (SSR)
│   ├── (dashboard)/
│   │   ├── dashboard/page.tsx  # Dashboard (SSR + CSR)
│   │   ├── browse/page.tsx     # Browse (SSR)
│   │   └── opening/[id]/page.tsx # Opening detail (SSR)
│   ├── api/                    # API routes
│   └── globals.css
├── components/                  # Same as before
├── hooks/                       # Same as before
├── lib/
│   ├── metadata.ts             # SEO metadata
│   └── sitemap.ts              # Sitemap generation
└── public/
    ├── robots.txt
    └── sitemap.xml
```

#### **Root Layout with Metadata**

```typescript
// app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://opener.app'),
  title: {
    default: 'Opener - Find Opening Act Opportunities',
    template: '%s | Opener',
  },
  description: 'Connect musicians with venue promoters for opening act opportunities. Smart matching, flexible payments, and insurance protection.',
  keywords: ['music', 'opening act', 'live music', 'venue booking', 'musicians', 'promoters'],
  authors: [{ name: 'Opener' }],
  creator: 'Opener',
  publisher: 'Opener',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://opener.app',
    title: 'Opener - Find Opening Act Opportunities',
    description: 'Connect musicians with venue promoters for opening act opportunities.',
    siteName: 'Opener',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Opener',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Opener - Find Opening Act Opportunities',
    description: 'Connect musicians with venue promoters for opening act opportunities.',
    creator: '@opener',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'google-site-verification-code',
    yandex: 'yandex-verification-code',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
```

#### **SSR Page Example**

```typescript
// app/browse/page.tsx
import { Metadata } from 'next';
import { BrowsePage } from '@/components/pages/BrowsePage';

export const metadata: Metadata = {
  title: 'Browse Openings',
  description: 'Find the perfect opening act opportunity for your band.',
  openGraph: {
    title: 'Browse Openings | Opener',
    description: 'Find the perfect opening act opportunity for your band.',
  },
};

async function getOpenings() {
  // Fetch from API
  const res = await fetch('https://api.opener.app/openings', {
    next: { revalidate: 60 }, // Revalidate every 60 seconds
  });
  return res.json();
}

export default async function Browse() {
  const openings = await getOpenings();
  
  return <BrowsePage openings={openings} />;
}
```

#### **Dynamic Metadata**

```typescript
// app/opening/[id]/page.tsx
import { Metadata } from 'next';

type Props = {
  params: { id: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const opening = await fetch(`https://api.opener.app/openings/${params.id}`).then(res => res.json());
  
  return {
    title: `${opening.headliner} at ${opening.venue}`,
    description: `Opening act opportunity for ${opening.headliner} on ${opening.date}. ${opening.genre.join(', ')} - ${opening.compensation}`,
    openGraph: {
      title: `${opening.headliner} at ${opening.venue}`,
      description: `Opening act opportunity for ${opening.headliner}`,
      images: [opening.image || '/default-og.png'],
    },
  };
}

export default async function OpeningDetail({ params }: Props) {
  const opening = await fetch(`https://api.opener.app/openings/${params.id}`).then(res => res.json());
  
  return <OpeningDetailPage opening={opening} />;
}
```

---

## 2. Image Optimization

### **Next.js Image Component**

```typescript
// components/OptimizedImage.tsx
import Image from 'next/image';

interface OptimizedImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  priority?: boolean;
  className?: string;
}

export function OptimizedImage({
  src,
  alt,
  width = 800,
  height = 600,
  priority = false,
  className,
}: OptimizedImageProps) {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      className={className}
      placeholder="blur"
      blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCwAB//2Q=="
      loading={priority ? 'eager' : 'lazy'}
      quality={85}
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
    />
  );
}
```

### **Image Optimization Config**

```javascript
// next.config.js
module.exports = {
  images: {
    domains: ['cdn.opener.app', 'images.unsplash.com'],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60,
  },
};
```

### **Cloudinary Integration**

```typescript
// lib/cloudinary.ts
export function getOptimizedImageUrl(
  publicId: string,
  options: {
    width?: number;
    height?: number;
    quality?: number;
    format?: 'auto' | 'webp' | 'avif';
  } = {}
) {
  const {
    width = 800,
    height,
    quality = 85,
    format = 'auto',
  } = options;

  const transformations = [
    `w_${width}`,
    height && `h_${height}`,
    `q_${quality}`,
    `f_${format}`,
    'c_fill',
    'g_auto',
  ].filter(Boolean).join(',');

  return `https://res.cloudinary.com/opener/image/upload/${transformations}/${publicId}`;
}
```

---

## 3. Code Splitting

### **Dynamic Imports**

```typescript
// app/dashboard/page.tsx
import dynamic from 'next/dynamic';
import { Suspense } from 'react';

// Lazy load heavy components
const ArtistAnalytics = dynamic(() => import('@/components/ArtistAnalytics'), {
  loading: () => <AnalyticsSkeleton />,
  ssr: false, // Client-side only
});

const PromoterAnalytics = dynamic(() => import('@/components/PromoterAnalytics'), {
  loading: () => <AnalyticsSkeleton />,
  ssr: false,
});

// Lazy load modals
const UpgradeModal = dynamic(() => import('@/components/UpgradeModal'), {
  ssr: false,
});

export default function Dashboard() {
  return (
    <div>
      <Suspense fallback={<DashboardSkeleton />}>
        <DashboardContent />
      </Suspense>
      
      <Suspense fallback={<AnalyticsSkeleton />}>
        <ArtistAnalytics />
      </Suspense>
    </div>
  );
}
```

### **Route-Based Code Splitting**

Next.js automatically code-splits by route. Each page is a separate chunk.

```typescript
// Automatic code splitting
app/
  ├── page.tsx          → landing.chunk.js
  ├── browse/page.tsx   → browse.chunk.js
  ├── dashboard/page.tsx → dashboard.chunk.js
```

### **Component-Level Splitting**

```typescript
// components/LazyComponents.tsx
import dynamic from 'next/dynamic';

export const LazyVideoPlayer = dynamic(() => import('./VideoPlayer'), {
  loading: () => <div>Loading video...</div>,
  ssr: false,
});

export const LazyChart = dynamic(() => import('./Chart'), {
  loading: () => <ChartSkeleton />,
  ssr: false,
});

export const LazyMap = dynamic(() => import('./Map'), {
  loading: () => <MapSkeleton />,
  ssr: false,
});
```

---

## 4. CDN Integration

### **Cloudflare CDN Setup**

```javascript
// next.config.js
module.exports = {
  assetPrefix: process.env.NODE_ENV === 'production' 
    ? 'https://cdn.opener.app'
    : '',
  
  async headers() {
    return [
      {
        source: '/:all*(svg|jpg|png|webp|avif)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/_next/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};
```

### **Static Asset Optimization**

```typescript
// public/
├── fonts/
│   ├── inter-var.woff2        # Self-hosted fonts
│   └── inter-var-latin.woff2
├── images/
│   ├── logo.svg
│   ├── og-image.png
│   └── favicon.ico
└── videos/
    └── hero-bg.mp4
```

### **Font Optimization**

```typescript
// app/layout.tsx
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
  preload: true,
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
```

---

## 5. Sitemap Generation

### **Dynamic Sitemap**

```typescript
// app/sitemap.ts
import { MetadataRoute } from 'next';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://opener.app';
  
  // Static pages
  const staticPages = [
    '',
    '/about',
    '/how-it-works',
    '/pricing',
    '/faq',
    '/terms',
    '/privacy',
    '/login',
    '/signup',
  ].map(route => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  // Dynamic pages - Openings
  const openings = await fetch('https://api.opener.app/openings').then(res => res.json());
  const openingPages = openings.map((opening: any) => ({
    url: `${baseUrl}/opening/${opening.id}`,
    lastModified: new Date(opening.updatedAt),
    changeFrequency: 'daily' as const,
    priority: 0.7,
  }));

  // Dynamic pages - Artists
  const artists = await fetch('https://api.opener.app/artists').then(res => res.json());
  const artistPages = artists.map((artist: any) => ({
    url: `${baseUrl}/artist/${artist.id}`,
    lastModified: new Date(artist.updatedAt),
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }));

  return [...staticPages, ...openingPages, ...artistPages];
}
```

### **Robots.txt**

```typescript
// app/robots.ts
import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/admin/', '/dashboard/'],
      },
      {
        userAgent: 'Googlebot',
        allow: '/',
        disallow: ['/api/', '/admin/'],
      },
    ],
    sitemap: 'https://opener.app/sitemap.xml',
  };
}
```

---

## 6. SEO Meta Tags

### **Structured Data (JSON-LD)**

```typescript
// components/StructuredData.tsx
export function OpeningStructuredData({ opening }: { opening: any }) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'MusicEvent',
    name: `${opening.headliner} at ${opening.venue}`,
    description: opening.description,
    startDate: opening.date,
    location: {
      '@type': 'Place',
      name: opening.venue,
      address: {
        '@type': 'PostalAddress',
        addressLocality: opening.city,
        addressRegion: opening.state,
      },
    },
    performer: {
      '@type': 'MusicGroup',
      name: opening.headliner,
    },
    offers: {
      '@type': 'Offer',
      price: opening.amount,
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
```

### **Organization Schema**

```typescript
// components/OrganizationSchema.tsx
export function OrganizationSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Opener',
    url: 'https://opener.app',
    logo: 'https://opener.app/logo.png',
    description: 'Connect musicians with venue promoters for opening act opportunities',
    sameAs: [
      'https://twitter.com/opener',
      'https://facebook.com/opener',
      'https://instagram.com/opener',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+1-555-123-4567',
      contactType: 'customer service',
      email: 'support@opener.app',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
```

---

## 7. Performance Monitoring

### **Web Vitals Tracking**

```typescript
// app/layout.tsx
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
```

### **Custom Web Vitals**

```typescript
// lib/vitals.ts
import { onCLS, onFID, onFCP, onLCP, onTTFB } from 'web-vitals';

export function reportWebVitals() {
  onCLS(console.log);
  onFID(console.log);
  onFCP(console.log);
  onLCP(console.log);
  onTTFB(console.log);
}
```

---

## 8. Build Optimization

### **Next.js Config**

```javascript
// next.config.js
module.exports = {
  reactStrictMode: true,
  swcMinify: true,
  compress: true,
  
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  
  experimental: {
    optimizeCss: true,
    optimizePackageImports: ['lucide-react'],
  },
  
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
      };
    }
    return config;
  },
};
```

---

## 9. Deployment Checklist

### **Pre-Deployment**

- [ ] Enable SSR for all public pages
- [ ] Optimize all images (WebP/AVIF)
- [ ] Implement code splitting
- [ ] Configure CDN (Cloudflare/Vercel)
- [ ] Generate sitemap
- [ ] Add meta tags to all pages
- [ ] Add structured data
- [ ] Enable compression
- [ ] Minify CSS/JS
- [ ] Remove console.logs

### **Post-Deployment**

- [ ] Test Core Web Vitals
- [ ] Check Lighthouse score (>90)
- [ ] Verify sitemap.xml
- [ ] Test robots.txt
- [ ] Check meta tags
- [ ] Verify CDN caching
- [ ] Monitor performance
- [ ] Set up alerts

---

## 10. Performance Targets

### **Core Web Vitals**

- **LCP (Largest Contentful Paint):** < 2.5s
- **FID (First Input Delay):** < 100ms
- **CLS (Cumulative Layout Shift):** < 0.1
- **TTFB (Time to First Byte):** < 600ms
- **FCP (First Contentful Paint):** < 1.8s

### **Lighthouse Scores**

- **Performance:** 90+
- **Accessibility:** 95+
- **Best Practices:** 95+
- **SEO:** 100

### **Bundle Sizes**

- **Initial JS:** < 200KB
- **Initial CSS:** < 50KB
- **Total Page Size:** < 1MB
- **Image Sizes:** < 100KB each

---

## 11. Monitoring & Analytics

### **Tools**

- **Vercel Analytics:** Real-time performance
- **Google Analytics 4:** User behavior
- **Sentry:** Error tracking
- **LogRocket:** Session replay
- **Lighthouse CI:** Automated audits

### **Alerts**

- LCP > 3s
- FID > 150ms
- CLS > 0.15
- Error rate > 1%
- Downtime > 1 minute

---

This comprehensive guide ensures Opener achieves top-tier performance with SSR, optimized images, code splitting, CDN integration, SEO-friendly sitemaps, and rich meta tags! 🚀
