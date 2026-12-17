import { SITE_CONFIG } from '../config/site';
import { CATEGORIES, getCategoryBySlug } from '../data/categories';
import { getCityBySlug } from '../data/cities';
import { FAQ_ITEMS } from '../data/faq';
import { getProductBySlug, PRODUCTS } from '../data/products';
import { SeoMetadata } from '../types';

export function buildOrganizationSchema() {
  return {
    '@type': 'SportingGoodsStore',
    '@id': `${SITE_CONFIG.siteUrl}/#organization`,
    name: SITE_CONFIG.brandName,
    url: SITE_CONFIG.siteUrl,
    logo: `${SITE_CONFIG.siteUrl}/images/whey-isolate.jpg`,
    image: `${SITE_CONFIG.siteUrl}${SITE_CONFIG.defaultOgImage}`,
    telephone: SITE_CONFIG.phoneIntl,
    email: SITE_CONFIG.email,
    priceRange: '200 DH - 1500 DH',
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE_CONFIG.city,
      addressRegion: SITE_CONFIG.region,
      addressCountry: 'MA',
    },
    areaServed: [
      { '@type': 'City', name: 'Marrakech' },
      { '@type': 'City', name: 'Casablanca' },
      { '@type': 'City', name: 'Rabat' },
      { '@type': 'City', name: 'Agadir' },
      { '@type': 'City', name: 'Tanger' },
      { '@type': 'City', name: 'Fès' },
      { '@type': 'Country', name: 'Morocco' },
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '09:00',
        closes: '23:00',
      },
    ],
    sameAs: Object.values(SITE_CONFIG.social),
  };
}

export function buildWebSiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_CONFIG.siteUrl}/#website`,
    url: SITE_CONFIG.siteUrl,
    name: SITE_CONFIG.brandName,
    inLanguage: 'fr-MA',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_CONFIG.siteUrl}/boutique?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildFaqSchema() {
  return {
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_CONFIG.siteUrl}${item.path === '/' ? '' : item.path}`,
    })),
  };
}

export function getSeoForPath(pathname: string): SeoMetadata {
  const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');

  if (cleanPath === '/') {
    return {
      title: 'Protein Store Maroc | Whey Protéine, Créatine & Gainer • Livraison 24h Marrakech & Maroc',
      description:
        'N°1 des compléments alimentaires et nutrition sportive au Maroc. Whey Isolate, Créatine Monohydrate, Mass Gainer importés USA/UE. Paiement à la livraison (COD) 24-48h depuis Marrakech.',
      canonicalPath: '/',
      ogType: 'website',
      ogImage: SITE_CONFIG.defaultOgImage,
      ogImageAlt: 'Protein Store Maroc - Whey Isolate, Créatine & Shaker',
      keywords: [
        'protéine maroc',
        'whey isolate maroc',
        'compléments alimentaires maroc',
        'protéine marrakech',
        'créatine maroc prix',
        'mass gainer maroc',
        'nutrition sportive maroc cod',
      ],
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@graph': [
            buildOrganizationSchema(),
            buildWebSiteSchema(),
            buildFaqSchema(),
          ],
        },
      ],
    };
  }

  if (cleanPath === '/boutique') {
    return {
      title: 'Boutique Compléments Alimentaires Maroc | Catalogue Complet - Protein Store Maroc',
      description:
        'Découvrez notre catalogue complet de Whey Protéine, Créatine, Mass Gainer, Pre-Workout et Brûleurs de graisse au Maroc. Livraison gratuite dès 600 DH et paiement à la livraison.',
      canonicalPath: '/boutique',
      ogType: 'website',
      ogImage: SITE_CONFIG.defaultOgImage,
      keywords: ['catalogue protéine maroc', 'acheter whey maroc', 'boutique musculation marrakech'],
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@graph': [
            buildOrganizationSchema(),
            buildBreadcrumbSchema([
              { name: 'Accueil', path: '/' },
              { name: 'Boutique', path: '/boutique' },
            ]),
            {
              '@type': 'ItemList',
              name: 'Catalogue Protein Store Maroc',
              numberOfItems: PRODUCTS.length,
              itemListElement: PRODUCTS.map((p, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                url: `${SITE_CONFIG.siteUrl}/produit/${p.slug}`,
                name: p.shortName,
              })),
            },
          ],
        },
      ],
    };
  }

  if (cleanPath.startsWith('/categorie/')) {
    const slug = cleanPath.replace('/categorie/', '');
    const category = getCategoryBySlug(slug);
    if (category) {
      const catProducts = PRODUCTS.filter((p) => p.category === category.slug);
      return {
        title: category.seoTitle,
        description: category.seoDescription,
        canonicalPath: `/categorie/${category.slug}`,
        ogType: 'website',
        ogImage: category.image,
        keywords: [category.name.toLowerCase(), `${category.name.toLowerCase()} maroc`, 'marrakech'],
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@graph': [
              buildOrganizationSchema(),
              buildBreadcrumbSchema([
                { name: 'Accueil', path: '/' },
                { name: 'Boutique', path: '/boutique' },
                { name: category.name, path: `/categorie/${category.slug}` },
              ]),
              {
                '@type': 'ItemList',
                name: category.name,
                numberOfItems: catProducts.length,
                itemListElement: catProducts.map((p, i) => ({
                  '@type': 'ListItem',
                  position: i + 1,
                  url: `${SITE_CONFIG.siteUrl}/produit/${p.slug}`,
                  name: p.shortName,
                })),
              },
            ],
          },
        ],
      };
    }
  }

  if (cleanPath.startsWith('/produit/')) {
    const slug = cleanPath.replace('/produit/', '');
    const product = getProductBySlug(slug);
    if (product) {
      return {
        title: `${product.shortName} Maroc | Prix ${product.price} DH • Livraison 24h COD`,
        description: `${product.shortDescription} Commandez ${product.shortName} (${product.brand}) au Maroc à ${product.price} DH. Paiement cash à la livraison depuis Marrakech.`,
        canonicalPath: `/produit/${product.slug}`,
        ogType: 'product',
        ogImage: product.image,
        ogImageAlt: `${product.shortName} - Protein Store Maroc`,
        keywords: product.keywords,
        productMeta: {
          priceAmount: product.price,
          priceCurrency: SITE_CONFIG.currencyISO,
          availability: product.stock > 0 ? 'in stock' : 'out of stock',
          brand: product.brand,
        },
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@graph': [
              buildOrganizationSchema(),
              buildBreadcrumbSchema([
                { name: 'Accueil', path: '/' },
                { name: product.categoryLabel, path: `/categorie/${product.category}` },
                { name: product.shortName, path: `/produit/${product.slug}` },
              ]),
              {
                '@type': 'Product',
                name: product.name,
                image: product.gallery.map((img) => `${SITE_CONFIG.siteUrl}${img}`),
                description: product.description,
                sku: product.id.toUpperCase(),
                brand: {
                  '@type': 'Brand',
                  name: product.brand,
                },
                aggregateRating: {
                  '@type': 'AggregateRating',
                  ratingValue: product.rating,
                  reviewCount: product.reviewCount,
                },
                offers: {
                  '@type': 'Offer',
                  url: `${SITE_CONFIG.siteUrl}/produit/${product.slug}`,
                  priceCurrency: SITE_CONFIG.currencyISO,
                  price: product.price,
                  availability: product.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
                  itemCondition: 'https://schema.org/NewCondition',
                  seller: {
                    '@type': 'Organization',
                    name: SITE_CONFIG.brandName,
                  },
                  shippingDetails: {
                    '@type': 'OfferShippingDetails',
                    shippingDestination: {
                      '@type': 'DefinedRegion',
                      addressCountry: 'MA',
                    },
                    deliveryTime: {
                      '@type': 'ShippingDeliveryTime',
                      handlingTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 1, unitCode: 'DAY' },
                      transitTime: { '@type': 'QuantitativeValue', minValue: 1, maxValue: 2, unitCode: 'DAY' },
                    },
                  },
                },
              },
            ],
          },
        ],
      };
    }
  }

  if (cleanPath.startsWith('/livraison/')) {
    const citySlug = cleanPath.replace('/livraison/', '');
    const city = getCityBySlug(citySlug);
    if (city) {
      return {
        title: `Protéines & Compléments Alimentaires à ${city.name} | Livraison ${city.isHub ? 'Express 2-4h' : '24h-48h'} COD`,
        description: `Achetez votre Whey Isolate, Créatine et Mass Gainer à ${city.name} (${city.region}). ${city.deliveryTime}. Paiement à la livraison et vérification du colis avant paiement.`,
        canonicalPath: `/livraison/${city.slug}`,
        ogType: 'website',
        ogImage: SITE_CONFIG.defaultOgImage,
        keywords: city.localKeywords,
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@graph': [
              buildOrganizationSchema(),
              buildBreadcrumbSchema([
                { name: 'Accueil', path: '/' },
                { name: `Livraison ${city.name}`, path: `/livraison/${city.slug}` },
              ]),
              {
                '@type': 'Service',
                serviceType: `Livraison de compléments alimentaires à ${city.name}`,
                provider: { '@id': `${SITE_CONFIG.siteUrl}/#organization` },
                areaServed: {
                  '@type': 'City',
                  name: city.name,
                },
                description: city.localIntro,
              },
            ],
          },
        ],
      };
    }
  }

  if (cleanPath === '/faq') {
    return {
      title: 'Foire Aux Questions (FAQ) & Centre d’Aide | Protein Store Maroc',
      description:
        'Réponses sur l’authenticité USA/UE, les délais de livraison au Maroc (24-48h), la livraison gratuite dès 600 DH et le paiement à la livraison avec ouverture de colis.',
      canonicalPath: '/faq',
      ogType: 'website',
      ogImage: SITE_CONFIG.defaultOgImage,
      keywords: ['faq protein store maroc', 'paiement à la livraison protéine maroc', 'authenticité whey maroc'],
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@graph': [
            buildOrganizationSchema(),
            buildBreadcrumbSchema([
              { name: 'Accueil', path: '/' },
              { name: 'FAQ / Centre d’Aide', path: '/faq' },
            ]),
            buildFaqSchema(),
          ],
        },
      ],
    };
  }

  if (cleanPath === '/contact') {
    return {
      title: 'Conseil Coach & Commande WhatsApp | Protein Store Maroc (Marrakech)',
      description:
        'Contactez nos experts en nutrition sportive à Marrakech et partout au Maroc au 06 04 47 38 51 (7j/7 de 9h à 23h). Conseil Whey, Créatine et suivi livraison COD.',
      canonicalPath: '/contact',
      ogType: 'website',
      ogImage: SITE_CONFIG.defaultOgImage,
      keywords: ['contact protein store maroc', 'whatsapp protéine marrakech', 'coach nutrition maroc'],
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@graph': [
            buildOrganizationSchema(),
            buildBreadcrumbSchema([
              { name: 'Accueil', path: '/' },
              { name: 'Contact & Conseil WhatsApp', path: '/contact' },
            ]),
          ],
        },
      ],
    };
  }

  // Fallback
  return {
    title: 'Page Introuvable | Protein Store Maroc',
    description: 'Découvrez nos compléments alimentaires et protéines authentiques au Maroc.',
    canonicalPath: cleanPath,
    ogType: 'website',
    ogImage: SITE_CONFIG.defaultOgImage,
    keywords: CATEGORIES.map((c) => c.name.toLowerCase()),
  };
}
