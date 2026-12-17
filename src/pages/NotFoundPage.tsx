import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { getSeoForPath } from '../utils/seo';

export function NotFoundPage() {
  const seo = getSeoForPath('/404');
  return (
    <>
      <SeoHead seo={seo} />
      <section className="py-24 bg-slate-50 text-center px-4">
        <div className="max-w-md mx-auto space-y-4">
          <p className="text-5xl font-black text-[#123EA3] tabular-nums">404</p>
          <h1 className="text-2xl font-extrabold text-slate-900">Page introuvable</h1>
          <p className="text-sm text-slate-600">
            Le produit ou la page que vous cherchez a peut-être changé d’adresse. Retrouvez tous nos compléments dans la boutique.
          </p>
          <div className="pt-2 flex justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#123EA3] text-white text-sm font-bold"
            >
              <ArrowLeft className="w-4 h-4" /> Accueil
            </Link>
            <Link
              to="/boutique"
              className="px-5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 text-sm font-bold"
            >
              Catalogue
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
