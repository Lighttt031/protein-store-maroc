import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, MapPin, MessageCircle, ShieldCheck, Truck } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { SeoHead } from '../components/SeoHead';
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/site';
import { getCityBySlug, MOROCCAN_CITIES } from '../data/cities';
import { PRODUCTS } from '../data/products';
import { getSeoForPath } from '../utils/seo';
import { NotFoundPage } from './NotFoundPage';

export function CityLandingPage() {
  const { citySlug } = useParams<{ citySlug: string }>();
  const city = citySlug ? getCityBySlug(citySlug) : undefined;

  if (!city) {
    return <NotFoundPage />;
  }

  const seo = getSeoForPath(`/livraison/${city.slug}`);
  const topProducts = PRODUCTS.slice(0, 6);

  return (
    <>
      <SeoHead seo={seo} />

      <section className="bg-[#123EA3] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Fil d'Ariane" className="text-xs text-blue-200 mb-4 flex items-center gap-2">
            <Link to="/" className="hover:text-white">
              Accueil
            </Link>
            <span>›</span>
            <span>Livraison Maroc</span>
            <span>›</span>
            <span className="font-bold text-white">{city.name}</span>
          </nav>

          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-bold mb-3">
              <MapPin className="w-3.5 h-3.5 text-red-400" />
              {city.region} • {city.deliveryTime}
            </span>
            <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
              Protéines & Compléments Alimentaires à {city.name} ({city.nameAr})
            </h1>
            <p className="mt-4 text-sm sm:text-base text-blue-100 leading-relaxed">
              {city.localIntro}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/boutique"
                className="px-5 py-3 rounded-xl bg-white text-[#123EA3] font-extrabold text-xs sm:text-sm hover:bg-blue-50 transition-colors"
              >
                Commander en ligne (COD)
              </Link>
              <a
                href={buildWhatsAppUrl(
                  `Bonjour Protein Store Maroc, je souhaite commander avec livraison à ${city.name}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-xs sm:text-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Commander via WhatsApp ({SITE_CONFIG.phoneDisplay})
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Local Delivery Highlights */}
      <section className="bg-white border-b border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/70">
            <Truck className="w-6 h-6 text-[#123EA3] mb-2" />
            <h2 className="text-sm font-extrabold text-slate-900">{city.deliveryTime}</h2>
            <p className="text-xs text-slate-600 mt-1">{city.shippingNote}</p>
          </div>
          <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/70">
            <ShieldCheck className="w-6 h-6 text-emerald-600 mb-2" />
            <h2 className="text-sm font-extrabold text-slate-900">Vérification du colis à {city.name}</h2>
            <p className="text-xs text-slate-600 mt-1">
              Ouvrez votre colis devant le livreur pour confirmer le scellé USA/UE avant de payer en espèces.
            </p>
          </div>
          <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/70">
            <CheckCircle2 className="w-6 h-6 text-[#123EA3] mb-2" />
            <h2 className="text-sm font-extrabold text-slate-900">Quartiers desservis à {city.name}</h2>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {city.popularNeighborhoods.map((q) => (
                <span
                  key={q}
                  className="px-2 py-0.5 rounded bg-white border border-slate-200 text-[11px] font-semibold text-slate-700"
                >
                  {q}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-12 bg-slate-50/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-slate-900 mb-6">
            Meilleures ventes disponibles pour {city.name}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {topProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Cross-link other Moroccan cities */}
      <section className="py-10 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-base font-extrabold text-slate-900 mb-4">
            Autres villes livrées par Protein Store Maroc :
          </h2>
          <div className="flex flex-wrap gap-2">
            {MOROCCAN_CITIES.filter((c) => c.slug !== city.slug).map((other) => (
              <Link
                key={other.slug}
                to={`/livraison/${other.slug}`}
                className="px-3 py-1.5 rounded-lg border border-slate-200 hover:border-[#123EA3] text-xs font-bold text-slate-700 hover:text-[#123EA3]"
              >
                Livraison {other.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
