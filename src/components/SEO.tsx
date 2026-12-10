import { useEffect } from 'react';

const SITE_ORIGIN = 'https://godriveify.com';
const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/static/godriveify-logo.jpg`;

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  canonical?: string;
  ogImage?: string;
  ogType?: string;
  robots?: string;
  schema?: Record<string, any> | Record<string, any>[];
}

function resolveCanonicalUrl(canonical?: string): string {
  if (canonical) return canonical;
  if (typeof window === 'undefined') return `${SITE_ORIGIN}/`;
  const cleanPath =
    window.location.pathname === '/'
      ? '/'
      : window.location.pathname.replace(/\/+$/, '');
  return `${SITE_ORIGIN}${cleanPath}`;
}

function resolveOgImage(ogImage?: string): string {
  if (!ogImage) return DEFAULT_OG_IMAGE;
  if (/^https?:\/\//i.test(ogImage)) return ogImage;
  return `${SITE_ORIGIN}${ogImage.startsWith('/') ? ogImage : `/${ogImage}`}`;
}

export default function SEO({
  title,
  description,
  keywords,
  canonical,
  ogImage,
  ogType = 'website',
  robots = 'index, follow',
  schema,
}: SEOProps) {
  useEffect(() => {
    const resolvedCanonical = resolveCanonicalUrl(canonical);
    const resolvedImage = resolveOgImage(ogImage);

    // 1. Dynamic document title
    document.title = title;

    // Helper function to update/create meta tags dynamically
    const updateMeta = (name: string, content: string, isProperty = false) => {
      const searchAttr = isProperty ? 'property' : 'name';
      let element = document.querySelector(`meta[${searchAttr}="${name}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(searchAttr, name);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // 2. Base Description, Keywords & Robots SEO
    updateMeta('description', description);
    updateMeta('robots', robots);
    if (keywords) {
      updateMeta('keywords', keywords);
    }

    // 3. Open Graph (OG) Facebook & Telegram optimization
    updateMeta('og:title', title, true);
    updateMeta('og:description', description, true);
    updateMeta('og:image', resolvedImage, true);
    updateMeta('og:type', ogType, true);
    updateMeta('og:url', resolvedCanonical, true);

    // 4. Twitter optimization
    updateMeta('twitter:title', title);
    updateMeta('twitter:description', description);
    updateMeta('twitter:image', resolvedImage);

    // 5. Canonical link tag configuration
    let linkElement = document.querySelector('link[rel="canonical"]');
    if (!linkElement) {
      linkElement = document.createElement('link');
      linkElement.setAttribute('rel', 'canonical');
      document.head.appendChild(linkElement);
    }
    linkElement.setAttribute('href', resolvedCanonical);

    // 6. JSON-LD Structured Data Schema Insertion
    const existingSchema = document.getElementById('seo-schema-jsonld');
    if (existingSchema) {
      existingSchema.remove();
    }

    if (schema) {
      const script = document.createElement('script');
      script.id = 'seo-schema-jsonld';
      script.type = 'application/ld+json';
      script.innerHTML = JSON.stringify(schema);
      document.head.appendChild(script);
    }

    // Cleanup schemas on page transitions
    return () => {
      const existingSchemaOnUnmount = document.getElementById('seo-schema-jsonld');
      if (existingSchemaOnUnmount) {
        existingSchemaOnUnmount.remove();
      }
    };
  }, [title, description, keywords, canonical, ogImage, ogType, robots, schema]);

  return null;
}
