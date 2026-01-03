export interface PageMetadata {
  title: string;
  description: string;
  keywords?: string[];
  ogImage?: string;
  canonical?: string;
  noindex?: boolean;
}
export function generateMetaTags(metadata: PageMetadata) {
  const {
    title,
    description,
    keywords = [],
    ogImage = '/og-image.png',
    canonical,
    noindex = false
  } = metadata;
  const baseUrl = 'https://opener.app';
  const fullOgImage = ogImage.startsWith('http') ? ogImage : `${baseUrl}${ogImage}`;
  return {
    // Basic meta tags
    title,
    description,
    keywords: keywords.join(', '),
    // Canonical URL
    ...(canonical && {
      canonical: `${baseUrl}${canonical}`
    }),
    // Robots
    ...(noindex && {
      robots: 'noindex, nofollow'
    }),
    // Open Graph
    openGraph: {
      type: 'website',
      url: canonical ? `${baseUrl}${canonical}` : baseUrl,
      title,
      description,
      siteName: 'Opener',
      images: [{
        url: fullOgImage,
        width: 1200,
        height: 630,
        alt: title
      }],
      locale: 'en_US'
    },
    // Twitter Card
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [fullOgImage],
      creator: '@opener',
      site: '@opener'
    }
  };
}
export function generateStructuredData(type: 'Organization' | 'WebSite' | 'MusicEvent', data: any) {
  const baseUrl = 'https://opener.app';
  const schemas = {
    Organization: {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Opener',
      url: baseUrl,
      logo: `${baseUrl}/logo.png`,
      description: 'Connect musicians with venue promoters for opening act opportunities',
      sameAs: ['https://twitter.com/opener', 'https://facebook.com/opener', 'https://instagram.com/opener', 'https://linkedin.com/company/opener'],
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+1-555-123-4567',
        contactType: 'customer service',
        email: 'support@opener.app',
        availableLanguage: ['English']
      }
    },
    WebSite: {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'Opener',
      url: baseUrl,
      description: 'Connect musicians with venue promoters for opening act opportunities',
      potentialAction: {
        '@type': 'SearchAction',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: `${baseUrl}/browse?q={search_term_string}`
        },
        'query-input': 'required name=search_term_string'
      }
    },
    MusicEvent: {
      '@context': 'https://schema.org',
      '@type': 'MusicEvent',
      name: data.name,
      description: data.description,
      startDate: data.startDate,
      endDate: data.endDate,
      eventStatus: 'https://schema.org/EventScheduled',
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      location: {
        '@type': 'Place',
        name: data.venue,
        address: {
          '@type': 'PostalAddress',
          streetAddress: data.address,
          addressLocality: data.city,
          addressRegion: data.state,
          postalCode: data.zipCode,
          addressCountry: 'US'
        }
      },
      performer: {
        '@type': 'MusicGroup',
        name: data.performer
      },
      offers: {
        '@type': 'Offer',
        price: data.price,
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        url: `${baseUrl}/opening/${data.id}`
      }
    }
  };
  return schemas[type];
}
export function generateBreadcrumbSchema(items: Array<{
  name: string;
  url: string;
}>) {
  const baseUrl = 'https://opener.app';
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${baseUrl}${item.url}`
    }))
  };
}
export function generateFAQSchema(faqs: Array<{
  question: string;
  answer: string;
}>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  };
}