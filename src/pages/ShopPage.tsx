import { useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, SlidersHorizontal, X } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { SeoHead } from '../components/SeoHead';
import { CATEGORIES, getCategoryBySlug } from '../data/categories';
import { BRANDS, PRODUCTS } from '../data/products';
import { CategorySlug, GoalTag } from '../types';
import { getSeoForPath } from '../utils/seo';

const GOALS: GoalTag[] = [
  'Muscle sec',
  'Prise de masse',
  'Force & Endurance',
  'Énergie & Focus',
  'Sèche & Définition',
];

type SortOption = 'bestsellers' | 'price-asc' | 'price-desc' | 'rating';

export function ShopPage() {
  const { slug: categoryParam } = useParams<{ slug?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const activeCategoryInfo = categoryParam ? getCategoryBySlug(categoryParam) : undefined;
  const seoPath = categoryParam ? `/categorie/${categoryParam}` : '/boutique';
  const seo = getSeoForPath(seoPath);

  const [selectedCategories, setSelectedCategories] = useState<CategorySlug[]>(
    activeCategoryInfo ? [activeCategoryInfo.slug] : []
  );
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedGoals, setSelectedGoals] = useState<GoalTag[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(1600);
  const [sortBy, setSortBy] = useState<SortOption>('bestsellers');
  const [page, setPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Sync route category parameter when user clicks nav category links
  const effectiveCategories = useMemo(() => {
    if (activeCategoryInfo && selectedCategories.length === 0) {
      return [activeCategoryInfo.slug];
    }
    return selectedCategories;
  }, [activeCategoryInfo, selectedCategories]);

  const toggleItem = <T extends string>(list: T[], setList: (v: T[]) => void, value: T) => {
    setPage(1);
    setList(list.includes(value) ? list.filter((i) => i !== value) : [...list, value]);
  };

  const resetFilters = () => {
    setSelectedCategories([]);
    setSelectedBrands([]);
    setSelectedGoals([]);
    setMaxPrice(1600);
    setPage(1);
    if (initialQuery) setSearchParams({});
  };

  const filteredProducts = useMemo(() => {
    const q = initialQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (q) {
        const matchQ =
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          p.goal.toLowerCase().includes(q);
        if (!matchQ) return false;
      }
      if (effectiveCategories.length > 0 && !effectiveCategories.includes(p.category)) {
        return false;
      }
      if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) {
        return false;
      }
      if (selectedGoals.length > 0 && !selectedGoals.includes(p.goal)) {
        return false;
      }
      if (p.price > maxPrice) {
        return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return b.reviewCount - a.reviewCount;
    });
  }, [initialQuery, effectiveCategories, selectedBrands, selectedGoals, maxPrice, sortBy]);

  const perPage = 9;
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / perPage));
  const currentPage = Math.min(page, totalPages);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage
  );

  const FilterPanel = (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-6 shadow-xs">
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <span className="text-sm font-extrabold text-slate-900">Filtres</span>
        <button
          type="button"
          onClick={resetFilters}
          className="text-xs font-bold text-[#123EA3] hover:underline"
        >
          Réinitialiser
        </button>
      </div>

      {/* Catégorie */}
      <div>
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 mb-3">
          Catégorie
        </h3>
        <div className="space-y-2">
          {CATEGORIES.map((cat) => (
            <label key={cat.slug} className="flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={effectiveCategories.includes(cat.slug)}
                onChange={() => toggleItem(effectiveCategories, setSelectedCategories, cat.slug)}
                className="w-4 h-4 rounded border-slate-300 text-[#123EA3] focus:ring-[#123EA3]"
              />
              <span className="text-xs sm:text-sm">{cat.name}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Marques */}
      <div className="pt-4 border-t border-slate-100">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 mb-3">
          Marques
        </h3>
        <div className="space-y-2">
          {BRANDS.map((brand) => (
            <label key={brand} className="flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedBrands.includes(brand)}
                onChange={() => toggleItem(selectedBrands, setSelectedBrands, brand)}
                className="w-4 h-4 rounded border-slate-300 text-[#123EA3] focus:ring-[#123EA3]"
              />
              <span className="text-xs sm:text-sm">{brand}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Range de Prix */}
      <div className="pt-4 border-t border-slate-100">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
            Range de prix
          </h3>
          <span className="text-xs font-bold text-[#123EA3] tabular-nums">
            25 DH - {maxPrice} DH
          </span>
        </div>
        <input
          type="range"
          min={25}
          max={1600}
          step={25}
          value={maxPrice}
          onChange={(e) => {
            setPage(1);
            setMaxPrice(Number(e.target.value));
          }}
          aria-label="Prix maximum en Dirhams"
          className="w-full accent-[#123EA3] cursor-pointer"
        />
      </div>

      {/* Objectif */}
      <div className="pt-4 border-t border-slate-100">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 mb-3">
          Objectif
        </h3>
        <div className="space-y-2">
          {GOALS.map((goal) => (
            <label key={goal} className="flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedGoals.includes(goal)}
                onChange={() => toggleItem(selectedGoals, setSelectedGoals, goal)}
                className="w-4 h-4 rounded border-slate-300 text-[#123EA3] focus:ring-[#123EA3]"
              />
              <span className="text-xs sm:text-sm">{goal}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <>
      <SeoHead seo={seo} />

      {/* Top Page Title Bar matching Mockup 4 */}
      <section className="bg-white border-b border-slate-200 py-7">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Fil d'Ariane" className="text-xs text-slate-500 mb-2 flex items-center gap-2">
            <Link to="/" className="hover:text-[#123EA3]">
              Accueil
            </Link>
            <span>/</span>
            <Link to="/boutique" className="hover:text-[#123EA3]">
              Boutique
            </Link>
            {activeCategoryInfo && (
              <>
                <span>/</span>
                <span className="font-bold text-slate-900">{activeCategoryInfo.name}</span>
              </>
            )}
          </nav>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#123EA3]">
            {activeCategoryInfo ? activeCategoryInfo.name : 'BOUTIQUE / CATALOGUE COMPLET'}
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            {activeCategoryInfo
              ? activeCategoryInfo.description
              : 'Produits de nutrition sportive importés USA/UE • Paiement à la livraison partout au Maroc.'}
          </p>
        </div>
      </section>

      <section className="py-8 bg-slate-50/70 min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            {/* Desktop Left Filter Sidebar */}
            <aside className="hidden lg:block lg:col-span-3 sticky top-36">{FilterPanel}</aside>

            {/* Right Catalog Grid */}
            <div className="lg:col-span-9 space-y-5">
              {/* Toolbar */}
              <div className="bg-white rounded-xl border border-slate-200 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setMobileFiltersOpen(true)}
                    className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold text-slate-800"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    Filtres
                  </button>
                  <p className="text-xs sm:text-sm text-slate-600 tabular-nums">
                    Affichage :{' '}
                    <strong className="text-slate-900">
                      {filteredProducts.length === 0
                        ? '0'
                        : `${(currentPage - 1) * perPage + 1}-${Math.min(
                            currentPage * perPage,
                            filteredProducts.length
                          )} sur ${filteredProducts.length}`}{' '}
                      produits
                    </strong>
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {initialQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchParams({})}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-50 text-[#123EA3] text-xs font-bold"
                    >
                      « {initialQuery} » <X className="w-3 h-3" />
                    </button>
                  )}
                  <label htmlFor="sort-select" className="text-xs font-medium text-slate-500">
                    Trier par :
                  </label>
                  <select
                    id="sort-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="text-xs sm:text-sm font-bold text-slate-800 border border-slate-300 rounded-lg px-2.5 py-1.5 bg-white focus:border-[#123EA3] focus:outline-none"
                  >
                    <option value="bestsellers">Meilleures Ventes</option>
                    <option value="price-asc">Prix croissant</option>
                    <option value="price-desc">Prix décroissant</option>
                    <option value="rating">Mieux notés</option>
                  </select>
                </div>
              </div>

              {/* Grid */}
              {paginatedProducts.length === 0 ? (
                <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-3">
                  <p className="text-base font-bold text-slate-900">
                    Aucun produit ne correspond à vos filtres.
                  </p>
                  <p className="text-sm text-slate-500">
                    Essayez d’élargir votre budget ou de réinitialiser les catégories sélectionnées.
                  </p>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="px-5 py-2.5 rounded-xl bg-[#123EA3] text-white text-xs font-extrabold"
                  >
                    Réinitialiser les filtres
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {paginatedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <nav
                  aria-label="Pagination du catalogue"
                  className="flex items-center justify-center gap-2 pt-4"
                >
                  <button
                    type="button"
                    disabled={currentPage === 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="p-2 rounded-lg border border-slate-200 bg-white text-slate-600 disabled:opacity-40"
                    aria-label="Page précédente"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  {Array.from({ length: totalPages }).map((_, idx) => {
                    const pNum = idx + 1;
                    return (
                      <button
                        key={pNum}
                        type="button"
                        onClick={() => setPage(pNum)}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-extrabold tabular-nums transition-colors ${
                          currentPage === pNum
                            ? 'bg-[#123EA3] text-white'
                            : 'bg-white border border-slate-200 text-slate-700 hover:border-[#123EA3]'
                        }`}
                      >
                        {pNum}
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    disabled={currentPage === totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-bold text-slate-700 disabled:opacity-40"
                  >
                    Suivant <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </nav>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/50"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative z-10 w-80 max-w-full bg-white h-full overflow-y-auto p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-extrabold text-slate-900">Filtrer le catalogue</span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="p-1.5 text-slate-500"
                aria-label="Fermer les filtres"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {FilterPanel}
          </div>
        </div>
      )}
    </>
  );
}
