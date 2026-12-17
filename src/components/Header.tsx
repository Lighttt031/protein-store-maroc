import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingCart, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { UI_TEXT, useLanguage } from '../context/LanguageContext';
import { PRODUCTS } from '../data/products';
import { assetUrl, SITE_CONFIG } from '../config/site';

export function Header() {
  const { totalItems, subtotal, openDrawer, wishlistIds } = useCart();
  const { lang, toggleLang } = useLanguage();
  const t = UI_TEXT[lang];
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);

  const searchResults =
    searchQuery.trim().length >= 2
      ? PRODUCTS.filter(
          (p) =>
            p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase())
        ).slice(0, 5)
      : [];

  const wishlistProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  useEffect(() => {
    setMobileMenuOpen(false);
    setWishlistOpen(false);
  }, [navigate]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchFocused(false);
    navigate(q ? `/boutique?q=${encodeURIComponent(q)}` : '/boutique');
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-xs">
      {/* Top Announcement Bar */}
      <div className="bg-[#060A13] text-white text-[11px] sm:text-xs font-semibold tracking-wide py-2 px-4 text-center border-b border-slate-800">
        <p className="max-w-7xl mx-auto truncate">{t.announcement}</p>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 sm:gap-4 h-14 sm:h-16">
          {/* Mobile Menu Trigger + Brand Logo */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden p-1.5 -ml-1.5 rounded-lg text-slate-700 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-[#123EA3] shrink-0"
              aria-label="Ouvrir le menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <Link
              to="/"
              className="flex items-center gap-2 group focus-visible:outline-2 focus-visible:outline-[#123EA3] rounded-md shrink-0"
              aria-label="Protein Store Maroc - Accueil"
            >
              <span className="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#123EA3] text-white shadow-xs group-hover:bg-[#0E3293] transition-colors shrink-0">
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 sm:w-5 sm:h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M6.5 6.5h2v11h-2z" />
                  <path d="M15.5 6.5h2v11h-2z" />
                  <path d="M3.5 9h3v6h-3z" />
                  <path d="M17.5 9h3v6h-3z" />
                  <path d="M8.5 12h7" />
                </svg>
              </span>
              <span className="flex flex-col leading-none">
                <span className="text-sm sm:text-lg font-extrabold tracking-tight text-[#123EA3]">
                  PROTEIN
                </span>
                <span className="text-[9px] sm:text-[11px] font-bold tracking-[0.06em] sm:tracking-[0.18em] text-red-600">
                  STORE MAROC
                </span>
              </span>
            </Link>
          </div>

          {/* Desktop Primary Navigation */}
          <nav aria-label="Navigation principale" className="hidden lg:flex items-center gap-6">
            <Link
              to="/categorie/proteines-whey"
              className="text-xs font-bold tracking-wider text-slate-700 hover:text-[#123EA3] transition-colors whitespace-nowrap"
            >
              {t.navProteins}
            </Link>
            <Link
              to="/categorie/prise-de-masse"
              className="text-xs font-bold tracking-wider text-slate-700 hover:text-[#123EA3] transition-colors whitespace-nowrap"
            >
              {t.navMass}
            </Link>
            <Link
              to="/categorie/creatine-force"
              className="text-xs font-bold tracking-wider text-slate-700 hover:text-[#123EA3] transition-colors whitespace-nowrap"
            >
              {t.navCreatine}
            </Link>
            <Link
              to="/categorie/packs-promo"
              className="text-xs font-bold tracking-wider text-slate-700 hover:text-[#123EA3] transition-colors whitespace-nowrap"
            >
              {t.navPacks}
            </Link>
            <Link
              to="/categorie/accessoires"
              className="text-xs font-bold tracking-wider text-slate-700 hover:text-[#123EA3] transition-colors whitespace-nowrap"
            >
              {t.navAccessories}
            </Link>
            <Link
              to="/boutique"
              className="text-xs font-bold tracking-wider text-slate-700 hover:text-[#123EA3] transition-colors whitespace-nowrap"
            >
              {t.navShop}
            </Link>
            <Link
              to="/faq"
              className="text-xs font-bold tracking-wider text-slate-700 hover:text-[#123EA3] transition-colors whitespace-nowrap"
            >
              {t.navFaq}
            </Link>
          </nav>

          {/* Right Actions: FR/AR, Wishlist, Cart */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={toggleLang}
              className="px-2 sm:px-2.5 py-1.5 rounded-md border border-slate-200 text-[11px] sm:text-xs font-bold text-slate-700 hover:border-[#123EA3] hover:text-[#123EA3] transition-colors"
              aria-label="Changer de langue Français / Arabe"
            >
              <span className={lang === 'fr' ? 'text-[#123EA3]' : 'text-slate-400'}>FR</span>
              <span className="mx-0.5 sm:mx-1 text-slate-300">/</span>
              <span className={lang === 'ar' ? 'text-[#123EA3]' : 'text-slate-400'}>AR</span>
            </button>

            {/* Wishlist Trigger */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setWishlistOpen((prev) => !prev)}
                className="flex items-center gap-1.5 p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
                aria-label="Favoris"
              >
                <Heart
                  className={`w-4 h-4 ${wishlistIds.length > 0 ? 'fill-red-500 text-red-500' : 'text-slate-600'}`}
                />
                <span className="hidden sm:inline">{t.wishlist}</span>
                {wishlistIds.length > 0 && (
                  <span className="tabular-nums text-[11px] font-bold text-red-600">
                    ({wishlistIds.length})
                  </span>
                )}
              </button>

              {wishlistOpen && (
                <div className="absolute right-0 mt-2 w-72 bg-white rounded-xl border border-slate-200 shadow-xl p-3 z-50">
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
                    <span className="text-xs font-bold text-slate-900">Mes Favoris</span>
                    <button
                      type="button"
                      onClick={() => setWishlistOpen(false)}
                      className="text-slate-400 hover:text-slate-600"
                      aria-label="Fermer favoris"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  {wishlistProducts.length === 0 ? (
                    <p className="text-xs text-slate-500 py-3 text-center">
                      Aucun produit dans votre wishlist.
                    </p>
                  ) : (
                    <ul className="space-y-2 max-h-60 overflow-y-auto">
                      {wishlistProducts.map((p) => (
                        <li key={p.id}>
                          <Link
                            to={`/produit/${p.slug}`}
                            onClick={() => setWishlistOpen(false)}
                            className="flex items-center gap-2.5 p-1.5 rounded-lg hover:bg-slate-50"
                          >
                            <img
                              src={assetUrl(p.image)}
                              alt={p.shortName}
                              width={40}
                              height={40}
                              className="w-10 h-10 object-contain rounded border border-slate-100 bg-white shrink-0"
                            />
                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-semibold text-slate-900 truncate">{p.shortName}</p>
                              <p className="text-xs font-bold text-[#123EA3] tabular-nums">
                                {p.price} {SITE_CONFIG.currency}
                              </p>
                            </div>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>

            {/* Cart Button */}
            <button
              type="button"
              onClick={openDrawer}
              className="relative inline-flex items-center gap-1.5 sm:gap-2 bg-[#123EA3] hover:bg-[#0E3293] active:scale-[0.98] text-white font-bold text-[11px] sm:text-sm px-2.5 sm:px-3.5 py-2 rounded-lg transition-all shadow-xs sm:min-w-[138px] justify-center"
              aria-label={`Ouvrir le panier (${totalItems} ${totalItems <= 1 ? 'article' : 'articles'})`}
            >
              <span className="relative">
                <ShoppingCart className="w-4 h-4" />
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] font-extrabold leading-none px-1.5 py-0.5 rounded-full tabular-nums">
                  {totalItems}
                </span>
              </span>
              <span className="tabular-nums whitespace-nowrap">
                <span className="hidden sm:inline">{t.cart} (</span>
                {subtotal} {SITE_CONFIG.currency}
                <span className="hidden sm:inline">)</span>
              </span>
            </button>
          </div>
        </div>

        {/* Integrated Search Bar Row (matching Mockup 1) */}
        <div className="pb-3 pt-1">
          <form onSubmit={handleSearchSubmit} className="relative max-w-2xl mx-auto" role="search">
            <label htmlFor="header-product-search" className="sr-only">
              {t.searchPlaceholder}
            </label>
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
              <input
                id="header-product-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                placeholder={t.searchPlaceholder}
                className="w-full h-10 pl-10 pr-24 rounded-lg border border-slate-300 bg-slate-50/70 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#123EA3] focus:outline-none focus:ring-2 focus:ring-[#123EA3]/20 transition-all"
              />
              <button
                type="submit"
                className="absolute right-1.5 px-3 py-1.5 rounded-md bg-[#123EA3] hover:bg-[#0E3293] text-white text-xs font-bold transition-colors"
              >
                Chercher
              </button>
            </div>

            {searchFocused && searchResults.length > 0 && (
              <div className="absolute left-0 right-0 mt-1.5 bg-white border border-slate-200 rounded-xl shadow-xl z-50 overflow-hidden">
                <ul>
                  {searchResults.map((p) => (
                    <li key={p.id} className="border-b last:border-b-0 border-slate-100">
                      <Link
                        to={`/produit/${p.slug}`}
                        className="flex items-center justify-between gap-3 px-4 py-2.5 hover:bg-slate-50 transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={assetUrl(p.image)}
                            alt={p.shortName}
                            width={40}
                            height={40}
                            className="w-10 h-10 object-contain rounded bg-white border border-slate-100 shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-slate-900 truncate">{p.shortName}</p>
                            <p className="text-xs text-slate-500">
                              {p.brand} • {p.categoryLabel}
                            </p>
                          </div>
                        </div>
                        <span className="text-sm font-extrabold text-[#123EA3] tabular-nums shrink-0">
                          {p.price} DH
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </form>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navigation mobile"
          className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2"
        >
          <Link
            to="/categorie/proteines-whey"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 px-3 rounded-lg text-sm font-bold text-slate-800 hover:bg-slate-50"
          >
            {t.navProteins}
          </Link>
          <Link
            to="/categorie/prise-de-masse"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 px-3 rounded-lg text-sm font-bold text-slate-800 hover:bg-slate-50"
          >
            {t.navMass}
          </Link>
          <Link
            to="/categorie/creatine-force"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 px-3 rounded-lg text-sm font-bold text-slate-800 hover:bg-slate-50"
          >
            {t.navCreatine}
          </Link>
          <Link
            to="/categorie/packs-promo"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 px-3 rounded-lg text-sm font-bold text-slate-800 hover:bg-slate-50"
          >
            {t.navPacks}
          </Link>
          <Link
            to="/categorie/accessoires"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 px-3 rounded-lg text-sm font-bold text-slate-800 hover:bg-slate-50"
          >
            {t.navAccessories}
          </Link>
          <Link
            to="/boutique"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 px-3 rounded-lg text-sm font-bold text-[#123EA3] bg-blue-50/70"
          >
            {t.navShop}
          </Link>
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
            <Link
              to="/faq"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-3 rounded-lg text-xs font-bold text-slate-700 bg-slate-100 text-center"
            >
              FAQ & Aide
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-3 rounded-lg text-xs font-bold text-white bg-emerald-600 text-center"
            >
              WhatsApp Coach
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
