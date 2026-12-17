import { useEffect } from 'react';
import { SITE_CONFIG } from '../config/site';
import { SeoMetadata } from '../types';

function upsertMeta(attrName: 'name' | 'property', attrValue: string, content: string) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let el = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function SeoHead({ seo }: { seo: SeoMetadata }) {
  useEffect(() => {
    if (typeof document === 'undefined') return;

    const canonicalUrl = `${SITE_CONFIG.siteUrl}${seo.canonicalPath === '/' ? '' : seo.canonicalPath}`;
    const imageUrl = `${SITE_CONFIG.siteUrl}${seo.ogImage || SITE_CONFIG.defaultOgImage}`;

    document.title = seo.title;
    upsertCanonical(canonicalUrl);
    upsertMeta('name', 'description', seo.description);
    upsertMeta(
      'name',
      'robots',
      'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );
    if (seo.keywords?.length) {
      upsertMeta('name', 'keywords', seo.keywords.join(', '));
    }

    // OpenGraph (Facebook, WhatsApp, Pinterest, TikTok)
    upsertMeta('property', 'og:type', seo.ogType || 'website');
    upsertMeta('property', 'og:locale', SITE_CONFIG.defaultLocale);
    upsertMeta('property', 'og:site_name', SITE_CONFIG.brandName);
    upsertMeta('property', 'og:title', seo.title);
    upsertMeta('property', 'og:description', seo.description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', imageUrl);
    upsertMeta('property', 'og:image:alt', seo.ogImageAlt || seo.title);

    // Twitter / X Cards
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', seo.title);
    upsertMeta('name', 'twitter:description', seo.description);
    upsertMeta('name', 'twitter:image', imageUrl);

    // Product Rich Pins / OpenGraph Product
    if (seo.productMeta) {
      upsertMeta('property', 'product:price:amount', String(seo.productMeta.priceAmount));
      upsertMeta('property', 'product:price:currency', seo.productMeta.priceCurrency);
      upsertMeta('property', 'product:availability', seo.productMeta.availability);
      upsertMeta('property', 'product:brand', seo.productMeta.brand);
    }

    // Dynamic JSON-LD replacement
    document.head.querySelectorAll('script[data-seo-jsonld="true"]').forEach((node) => node.remove());
    if (seo.jsonLd?.length) {
      seo.jsonLd.forEach((schema) => {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.setAttribute('data-seo-jsonld', 'true');
        script.textContent = JSON.stringify(schema);
        document.head.appendChild(script);
      });
    }
  }, [seo]);

  return null;
}
