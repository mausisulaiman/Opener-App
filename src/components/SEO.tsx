import React, { useEffect, createElement } from 'react';
import { useLocation } from 'react-router-dom';
interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article' | 'profile';
  author?: string;
  publishedTime?: string;
  modifiedTime?: string;
  noindex?: boolean;
  canonical?: string;
}
export function SEO({
  title = 'Opener - Connect Artists with Opening Act Opportunities',
  description = 'The professional platform connecting independent artists with real opening act opportunities. No agents, no middlemen—just direct connections with promoters and headliners.',
  keywords = 'opening act, music booking, artist opportunities, live music, concert booking, music promoters, touring artists, music venues',
  image = 'https://opener.com/og-image.jpg',
  url,
  type = 'website',
  author,
  publishedTime,
  modifiedTime,
  noindex = false,
  canonical
}: SEOProps) {
  const location = useLocation();
  const currentUrl = url || `https://opener.com${location.pathname}`;
  const canonicalUrl = canonical || currentUrl;
  useEffect(() => {
    // Update document title
    document.title = title;
    // Helper function to set or update meta tags
    const setMetaTag = (name: string, content: string, isProperty = false) => {
      const attribute = isProperty ? 'property' : 'name';
      let element = document.querySelector(`meta[${attribute}="${name}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };
    // Helper function to set link tags
    const setLinkTag = (rel: string, href: string) => {
      let element = document.querySelector(`link[rel="${rel}"]`);
      if (!element) {
        element = document.createElement('link');
        element.setAttribute('rel', rel);
        document.head.appendChild(element);
      }
      element.setAttribute('href', href);
    };
    // Basic meta tags
    setMetaTag('description', description);
    setMetaTag('keywords', keywords);
    // Robots meta tag
    if (noindex) {
      setMetaTag('robots', 'noindex, nofollow');
    } else {
      setMetaTag('robots', 'index, follow');
    }
    // Canonical URL
    setLinkTag('canonical', canonicalUrl);
    // Open Graph meta tags
    setMetaTag('og:title', title, true);
    setMetaTag('og:description', description, true);
    setMetaTag('og:image', image, true);
    setMetaTag('og:url', currentUrl, true);
    setMetaTag('og:type', type, true);
    setMetaTag('og:site_name', 'Opener', true);
    // Twitter Card meta tags
    setMetaTag('twitter:card', 'summary_large_image');
    setMetaTag('twitter:title', title);
    setMetaTag('twitter:description', description);
    setMetaTag('twitter:image', image);
    setMetaTag('twitter:site', '@opener');
    setMetaTag('twitter:creator', '@opener');
    // Article-specific meta tags
    if (type === 'article') {
      if (author) setMetaTag('article:author', author, true);
      if (publishedTime) setMetaTag('article:published_time', publishedTime, true);
      if (modifiedTime) setMetaTag('article:modified_time', modifiedTime, true);
    }
    // Additional SEO meta tags
    setMetaTag('viewport', 'width=device-width, initial-scale=1.0, maximum-scale=5.0');
    setMetaTag('theme-color', '#6366f1'); // Indigo-600
    setMetaTag('apple-mobile-web-app-capable', 'yes');
    setMetaTag('apple-mobile-web-app-status-bar-style', 'default');
    setMetaTag('format-detection', 'telephone=no');
  }, [title, description, keywords, image, currentUrl, canonicalUrl, type, author, publishedTime, modifiedTime, noindex]);
  return null; // This component doesn't render anything
}
// Structured Data (JSON-LD) component
interface StructuredDataProps {
  type: 'Organization' | 'WebSite' | 'WebPage' | 'Article' | 'BreadcrumbList' | 'FAQPage';
  data: Record<string, any>;
}
export function StructuredData({
  type,
  data
}: StructuredDataProps) {
  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': type,
      ...data
    });
    // Remove existing structured data of the same type
    const existing = document.querySelector(`script[type="application/ld+json"][data-type="${type}"]`);
    if (existing) {
      existing.remove();
    }
    script.setAttribute('data-type', type);
    document.head.appendChild(script);
    return () => {
      script.remove();
    };
  }, [type, data]);
  return null;
}
// Organization structured data for the whole site
export function OrganizationStructuredData() {
  return <StructuredData type="Organization" data={{
    name: 'Opener',
    url: 'https://opener.com',
    logo: 'https://opener.com/logo.png',
    description: 'The professional platform connecting independent artists with real opening act opportunities.',
    sameAs: ['https://twitter.com/opener', 'https://facebook.com/opener', 'https://instagram.com/opener', 'https://linkedin.com/company/opener'],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+1-555-OPENER',
      contactType: 'customer service',
      email: 'support@opener.com',
      availableLanguage: ['en', 'es', 'fr', 'de', 'ja', 'pt']
    }
  }} />;
}
// WebSite structured data with search functionality
export function WebSiteStructuredData() {
  return <StructuredData type="WebSite" data={{
    name: 'Opener',
    url: 'https://opener.com',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://opener.com/browse?q={search_term_string}'
      },
      'query-input': 'required name=search_term_string'
    }
  }} />;
}