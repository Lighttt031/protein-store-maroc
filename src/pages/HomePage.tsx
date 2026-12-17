import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CreditCard, Flame, Headphones, MapPin, ShieldCheck, Truck } from 'lucide-react';
import { FaqSection } from '../components/FaqSection';
import { Hero3DStage } from '../components/Hero3DStage';
import { ProductCard } from '../components/ProductCard';
import { SeoHead } from '../components/SeoHead';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { WhatsAppSupportSection } from '../components/WhatsAppSupportSection';
import { assetUrl } from '../config/site';
import { UI_TEXT, useLanguage } from '../context/LanguageContext';
import { PRIMARY_CATEGORIES } from '../data/categories';
import { MOROCCAN_CITIES } from '../data/cities';
import { getFlashSaleProducts, PRODUCTS } from '../data/products';
import { GoalTag } from '../types';
import { getSeoForPath } from '../utils/seo';

function useFlashCountdown() {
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

type HomeGoalFilter = 'all' | GoalTag;

const HOME_GOAL_TABS: { key: HomeGoalFilter; label: string }[] = [
  { key: 'all', label: 'Tous les Best-Sellers' },
  { key: 'Muscle sec', label: 'Muscle sec' },
  { key: 'Prise de masse', label: 'Prise de masse' },
  { key: 'Force & Endurance', label: 'Force & Créatine' },
  { key: 'Énergie & Focus', label: 'Énergie & Focus' },
  { key: 'Sèche & Définition', label: 'Sèche & Brûleurs' },
];

export function HomePage() {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang];
  const seo = getSeoForPath('/');
  const flashProducts = getFlashSaleProducts();
  const countdown = useFlashCountdown();
  const [activeGoal, setActiveGoal] = useState<HomeGoalFilter>('all');

  const defaultFeatured = [
    PRODUCTS.find((p) => p.id === 'pack-muscle-sec-complet'),
    ...PRODUCTS.filter((p) => p.category === 'proteines-whey' && !p.isFlashSale).slice(0, 2),
    ...PRODUCTS.filter((p) => p.category === 'prise-de-masse' && !p.isFlashSale).slice(0, 1),
    ...PRODUCTS.filter((p) => p.category === 'creatine-force' && !p.isFlashSale).slice(0, 1),
    ...PRODUCTS.filter((p) => p.category === 'seche-bruleurs' && !p.isFlashSale).slice(0, 1),
  ].filter((p): p is NonNullable<typeof p> => Boolean(p));

  const featuredCatalog =
    activeGoal === 'all'
      ? defaultFeatured
      : PRODUCTS.filter((p) => p.goal === activeGoal).slice(0, 6);

  return (
    <>
      <SeoHead seo={seo} />

      {/* 1. Interactive 3D Obsidian Hero Showcase */}
      <Hero3DStage />

      {/* 2. Trust / USP Strip */}
      <section aria-label="Nos garanties au Maroc" className="bg-white border-b border-slate-200 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl border border-slate-200/80 bg-white shadow-tactile">
              <ShieldCheck className="w-5 h-5 text-[#123EA3] shrink-0" />
              <span className="text-xs sm:text-sm font-bold text-slate-900">{t.usp1}</span>
            </div>
            <div className="flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl border border-slate-200/80 bg-white shadow-tactile">
              <CreditCard className="w-5 h-5 text-[#123EA3] shrink-0" />
              <span className="text-xs sm:text-sm font-bold text-slate-900">{t.usp2}</span>
            </div>
            <div className="flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl border border-slate-200/80 bg-white shadow-tactile">
              <Truck className="w-5 h-5 text-[#123EA3] shrink-0" />
              <span className="text-xs sm:text-sm font-bold text-slate-900">{t.usp3}</span>
            </div>
            <Link
              to="/contact"
              className="flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl border border-slate-200/80 bg-white hover:border-[#123EA3]/50 hover:bg-blue-50/40 transition-colors shadow-tactile"
            >
              <Headphones className="w-5 h-5 text-amber-500 shrink-0" />
              <span className="text-xs sm:text-sm font-bold text-slate-900">{t.usp4}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Browse by Objective & Category (3D Interactive Cards) */}
      <section aria-labelledby="categories-heading" className="py-14 bg-slate-50/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2
              id="categories-heading"
              className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950"
            >
              {t.categoriesTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-1.5">{t.categoriesSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 perspective-1200">
            {PRIMARY_CATEGORIES.map((cat) => (
              <Tilt3DCard key={cat.slug} maxTilt={6} glareOpacity={0.14} className="rounded-[20px]">
                <Link
                  to={`/categorie/${cat.slug}`}
                  className="group bg-white rounded-[20px] border border-slate-200/90 p-5 shadow-tactile shadow-tactile-hover hover:border-[#123EA3]/40 transition-all flex items-center justify-between gap-4 h-full"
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

                  <div className="w-24 h-24 shrink-0 rounded-xl bg-slate-50 border border-slate-100 p-1.5 flex items-center justify-center">
                    <img
                      src={assetUrl(cat.image)}
                      alt={`${cat.name} Maroc`}
                      width={96}
                      height={96}
                      loading="lazy"
                      className="tilt-3d-pop w-full h-full object-contain group-hover:scale-105 transition-transform"
                    />
                  </div>
                </Link>
              </Tilt3DCard>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Dark Obsidian Performance Flash Arena */}
      <section
        id="ventes-flash"
        aria-labelledby="flash-heading"
        className="py-16 obsidian-grid-bg text-white border-y border-slate-800"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-[11px] font-extrabold tracking-wider uppercase mb-3">
              <Flame className="w-3.5 h-3.5" />
              Stocks Limités • Marrakech &amp; Maroc
            </span>

            <h2
              id="flash-heading"
              className="text-2xl sm:text-3xl font-black tracking-tight text-white"
            >
              {t.flashTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-300 mt-1.5">{t.flashSubtitle}</p>

            {/* Glassmorphic Metallic Countdown Timer */}
            <div
              className="mt-6 inline-flex items-center gap-2.5 sm:gap-3.5 bg-slate-900/90 border border-blue-500/40 px-6 py-3.5 rounded-2xl shadow-[0_12px_36px_rgba(21,69,194,0.3)] tabular-nums"
              aria-label="Temps restant pour les offres flash"
            >
              <div className="text-center min-w-[44px]">
                <span className="block text-xl sm:text-2xl font-black text-amber-400 leading-none">
                  {countdown.days}
                </span>
                <span className="text-[10px] font-bold text-slate-400 tracking-wider">JOUR</span>
              </div>
              <span className="text-xl font-bold text-blue-400">:</span>
              <div className="text-center min-w-[44px]">
                <span className="block text-xl sm:text-2xl font-black text-white leading-none">
                  {countdown.hours}
                </span>
                <span className="text-[10px] font-bold text-slate-400 tracking-wider">HEURES</span>
              </div>
              <span className="text-xl font-bold text-blue-400">:</span>
              <div className="text-center min-w-[44px]">
                <span className="block text-xl sm:text-2xl font-black text-white leading-none">
                  {countdown.mins}
                </span>
                <span className="text-[10px] font-bold text-slate-400 tracking-wider">MIN</span>
              </div>
              <span className="text-xl font-bold text-blue-400">:</span>
              <div className="text-center min-w-[44px]">
                <span className="block text-xl sm:text-2xl font-black text-amber-400 leading-none">
                  {countdown.secs}
                </span>
                <span className="text-[10px] font-bold text-slate-400 tracking-wider">SEC</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 perspective-1200">
            {flashProducts.map((product) => (
              <ProductCard key={product.id} product={product} showStockProgress variant="dark" />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Best-Sellers Catalog Preview with Interactive Goal Tabs */}
      <section aria-labelledby="catalog-preview-heading" className="py-14 bg-slate-50/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <h2
                id="catalog-preview-heading"
                className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900"
              >
                MEILLEURES VENTES AU MAROC
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Optimum Nutrition, Dymatize, Applied Nutrition, BioTechUSA &amp; MuscleTech en stock à Marrakech.
              </p>
            </div>
            <Link
              to="/boutique"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-slate-300 hover:border-[#123EA3] text-sm font-extrabold text-[#123EA3] transition-colors shrink-0 shadow-2xs"
            >
              Voir tout le catalogue ({PRODUCTS.length} produits)
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Interactive Goal Filter Bar */}
          <div className="flex flex-wrap items-center gap-2 mb-7">
            {HOME_GOAL_TABS.map((tab) => {
              const active = activeGoal === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveGoal(tab.key)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all active:scale-[0.98] ${
                    active
                      ? 'bg-[#123EA3] text-white shadow-sm'
                      : 'bg-white border border-slate-200 text-slate-700 hover:border-[#123EA3]/50 hover:text-[#123EA3]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 perspective-1200">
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

      {/* 7. FAQ Section */}
      <FaqSection />

      {/* 8. WhatsApp Support Section */}
      <WhatsAppSupportSection />
    </>
  );
}
