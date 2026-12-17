import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Check,
  Lock,
  MessageCircle,
  Minus,
  Moon,
  Plus,
  Rocket,
  ShieldCheck,
  ShoppingCart,
  Star,
  Sun,
  Truck,
  Wallet,
} from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { SeoHead } from '../components/SeoHead';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { assetUrl, buildWhatsAppUrl, SITE_CONFIG } from '../config/site';
import { useCart } from '../context/CartContext';
import { getProductBySlug, PRODUCTS } from '../data/products';
import { getSeoForPath } from '../utils/seo';
import { NotFoundPage } from './NotFoundPage';

type DetailTab = 'description' | 'nutrition' | 'usage';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;
  const { addToCart, openCodModal } = useCart();

  const [selectedImgIdx, setSelectedImgIdx] = useState(0);
  const [selectedFlavor, setSelectedFlavor] = useState(product?.flavors[0] || '');
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<DetailTab>('description');
  const [studioDark, setStudioDark] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedImgIdx(0);
      setSelectedFlavor(product.flavors[0] || 'Standard');
      setSelectedVariantIdx(0);
      setQuantity(1);
      setActiveTab('description');
    }
  }, [product]);

  if (!product) {
    return <NotFoundPage />;
  }

  const seo = getSeoForPath(`/produit/${product.slug}`);
  const activeVariant = product.variants[selectedVariantIdx] || product.variants[0];
  const currentPrice = activeVariant?.price ?? product.price;
  const currentOldPrice = activeVariant?.oldPrice ?? product.oldPrice;
  const currentSize = activeVariant?.size ?? product.defaultSize;
  const currentServings = activeVariant?.servings ?? product.servings;
  const savings = currentOldPrice ? currentOldPrice - currentPrice : 0;

  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.goal === product.goal)
  ).slice(0, 3);

  const whatsappDirectMsg = `Bonjour Protein Store Maroc ! Je souhaite commander par WhatsApp (COD) :\n- Produit : ${product.shortName}\n- Taille : ${currentSize}\n- Saveur : ${selectedFlavor}\n- Quantité : ${quantity}\n- Total : ${currentPrice * quantity} DH`;

  return (
    <>
      <SeoHead seo={seo} />

      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          {/* Breadcrumb matching Mockup 5 */}
          <nav aria-label="Fil d'Ariane" className="text-xs text-slate-500 mb-4 flex flex-wrap items-center gap-2">
            <Link to="/" className="hover:text-[#123EA3]">
              Accueil
            </Link>
            <span>›</span>
            <Link to={`/categorie/${product.category}`} className="hover:text-[#123EA3]">
              {product.categoryLabel}
            </Link>
            <span>›</span>
            <span className="font-semibold text-slate-900">{product.shortName}</span>
          </nav>

          {/* Main 2-Column Product Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Interactive 3D Studio Image Gallery */}
            <div className="lg:col-span-6 space-y-4 perspective-1200">
              <Tilt3DCard
                maxTilt={9}
                glareOpacity={studioDark ? 0.18 : 0.1}
                scaleOnHover={1.015}
                className="rounded-2xl"
              >
                <div
                  className={`relative aspect-square w-full rounded-2xl border p-6 flex items-center justify-center overflow-hidden shadow-tactile transition-colors duration-300 ${
                    studioDark
                      ? 'obsidian-grid-bg border-slate-700'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  {/* Top Bar: Studio Mode Toggle + Original Badge */}
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 z-20">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-extrabold ${
                        studioDark
                          ? 'bg-amber-400/20 border border-amber-400/40 text-amber-300'
                          : 'bg-emerald-50 border border-emerald-200 text-emerald-700'
                      }`}
                    >
                      <ShieldCheck className="w-3.5 h-3.5" />
                      100% Authentique
                    </span>

                    <button
                      type="button"
                      onClick={() => setStudioDark((prev) => !prev)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold border transition-colors ${
                        studioDark
                          ? 'bg-white/10 border-white/20 text-white hover:bg-white/20'
                          : 'bg-slate-900 border-slate-800 text-white hover:bg-slate-800'
                      }`}
                      aria-label="Basculer le mode d'éclairage du studio 3D"
                    >
                      {studioDark ? (
                        <>
                          <Sun className="w-3.5 h-3.5 text-amber-300" />
                          <span>Studio Clair</span>
                        </>
                      ) : (
                        <>
                          <Moon className="w-3.5 h-3.5 text-blue-300" />
                          <span>Studio Dark 3D</span>
                        </>
                      )}
                    </button>
                  </div>

                  <img
                    src={assetUrl(product.gallery[selectedImgIdx] || product.image)}
                    alt={`${product.shortName} - Vue ${selectedImgIdx + 1}`}
                    width={600}
                    height={600}
                    className={`tilt-3d-pop w-full h-full object-contain rounded-xl ${
                      studioDark
                        ? 'drop-shadow-[0_24px_30px_rgba(21,69,194,0.45)]'
                        : 'drop-shadow-[0_18px_22px_rgba(15,23,42,0.14)]'
                    }`}
                  />
                </div>
              </Tilt3DCard>

              {product.gallery.length > 1 && (
                <div className="flex items-center gap-3 overflow-x-auto pb-1">
                  {product.gallery.map((imgSrc, idx) => (
                    <button
                      key={`${imgSrc}-${idx}`}
                      type="button"
                      onClick={() => setSelectedImgIdx(idx)}
                      className={`w-20 h-20 rounded-xl border-2 bg-white p-1.5 shrink-0 transition-all ${
                        selectedImgIdx === idx
                          ? 'border-[#123EA3] shadow-xs'
                          : 'border-slate-200 hover:border-slate-300 opacity-80 hover:opacity-100'
                      }`}
                      aria-label={`Afficher l'image ${idx + 1}`}
                    >
                      <img
                        src={assetUrl(imgSrc)}
                        alt=""
                        width={72}
                        height={72}
                        className="w-full h-full object-contain"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right Column: Info, Variants & COD Actions */}
            <div className="lg:col-span-6 space-y-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 uppercase">
                  {product.name}
                </h1>
                <div className="mt-2.5 flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[11px] font-extrabold tracking-wide text-[#123EA3] uppercase">
                    {product.brand}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                    <span className="font-extrabold tabular-nums">{product.rating}</span>
                    <div className="flex items-center text-amber-400">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className={`w-3.5 h-3.5 ${
                            idx < Math.round(product.rating)
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-slate-200'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-slate-500 tabular-nums">({product.reviewCount} avis)</span>
                  </div>
                </div>
              </div>

              {/* Price Box matching Mockup 5 */}
              <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4">
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="text-3xl font-black text-[#123EA3] tabular-nums">
                    {currentPrice} {SITE_CONFIG.currency}
                  </span>
                  {currentOldPrice && (
                    <span className="text-base font-medium text-slate-400 line-through tabular-nums">
                      {currentOldPrice} {SITE_CONFIG.currency}
                    </span>
                  )}
                  {savings > 0 && (
                    <span className="text-xs sm:text-sm font-bold text-red-600 tabular-nums">
                      (Économisez {savings} {SITE_CONFIG.currency})
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-sm font-bold text-emerald-700 mt-1.5 flex items-center gap-2">
                  <Check className="w-4 h-4" />
                  <span>
                    En stock ({activeVariant?.stock ?? product.stock} restants) • Livraison 24-48h au Maroc
                  </span>
                </p>
              </div>

              {/* Saveur Pills */}
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-2">
                  Saveur
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.flavors.map((flavor) => (
                    <button
                      key={flavor}
                      type="button"
                      onClick={() => setSelectedFlavor(flavor)}
                      className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold border transition-all ${
                        selectedFlavor === flavor
                          ? 'border-[#123EA3] bg-blue-50 text-[#123EA3] ring-1 ring-[#123EA3]'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'
                      }`}
                    >
                      {flavor}
                    </button>
                  ))}
                </div>
              </div>

              {/* Taille / Format Pills */}
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-2">
                  Taille <span className="text-slate-400 font-medium">({currentServings})</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((variant, idx) => (
                    <button
                      key={variant.size}
                      type="button"
                      onClick={() => setSelectedVariantIdx(idx)}
                      className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold border transition-all ${
                        selectedVariantIdx === idx
                          ? 'border-[#123EA3] bg-blue-50 text-[#123EA3] ring-1 ring-[#123EA3]'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'
                      }`}
                    >
                      {variant.size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantité + Add to Cart */}
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-2">
                  Quantité
                </p>
                <div className="flex flex-col sm:flex-row items-stretch gap-3">
                  <div className="inline-flex items-center justify-between border border-slate-300 rounded-xl px-2 h-12 sm:w-36 bg-white">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="p-2 text-slate-600 hover:text-slate-900"
                      aria-label="Réduire quantité"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="text-sm font-extrabold text-slate-900 tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      className="p-2 text-slate-600 hover:text-slate-900"
                      aria-label="Augmenter quantité"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      addToCart(product, selectedFlavor, currentSize, currentPrice, quantity)
                    }
                    className="flex-1 h-12 px-6 rounded-xl bg-[#123EA3] hover:bg-[#0E3293] active:scale-[0.98] text-white font-extrabold text-sm shadow-sm transition-all flex items-center justify-center gap-2.5"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    AJOUTER AU PANIER
                  </button>
                </div>
              </div>

              {/* Two Distinct COD Buttons (Fixed duplicate from template!) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={buildWhatsAppUrl(whatsappDirectMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 px-4 rounded-xl border-2 border-emerald-500 text-emerald-700 hover:bg-emerald-50 font-extrabold text-xs flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>COMMANDER PAR WHATSAPP (COD)</span>
                </a>

                <button
                  type="button"
                  onClick={() =>
                    openCodModal({
                      product,
                      flavor: selectedFlavor,
                      size: currentSize,
                      price: currentPrice,
                      quantity,
                    })
                  }
                  className="h-11 px-4 rounded-xl border-2 border-[#123EA3] text-[#123EA3] hover:bg-blue-50 font-extrabold text-xs flex items-center justify-center gap-2 transition-colors"
                >
                  <Rocket className="w-4 h-4 shrink-0" />
                  <span>COMMANDE RAPIDE COD</span>
                </button>
              </div>

              {/* Mini Trust Strip */}
              <div className="grid grid-cols-3 gap-2 py-3 px-4 rounded-xl border border-slate-200 bg-slate-50/70 text-[11px] sm:text-xs font-bold text-slate-700 text-center">
                <div className="flex flex-col sm:flex-row items-center justify-center gap-1.5">
                  <Truck className="w-4 h-4 text-[#123EA3] shrink-0" />
                  <span>Gratuit dès 600 DH</span>
                </div>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-1.5 border-x border-slate-200 px-1">
                  <Wallet className="w-4 h-4 text-[#123EA3] shrink-0" />
                  <span>Paiement COD</span>
                </div>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-1.5">
                  <Lock className="w-4 h-4 text-[#123EA3] shrink-0" />
                  <span>100% Original</span>
                </div>
              </div>

              {/* Tabs matching Mockup 5 */}
              <div className="pt-2">
                <div className="flex items-center gap-6 border-b border-slate-200" role="tablist">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'description'}
                    onClick={() => setActiveTab('description')}
                    className={`pb-3 text-xs sm:text-sm font-extrabold border-b-2 transition-colors ${
                      activeTab === 'description'
                        ? 'border-[#123EA3] text-[#123EA3]'
                        : 'border-transparent text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    Description
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'nutrition'}
                    onClick={() => setActiveTab('nutrition')}
                    className={`pb-3 text-xs sm:text-sm font-extrabold border-b-2 transition-colors ${
                      activeTab === 'nutrition'
                        ? 'border-[#123EA3] text-[#123EA3]'
                        : 'border-transparent text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    Valeurs nutritionnelles
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'usage'}
                    onClick={() => setActiveTab('usage')}
                    className={`pb-3 text-xs sm:text-sm font-extrabold border-b-2 transition-colors ${
                      activeTab === 'usage'
                        ? 'border-[#123EA3] text-[#123EA3]'
                        : 'border-transparent text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    Conseils d’utilisation
                  </button>
                </div>

                <div className="pt-4 text-sm text-slate-700 leading-relaxed">
                  {activeTab === 'description' && <p>{product.description}</p>}
                  {activeTab === 'usage' && <p>{product.usageInstructions}</p>}
                  {activeTab === 'nutrition' && (
                    <div className="overflow-x-auto border border-slate-200 rounded-xl">
                      <table className="w-full text-left text-xs sm:text-sm">
                        <thead className="bg-slate-50 text-slate-900 font-bold border-b border-slate-200">
                          <tr>
                            <th className="py-2.5 px-4">Nutriment</th>
                            <th className="py-2.5 px-4">Par dose</th>
                            <th className="py-2.5 px-4">Pour 100g</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 tabular-nums">
                          {product.nutritionFacts.map((row) => (
                            <tr key={row.label}>
                              <td className="py-2.5 px-4 font-semibold text-slate-900">{row.label}</td>
                              <td className="py-2.5 px-4 text-[#123EA3] font-bold">{row.perServing}</td>
                              <td className="py-2.5 px-4 text-slate-600">{row.per100g}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section aria-labelledby="related-heading" className="py-12 bg-slate-50/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="related-heading" className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-6">
              Compléments souvent achetés ensemble
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
