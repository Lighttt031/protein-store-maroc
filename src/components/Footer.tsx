import { Link } from 'react-router-dom';
import { MapPin, MessageCircle, Phone, ShieldCheck, Truck } from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/site';
import { CATEGORIES } from '../data/categories';
import { MOROCCAN_CITIES } from '../data/cities';

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#123EA3] text-white font-extrabold">
                PS
              </span>
              <span className="flex flex-col leading-none">
                <span className="text-base font-extrabold text-white tracking-tight">PROTEIN</span>
                <span className="text-[10px] font-bold tracking-[0.18em] text-red-500">
                  STORE MAROC
                </span>
              </span>
            </Link>
            <p className="text-xs leading-relaxed text-slate-400">
              Votre boutique de nutrition sportive au Maroc basée à Marrakech. Importation directe
              USA/UE, traçabilité garantie, conseils de coach gratuits et paiement cash à la livraison.
            </p>
            <div className="space-y-2 text-xs">
              <p className="flex items-center gap-2 text-slate-300">
                <MapPin className="w-4 h-4 text-[#60A5FA] shrink-0" />
                <span>Marrakech — Expédition partout au Maroc</span>
              </p>
              <p className="flex items-center gap-2 text-slate-300 tabular-nums">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href={`tel:+${SITE_CONFIG.whatsappNumber}`} className="hover:text-white">
                  {SITE_CONFIG.phoneDisplay} ({SITE_CONFIG.openingHours})
                </a>
              </p>
            </div>
          </div>

          {/* Categories Column */}
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-white mb-4">
              Catégories Populaires
            </h3>
            <ul className="space-y-2.5 text-xs">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/categorie/${cat.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programmatic Local SEO Cities Column */}
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-white mb-4">
              Livraison Express au Maroc
            </h3>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-2 text-xs">
              {MOROCCAN_CITIES.map((city) => (
                <li key={city.slug}>
                  <Link
                    to={`/livraison/${city.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    Protéines {city.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Trust & Direct WhatsApp */}
          <div className="space-y-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-white">
              Garanties & Support
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Vérification du colis devant le livreur</span>
              </li>
              <li className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Livraison gratuite dès {SITE_CONFIG.freeShippingThreshold} DH</span>
              </li>
              <li>
                <Link to="/faq" className="text-slate-300 hover:text-white underline">
                  Consulter la FAQ / Centre d’aide
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-300 hover:text-white underline">
                  Contacter un coach WhatsApp
                </Link>
              </li>
            </ul>

            <a
              href={buildWhatsAppUrl('Bonjour Protein Store Maroc, je souhaite passer commande.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp {SITE_CONFIG.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Protein Store Maroc — Marrakech. Tous droits réservés.</p>
          <p>Importation USA/UE • Paiement à la livraison (COD) • proteinstore.ma</p>
        </div>
      </div>
    </footer>
  );
}
