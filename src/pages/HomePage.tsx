import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CreditCard, Flame, Headphones, MapPin, ShieldCheck, Truck } from 'lucide-react';
import { FaqSection } from '../components/FaqSection';
import { ProductCard } from '../components/ProductCard';
import { SeoHead } from '../components/SeoHead';
import { WhatsAppSupportSection } from '../components/WhatsAppSupportSection';
import { assetUrl } from '../config/site';
import { UI_TEXT, useLanguage } from '../context/LanguageContext';
import { PRIMARY_CATEGORIES } from '../data/categories';
import { MOROCCAN_CITIES } from '../data/cities';
import { getFlashSaleProducts, PRODUCTS } from '../data/products';
import { getSeoForPath } from '../utils/seo';

function useFlashCountdown() {
  // Deterministic initial values for SSR + smooth client tick without hydration mismatch
  const [secondsLeft, setSecondsLeft] = useState(1 * 86400 + 4 * 3600 + 23 * 60 + 18);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 1 ? prev - 1 : 86400 + 4 * 3600));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const days = Math.floor(secondsLeft / 86400);
  const hours = Math.floor((secondsLeft % 86400) / 3600);
  const mins = Math.floor((secondsLeft % 3600) / 60);
  const secs = secondsLeft % 60;

  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    mins: String(mins).padStart(2, '0'),
    secs: String(secs).padStart(2, '0'),
  };
}

export function HomePage() {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang];
  const seo = getSeoForPath('/');
  const flashProducts = getFlashSaleProducts();
  const featuredCatalog = [
    PRODUCTS.find((p) => p.id === 'pack-muscle-sec-complet'),
    ...PRODUCTS.filter((p) => p.category === 'proteines-whey' && !p.isFlashSale).slice(0, 2),
    ...PRODUCTS.filter((p) => p.category === 'prise-de-masse' && !p.isFlashSale).slice(0, 1),
    ...PRODUCTS.filter((p) => p.category === 'creatine-force' && !p.isFlashSale).slice(0, 1),
    ...PRODUCTS.filter((p) => p.category === 'seche-bruleurs' && !p.isFlashSale).slice(0, 1),
  ].filter((p): p is NonNullable<typeof p> => Boolean(p));
  const countdown = useFlashCountdown();

  return (
    <>
      <SeoHead seo={seo} />

      {/* 1. Hero Section (Matching Mockup 1) */}
      <section className="relative bg-[#F3F5F8] overflow-hidden border-b border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[430px] lg:min-h-[470px]">
            {/* Left Blue Diagonal Panel */}
            <div className="relative lg:col-span-6 bg-[#123EA3] text-white px-6 sm:px-10 lg:px-12 py-12 lg:py-16 flex flex-col justify-center z-10">
              {/* Angled divider edge on desktop */}
              <div
                aria-hidden="true"
                className="hidden lg:block absolute top-0 -right-14 bottom-0 w-28 bg-[#123EA3] -skew-x-12 z-0"
              />

              <div className="relative z-10 max-w-xl">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-[11px] font-bold tracking-wider uppercase mb-4">
                  <MapPin className="w-3.5 h-3.5 text-red-400" />
                  Marrakech • Expédition Partout au Maroc
                </span>

                <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-black tracking-tight leading-[1.08] uppercase">
                  {t.heroTitle}
                </h1>

                <p className="mt-4 text-sm sm:text-base text-blue-100 leading-relaxed max-w-lg">
                  {t.heroSubtitle}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href="#ventes-flash"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1D4ED8] hover:bg-blue-600 border border-blue-400/40 text-white font-extrabold text-xs sm:text-sm shadow-md active:scale-[0.98] transition-all"
                  >
                    <span>{t.heroCtaPrimary}</span>
                    <Flame className="w-4 h-4 text-amber-300" />
                  </a>
                  <Link
                    to="/categorie/packs-promo"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-slate-100 text-[#123EA3] font-extrabold text-xs sm:text-sm shadow-sm active:scale-[0.98] transition-all"
                  >
                    {t.heroCtaSecondary}
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Studio Product Composition */}
            <div className="lg:col-span-6 relative bg-[#F3F5F8] flex items-center justify-center p-4 sm:p-8 lg:pl-14">
              <img
                src={assetUrl('/images/hero-bundle.jpg')}
                alt="100% Whey Isolate, Créatine Monohydrate et Shaker Protein Store Maroc"
                width={900}
                height={506}
                fetchPriority="high"
                className="w-full max-w-xl aspect-video object-contain rounded-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Trust / USP Strip (Matching Mockup 1 Bottom Pills) */}
      <section aria-label="Nos garanties au Maroc" className="bg-white border-b border-slate-200 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl border border-[#123EA3]/25 bg-white shadow-2xs">
              <ShieldCheck className="w-5 h-5 text-[#123EA3] shrink-0" />
              <span className="text-xs sm:text-sm font-bold text-slate-900">{t.usp1}</span>
            </div>
            <div className="flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl border border-[#123EA3]/25 bg-white shadow-2xs">
              <CreditCard className="w-5 h-5 text-[#123EA3] shrink-0" />
              <span className="text-xs sm:text-sm font-bold text-slate-900">{t.usp2}</span>
            </div>
            <div className="flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl border border-[#123EA3]/25 bg-white shadow-2xs">
              <Truck className="w-5 h-5 text-[#123EA3] shrink-0" />
              <span className="text-xs sm:text-sm font-bold text-slate-900">{t.usp3}</span>
            </div>
            <Link
              to="/contact"
              className="flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl border border-[#123EA3]/25 bg-white hover:bg-blue-50/50 transition-colors shadow-2xs"
            >
              <Headphones className="w-5 h-5 text-[#123EA3] shrink-0" />
              <span className="text-xs sm:text-sm font-bold text-slate-900">{t.usp4}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Browse by Objective & Category (Matching Mockup 2) */}
      <section aria-labelledby="categories-heading" className="py-14 bg-slate-50/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2
              id="categories-heading"
              className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#123EA3]"
            >
              {t.categoriesTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-1.5">{t.categoriesSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PRIMARY_CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                to={`/categorie/${cat.slug}`}
                className="group bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs hover:shadow-md hover:border-[#123EA3]/40 transition-all flex items-center justify-between gap-4"
              >
                <div className="flex-1 min-w-0">
                  <h3 className="text-base font-extrabold text-slate-900 group-hover:text-[#123EA3] transition-colors">
                    {lang === 'ar' ? cat.nameAr : cat.name}
                  </h3>
                  <span className="inline-block mt-1.5 px-2.5 py-0.5 rounded-full bg-blue-50 text-[#123EA3] text-[11px] font-bold">
                    {cat.badgeText}
                  </span>
                  <p className="text-xs text-slate-600 mt-2.5 leading-relaxed line-clamp-2">
                    {lang === 'ar' ? cat.descriptionAr : cat.description}
                  </p>
                  <span className="inline-flex items-center gap-1 mt-3 text-xs font-extrabold text-[#123EA3]">
                    {t.discoverCategory}
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>

                <div className="w-24 h-24 shrink-0 rounded-xl bg-white p-1 flex items-center justify-center">
                  <img
                    src={assetUrl(cat.image)}
                    alt={`${cat.name} Maroc`}
                    width={96}
                    height={96}
                    loading="lazy"
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Flash Sales Section (Matching Mockup 3) */}
      <section id="ventes-flash" aria-labelledby="flash-heading" className="py-14 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2
              id="flash-heading"
              className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#123EA3] inline-flex items-center justify-center gap-2"
            >
              <span>{t.flashTitle}</span>
              <Flame className="w-6 h-6 text-amber-500" aria-hidden="true" />
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-1">{t.flashSubtitle}</p>

            {/* Countdown Timer Box */}
            <div
              className="mt-5 inline-flex items-center gap-3 sm:gap-4 bg-[#123EA3] text-white px-6 py-3 rounded-xl shadow-md tabular-nums"
              aria-label="Temps restant pour les offres flash"
            >
              <div className="text-center">
                <span className="block text-xl sm:text-2xl font-black leading-none">{countdown.days}</span>
                <span className="text-[10px] font-bold text-blue-200 tracking-wider">JOUR</span>
              </div>
              <span className="text-xl font-bold text-blue-300">:</span>
              <div className="text-center">
                <span className="block text-xl sm:text-2xl font-black leading-none">{countdown.hours}</span>
                <span className="text-[10px] font-bold text-blue-200 tracking-wider">HEURES</span>
              </div>
              <span className="text-xl font-bold text-blue-300">:</span>
              <div className="text-center">
                <span className="block text-xl sm:text-2xl font-black leading-none">{countdown.mins}</span>
                <span className="text-[10px] font-bold text-blue-200 tracking-wider">MIN</span>
              </div>
              <span className="text-xl font-bold text-blue-300">:</span>
              <div className="text-center">
                <span className="block text-xl sm:text-2xl font-black leading-none">{countdown.secs}</span>
                <span className="text-[10px] font-bold text-blue-200 tracking-wider">SEC</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {flashProducts.map((product) => (
              <ProductCard key={product.id} product={product} showStockProgress />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Best-Sellers Catalog Preview */}
      <section aria-labelledby="catalog-preview-heading" className="py-14 bg-slate-50/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2
                id="catalog-preview-heading"
                className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900"
              >
                MEILLEURES VENTES AU MAROC
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Optimum Nutrition, Dymatize, Applied Nutrition & Protein Store Pro en stock à Marrakech.
              </p>
            </div>
            <Link
              to="/boutique"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-slate-300 hover:border-[#123EA3] text-sm font-extrabold text-[#123EA3] transition-colors shrink-0"
            >
              Voir tout le catalogue ({PRODUCTS.length} produits)
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredCatalog.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Programmatic Local SEO Delivery Cities Strip */}
      <section aria-labelledby="morocco-delivery-heading" className="py-10 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
            <div>
              <h2 id="morocco-delivery-heading" className="text-lg font-extrabold text-slate-900">
                Livraison Express 24h-48h dans Toutes les Villes du Maroc
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Expédition quotidienne depuis notre hub de Marrakech avec paiement cash à la livraison.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {MOROCCAN_CITIES.map((city) => (
              <Link
                key={city.slug}
                to={`/livraison/${city.slug}`}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-xs font-bold transition-colors ${
                  city.isHub
                    ? 'border-[#123EA3] bg-blue-50 text-[#123EA3]'
                    : 'border-slate-200 bg-slate-50 hover:border-[#123EA3] hover:text-[#123EA3] text-slate-700'
                }`}
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Protéines {city.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ Section (Matching Mockup 7) */}
      <FaqSection />

      {/* 8. WhatsApp Support Section (Matching Mockup 8) */}
      <WhatsAppSupportSection />
    </>
  );
}
