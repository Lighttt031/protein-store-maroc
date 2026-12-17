import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppRoutes } from './App';
import { SITE_CONFIG } from './config/site';
import { CATEGORIES } from './data/categories';
import { MOROCCAN_CITIES } from './data/cities';
import { PRODUCTS } from './data/products';
import { SeoMetadata } from './types';
import { getSeoForPath } from './utils/seo';

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildHeadHtml(seo: SeoMetadata): string {
  const canonicalUrl = `${SITE_CONFIG.siteUrl}${seo.canonicalPath === '/' ? '' : seo.canonicalPath}`;
  const imageUrl = `${SITE_CONFIG.siteUrl}${seo.ogImage || SITE_CONFIG.defaultOgImage}`;
  const tags: string[] = [
    `<title>${escapeAttr(seo.title)}</title>`,
    `<meta name="description" content="${escapeAttr(seo.description)}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />`,
    `<link rel="canonical" href="${escapeAttr(canonicalUrl)}" />`,
  ];

  if (seo.keywords?.length) {
    tags.push(`<meta name="keywords" content="${escapeAttr(seo.keywords.join(', '))}" />`);
  }

  // OpenGraph (Google Discover, WhatsApp, Facebook, Pinterest, TikTok)
  tags.push(`<meta property="og:type" content="${escapeAttr(seo.ogType || 'website')}" />`);
  tags.push(`<meta property="og:locale" content="${SITE_CONFIG.defaultLocale}" />`);
  tags.push(`<meta property="og:site_name" content="${escapeAttr(SITE_CONFIG.brandName)}" />`);
  tags.push(`<meta property="og:title" content="${escapeAttr(seo.title)}" />`);
  tags.push(`<meta property="og:description" content="${escapeAttr(seo.description)}" />`);
  tags.push(`<meta property="og:url" content="${escapeAttr(canonicalUrl)}" />`);
  tags.push(`<meta property="og:image" content="${escapeAttr(imageUrl)}" />`);
  tags.push(`<meta property="og:image:alt" content="${escapeAttr(seo.ogImageAlt || seo.title)}" />`);

  // Twitter / X
  tags.push(`<meta name="twitter:card" content="summary_large_image" />`);
  tags.push(`<meta name="twitter:title" content="${escapeAttr(seo.title)}" />`);
  tags.push(`<meta name="twitter:description" content="${escapeAttr(seo.description)}" />`);
  tags.push(`<meta name="twitter:image" content="${escapeAttr(imageUrl)}" />`);

  if (seo.productMeta) {
    tags.push(
      `<meta property="product:price:amount" content="${seo.productMeta.priceAmount}" />`,
      `<meta property="product:price:currency" content="${seo.productMeta.priceCurrency}" />`,
      `<meta property="product:availability" content="${seo.productMeta.availability}" />`,
      `<meta property="product:brand" content="${escapeAttr(seo.productMeta.brand)}" />`
    );
  }

  if (seo.jsonLd?.length) {
    seo.jsonLd.forEach((schema) => {
      tags.push(
        `<script type="application/ld+json" data-seo-jsonld="true">${JSON.stringify(schema)}</script>`
      );
    });
  }

  return tags.join('\n    ');
}

export function getAllStaticRoutes(): string[] {
  return [
    '/',
    '/boutique',
    '/faq',
    '/contact',
    ...CATEGORIES.map((c) => `/categorie/${c.slug}`),
    ...PRODUCTS.map((p) => `/produit/${p.slug}`),
    ...MOROCCAN_CITIES.map((city) => `/livraison/${city.slug}`),
  ];
}

export function renderRoute(url: string) {
  const seo = getSeoForPath(url);
  const baseUrl = import.meta.env.BASE_URL || '/';
  const normalizedBase = baseUrl === '/' ? '/' : baseUrl.replace(/\/+$/, '');
  const location =
    normalizedBase === '/' ? url : `${normalizedBase}${url === '/' ? '' : url}`;

  const html = renderToString(
    <StaticRouter basename={normalizedBase} location={location}>
      <AppRoutes />
    </StaticRouter>
  );
  const headTags = buildHeadHtml(seo);
  return { html, headTags, seo };
}

export function getSitemapEntries() {
  const today = new Date().toISOString().split('T')[0];
  const entries: { loc: string; priority: string; changefreq: string; image?: string }[] = [
    { loc: `${SITE_CONFIG.siteUrl}/`, priority: '1.0', changefreq: 'daily', image: `${SITE_CONFIG.siteUrl}${SITE_CONFIG.defaultOgImage}` },
    { loc: `${SITE_CONFIG.siteUrl}/boutique`, priority: '0.9', changefreq: 'daily' },
    { loc: `${SITE_CONFIG.siteUrl}/faq`, priority: '0.7', changefreq: 'monthly' },
    { loc: `${SITE_CONFIG.siteUrl}/contact`, priority: '0.7', changefreq: 'monthly' },
  ];

  CATEGORIES.forEach((cat) => {
    entries.push({
      loc: `${SITE_CONFIG.siteUrl}/categorie/${cat.slug}`,
      priority: '0.85',
      changefreq: 'weekly',
      image: `${SITE_CONFIG.siteUrl}${cat.image}`,
    });
  });

  PRODUCTS.forEach((prod) => {
    entries.push({
      loc: `${SITE_CONFIG.siteUrl}/produit/${prod.slug}`,
      priority: '0.9',
      changefreq: 'weekly',
      image: `${SITE_CONFIG.siteUrl}${prod.image}`,
    });
  });

  MOROCCAN_CITIES.forEach((city) => {
    entries.push({
      loc: `${SITE_CONFIG.siteUrl}/livraison/${city.slug}`,
      priority: '0.8',
      changefreq: 'monthly',
    });
  });

  return { today, entries, siteUrl: SITE_CONFIG.siteUrl };
}
