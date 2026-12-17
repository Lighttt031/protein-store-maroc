import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Rocket, ShoppingBag, Trash2, X } from 'lucide-react';
import { assetUrl, SITE_CONFIG } from '../config/site';
import { useCart } from '../context/CartContext';
import { UI_TEXT, useLanguage } from '../context/LanguageContext';

export function CartDrawer() {
  const {
    items,
    isDrawerOpen,
    subtotal,
    shippingFee,
    total,
    freeShippingProgress,
    remainingForFreeShipping,
    totalItems,
    closeDrawer,
    openCodModal,
    updateQuantity,
    removeItem,
  } = useCart();
  const { lang } = useLanguage();
  const t = UI_TEXT[lang];

  useEffect(() => {
    if (!isDrawerOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={t.myCart}
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-[2px] transition-opacity"
        onClick={closeDrawer}
      />

      {/* Slide-over Panel */}
      <aside className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col z-10 border-l border-slate-200">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200">
          <h2 className="text-base font-extrabold text-slate-900 tracking-tight tabular-nums">
            {t.myCart}{' '}
            <span className="text-sm font-medium text-slate-500">
              ({totalItems} {totalItems <= 1 ? 'article' : 'articles'})
            </span>
          </h2>
          <button
            type="button"
            onClick={closeDrawer}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            aria-label="Fermer le panier"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress Banner */}
        <div className="px-5 py-3 bg-slate-50 border-b border-slate-200">
          <div className="flex items-center justify-between text-xs font-bold mb-1.5">
            {remainingForFreeShipping === 0 && subtotal > 0 ? (
              <span className="text-emerald-700">{t.freeShippingUnlocked}</span>
            ) : (
              <span className="text-slate-700 tabular-nums">
                {t.freeShippingMissingPrefix}{' '}
                <strong className="text-[#123EA3]">
                  {remainingForFreeShipping} {SITE_CONFIG.currency}
                </strong>{' '}
                {t.freeShippingMissingSuffix}
              </span>
            )}
            <span className="text-emerald-600 tabular-nums">{freeShippingProgress}%</span>
          </div>
          <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-[#123EA3] rounded-full transition-all duration-300"
              style={{ width: `${freeShippingProgress}%` }}
            />
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 text-[#123EA3] flex items-center justify-center mb-4">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <p className="text-base font-bold text-slate-900 mb-1">{t.emptyCartTitle}</p>
              <p className="text-sm text-slate-500 max-w-xs mb-6">{t.emptyCartDesc}</p>
              <Link
                to="/boutique"
                onClick={closeDrawer}
                className="px-5 py-2.5 rounded-lg bg-[#123EA3] hover:bg-[#0E3293] text-white text-sm font-bold transition-colors"
              >
                {t.exploreShop}
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {items.map((item) => (
                <li
                  key={`${item.productId}-${item.flavor}-${item.size}`}
                  className="py-3.5 flex items-start gap-3.5"
                >
                  <Link
                    to={`/produit/${item.slug}`}
                    onClick={closeDrawer}
                    className="w-16 h-16 rounded-xl border border-slate-200 bg-white p-1 shrink-0"
                  >
                    <img
                      src={assetUrl(item.image)}
                      alt={item.name}
                      width={64}
                      height={64}
                      className="w-full h-full object-contain"
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        to={`/produit/${item.slug}`}
                        onClick={closeDrawer}
                        className="text-sm font-bold text-slate-900 hover:text-[#123EA3] leading-snug"
                      >
                        {item.name}
                      </Link>
                      <span className="text-sm font-extrabold text-[#123EA3] tabular-nums shrink-0">
                        {item.price * item.quantity} {SITE_CONFIG.currency}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {item.flavor} • {item.size}
                    </p>

                    <div className="flex items-center justify-between mt-2.5">
                      <div className="inline-flex items-center border border-slate-200 rounded-lg bg-white">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.productId, item.flavor, item.size, -1)}
                          className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-l-lg"
                          aria-label="Diminuer la quantité"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-xs font-bold text-slate-900 tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.productId, item.flavor, item.size, 1)}
                          className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-r-lg"
                          aria-label="Augmenter la quantité"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(item.productId, item.flavor, item.size)}
                        className="p-1.5 text-slate-400 hover:text-red-600 transition-colors"
                        aria-label={`Supprimer ${item.name}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Totals & COD CTA */}
        {items.length > 0 && (
          <div className="border-t border-slate-200 px-5 py-4 bg-slate-50/70 space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex items-center justify-between text-slate-600">
                <span>{t.subtotal}:</span>
                <span className="font-bold text-slate-900 tabular-nums">
                  {subtotal} {SITE_CONFIG.currency}
                </span>
              </div>
              <div className="flex items-center justify-between text-slate-600">
                <span>{t.shipping}:</span>
                <span
                  className={`font-bold tabular-nums ${
                    shippingFee === 0 ? 'text-emerald-700' : 'text-slate-900'
                  }`}
                >
                  {shippingFee === 0 ? t.shippingFree : `${shippingFee} ${SITE_CONFIG.currency}`}
                </span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-slate-200 text-base">
                <span className="font-extrabold text-slate-900">{t.total}:</span>
                <span className="text-lg font-extrabold text-[#123EA3] tabular-nums">
                  {total} {SITE_CONFIG.currency}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => openCodModal()}
              className="w-full py-3 px-4 rounded-xl bg-[#123EA3] hover:bg-[#0E3293] active:scale-[0.98] text-white transition-all shadow-sm flex flex-col items-center justify-center"
            >
              <span className="inline-flex items-center gap-2 text-sm font-extrabold">
                <Rocket className="w-4 h-4" />
                {t.fastOrderCod}
              </span>
              <span className="text-[11px] text-blue-100 font-medium">{t.codSubtext}</span>
            </button>

            <button
              type="button"
              onClick={closeDrawer}
              className="w-full py-2.5 px-4 rounded-xl border border-[#123EA3]/30 bg-white hover:bg-slate-50 text-[#123EA3] text-sm font-bold transition-colors"
            >
              {t.continueShopping}
            </button>

            <p className="text-[11px] text-slate-500 text-center">{t.codBadgeNote}</p>
          </div>
        )}
      </aside>
    </div>
  );
}
