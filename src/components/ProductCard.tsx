import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { assetUrl, SITE_CONFIG } from '../config/site';
import { useCart } from '../context/CartContext';
import { UI_TEXT, useLanguage } from '../context/LanguageContext';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  showStockProgress?: boolean;
}

export function ProductCard({ product, showStockProgress = false }: ProductCardProps) {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const { lang } = useLanguage();
  const t = UI_TEXT[lang];
  const wishlisted = isInWishlist(product.id);
  const stockPct = Math.min(92, Math.max(18, 100 - product.stock * 8));

  return (
    <article className="group flex flex-col justify-between bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-md hover:border-[#123EA3]/30 transition-all duration-200 overflow-hidden">
      {/* Top Image Frame with Badges */}
      <div className="relative bg-white p-4 pb-2">
        <div className="flex items-center justify-between gap-2 mb-2 min-h-[24px]">
          <div className="flex items-center gap-1.5">
            {product.discountPercent ? (
              <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-red-600 text-white text-[11px] font-extrabold tabular-nums">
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
                      : 'bg-slate-900 text-white'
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
          className="block aspect-square w-full overflow-hidden rounded-xl bg-white"
        >
          <img
            src={assetUrl(product.image)}
            alt={`${product.shortName} - ${product.brand} Maroc`}
            width={400}
            height={400}
            loading="lazy"
            className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-300"
          />
        </Link>
      </div>

      {/* Product Info + CTA */}
      <div className="flex flex-col flex-1 justify-between p-4 pt-2 border-t border-slate-100 bg-white">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-0.5">
            {product.brand}
          </p>
          <h3 className="text-sm sm:text-[15px] font-bold text-slate-900 leading-snug mb-1.5 line-clamp-2 min-h-[40px]">
            <Link to={`/produit/${product.slug}`} className="hover:text-[#123EA3] transition-colors">
              {product.shortName}
            </Link>
          </h3>

          {/* Authentic Tags (Goal + Main Flavor) */}
          <div className="flex flex-wrap gap-1 mb-2.5">
            <span className="inline-block px-2 py-0.5 rounded bg-slate-100 text-[11px] font-medium text-slate-700">
              {product.goal}
            </span>
            <span className="inline-block px-2 py-0.5 rounded bg-blue-50 text-[11px] font-medium text-[#123EA3]">
              {product.flavors[0]}
            </span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-2 mb-1.5">
            <span className="text-lg font-extrabold text-red-600 tabular-nums">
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
                    idx < Math.round(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-200'
                  }`}
                />
              ))}
            </div>
            <span className="text-[11px] text-slate-500 font-medium tabular-nums">
              ({product.reviewCount})
            </span>
          </div>
        </div>

        <div>
          <button
            type="button"
            onClick={() => addToCart(product)}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#123EA3] hover:bg-[#0E3293] active:scale-[0.98] text-white font-bold text-xs py-2.5 px-3 rounded-lg transition-all shadow-xs"
          >
            <span>{t.addToCart}</span>
            <ShoppingCart className="w-3.5 h-3.5" />
          </button>

          {showStockProgress && (
            <div className="mt-3">
              <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#123EA3] rounded-full transition-all"
                  style={{ width: `${stockPct}%` }}
                />
              </div>
              <p className="text-[11px] text-slate-500 font-medium mt-1 tabular-nums">
                {t.stockLeftPrefix} {product.stock} {t.stockLeftSuffix}
              </p>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
