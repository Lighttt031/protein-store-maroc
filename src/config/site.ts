export const SITE_CONFIG = {
  brandName: 'PROTEIN STORE MAROC',
  shortName: 'Protein Store',
  domain: 'https://proteinstore.ma',
  siteUrl: 'https://proteinstore.ma',
  defaultLocale: 'fr_MA',
  whatsappNumber: '212604473851',
  phoneDisplay: '06 04 47 38 51',
  phoneIntl: '+212 6 04 47 38 51',
  email: 'contact@proteinstore.ma',
  city: 'Marrakech',
  region: 'Marrakech-Safi',
  country: 'Maroc',
  countryCode: 'MA',
  currency: 'DH',
  currencyISO: 'MAD',
  freeShippingThreshold: 600,
  standardShippingFee: 30,
  deliveryDelay: '24h à 48h',
  openingHours: '7j/7 de 09h00 à 23h00',
  social: {
    instagram: 'https://instagram.com/proteinstore.ma',
    tiktok: 'https://tiktok.com/@proteinstore.ma',
    pinterest: 'https://pinterest.com/proteinstorema',
    facebook: 'https://facebook.com/proteinstore.ma',
  },
  defaultOgImage: '/images/og-cover.jpg',
} as const;

export function assetUrl(path: string): string {
  if (!path) return path;
  if (/^https?:\/\//i.test(path)) return path;
  const base = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${cleanPath}`;
}

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encoded}`;
}
