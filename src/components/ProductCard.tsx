import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { assetUrl, SITE_CONFIG } from '../config/site';
import { useCart } from '../context/CartContext';
import { UI_TEXT, useLanguage } from '../context/LanguageContext';
import { Product } from '../types';
import { Tilt3DCard } from './Tilt3DCard';

interface ProductCardProps {
  product: Product;
  showStockProgress?: boolean;
  variant?: 'light' | 'dark';
}

export function ProductCard({
  product,
  showStockProgress = false,
  variant = 'light',
}: ProductCardProps) {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const { lang } = useLanguage();
  const t = UI_TEXT[lang];
  const wishlisted = isInWishlist(product.id);
  const stockPct = Math.min(92, Math.max(18, 100 - product.stock * 8));
  const isDark = variant === 'dark';

  return (
    <Tilt3DCard
      maxTilt={6}
      glareOpacity={isDark ? 0.16 : 0.12}
      scaleOnHover={1.015}
      className="rounded-[20px] h-full"
    >
      <article
        className={`group h-full flex flex-col justify-between rounded-[20px] p-2.5 transition-all duration-200 overflow-hidden ${
          isDark
            ? 'bg-slate-900/90 border border-slate-700/80 shadow-[0_12px_32px_rgba(0,0,0,0.45)] hover:border-blue-500/60'
            : 'bg-white border border-slate-200/90 shadow-tactile shadow-tactile-hover hover:border-[#123EA3]/40'
        }`}
      >
        {/* Concentric Inner Image Stage: outer 20px - padding 10px = inner 10px */}
        <div
          className={`relative rounded-[10px] p-3 pb-2 ${
            isDark ? 'bg-white' : 'bg-slate-50/70'
          }`}
        >
          <div className="flex items-center justify-between gap-2 mb-2 min-h-[24px]">
            <div className="flex items-center gap-1.5">
              {product.discountPercent ? (
                <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-red-600 text-white text-[11px] font-extrabold tabular-nums shadow-2xs">
                  -{product.discountPercent}%
                </span>
              ) : (
                <span className="text-[11px] font-semibold text-slate-400">{product.brand}</span>
              )}
            </div>

            <div className="flex items-center gap-1.5">
              {product.badge && (
                <span
                  className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold ${
                    product.badge === 'Best-Seller'
                      ? 'bg-[#123EA3] text-white'
                      : product.badge === 'Pack Éco'
                        ? 'bg-emerald-600 text-white'
                        : 'bg-amber-500 text-slate-950'
                  }`}
                >
                  {product.badge}
                </span>
              )}
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className="p-1.5 rounded-full text-slate-400 hover:text-red-500 hover:bg-slate-100 transition-colors"
                aria-label={`Ajouter ${product.shortName} aux favoris`}
              >
                <Heart className={`w-4 h-4 ${wishlisted ? 'fill-red-500 text-red-500' : ''}`} />
              </button>
            </div>
          </div>

          <Link
            to={`/produit/${product.slug}`}
            className="block aspect-square w-full overflow-hidden rounded-lg bg-white"
          >
            <img
              src={assetUrl(product.image)}
              alt={`${product.shortName} - ${product.brand} Maroc`}
              width={400}
              height={400}
              loading="lazy"
              className="tilt-3d-pop w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-300"
            />
          </Link>
        </div>

        {/* Product Info + CTA */}
        <div className="flex flex-col flex-1 justify-between px-2.5 pt-3 pb-1.5">
          <div>
            <p
              className={`text-[11px] font-bold uppercase tracking-wider mb-0.5 ${
                isDark ? 'text-blue-400' : 'text-slate-500'
              }`}
            >
              {product.brand}
            </p>
            <h3
              className={`text-sm sm:text-[15px] font-bold leading-snug mb-1.5 line-clamp-2 min-h-[40px] ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}
            >
              <Link
                to={`/produit/${product.slug}`}
                className={isDark ? 'hover:text-amber-300 transition-colors' : 'hover:text-[#123EA3] transition-colors'}
              >
                {product.shortName}
              </Link>
            </h3>

            {/* Authentic Tags */}
            <div className="flex flex-wrap gap-1 mb-2.5">
              <span
                className={`inline-block px-2 py-0.5 rounded text-[11px] font-medium ${
                  isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'
                }`}
              >
                {product.goal}
              </span>
              <span
                className={`inline-block px-2 py-0.5 rounded text-[11px] font-medium ${
                  isDark ? 'bg-blue-500/20 text-blue-300' : 'bg-blue-50 text-[#123EA3]'
                }`}
              >
                {product.flavors[0]}
              </span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-2 mb-1.5">
              <span
                className={`text-lg font-extrabold tabular-nums ${
                  isDark ? 'text-amber-400' : 'text-red-600'
                }`}
              >
                {product.price} {SITE_CONFIG.currency}
              </span>
              {product.oldPrice && (
                <span className="text-xs font-medium text-slate-400 line-through tabular-nums">
                  {product.oldPrice} {SITE_CONFIG.currency}
                </span>
              )}
            </div>

            {/* Rating */}
            <div className="flex items-center gap-1 mb-3">
              <div className="flex items-center text-amber-400" aria-label={`Note ${product.rating} sur 5`}>
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className={`w-3.5 h-3.5 ${
                      idx < Math.round(product.rating)
                        ? 'fill-amber-400 text-amber-400'
                        : isDark
                          ? 'text-slate-700'
                          : 'text-slate-200'
                    }`}
                  />
                ))}
              </div>
              <span className="text-[11px] text-slate-400 font-medium tabular-nums">
                ({product.reviewCount})
              </span>
            </div>
          </div>

          <div>
            <button
              type="button"
              onClick={() => addToCart(product)}
              className={`w-full inline-flex items-center justify-center gap-2 font-extrabold text-xs py-2.5 px-3 rounded-[10px] active:scale-[0.98] transition-all shadow-xs ${
                isDark
                  ? 'bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950'
                  : 'bg-[#123EA3] hover:bg-[#0E3293] text-white'
              }`}
            >
              <span>{t.addToCart}</span>
              <ShoppingCart className="w-3.5 h-3.5" />
            </button>

            {showStockProgress && (
              <div className="mt-3">
                <div
                  className={`w-full h-1.5 rounded-full overflow-hidden ${
                    isDark ? 'bg-slate-800' : 'bg-slate-200'
                  }`}
                >
                  <div
                    className={`h-full rounded-full transition-all ${
                      isDark ? 'bg-gradient-to-r from-amber-400 to-red-500' : 'bg-[#123EA3]'
                    }`}
                    style={{ width: `${stockPct}%` }}
                  />
                </div>
                <p
                  className={`text-[11px] font-medium mt-1 tabular-nums ${
                    isDark ? 'text-slate-300' : 'text-slate-500'
                  }`}
                >
                  {t.stockLeftPrefix} {product.stock} {t.stockLeftSuffix}
                </p>
              </div>
            )}
          </div>
        </div>
      </article>
    </Tilt3DCard>
  );
}
