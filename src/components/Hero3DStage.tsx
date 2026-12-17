import { Link } from 'react-router-dom';
import { Award, Flame, MapPin, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import { assetUrl } from '../config/site';
import { UI_TEXT, useLanguage } from '../context/LanguageContext';
import { Tilt3DCard } from './Tilt3DCard';

export function Hero3DStage() {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang];

  return (
    <section className="relative obsidian-grid-bg text-white overflow-hidden border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Athletic Copy & CTAs */}
          <div className="lg:col-span-6 space-y-5 relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/8 border border-white/15 backdrop-blur-xs text-[11px] sm:text-xs font-bold tracking-wider uppercase text-blue-200">
              <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Marrakech Hub • Expédition Express Maroc</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-black tracking-tight leading-[1.06] uppercase">
              <span className="text-white block">DÉPASSE TES LIMITES</span>
              <span className="mt-1.5 inline-block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-white to-amber-300">
                {lang === 'ar' ? t.heroTitle : 'N°1 DES COMPLÉMENTS AU MAROC'}
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
              {t.heroSubtitle}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="pt-1 flex flex-wrap items-center gap-3">
              <a
                href="#ventes-flash"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-black text-xs sm:text-sm shadow-[0_10px_28px_rgba(245,158,11,0.35)] active:scale-[0.98] transition-all"
              >
                <Flame className="w-4 h-4" />
                <span>{t.heroCtaPrimary}</span>
              </a>
              <Link
                to="/categorie/packs-promo"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/18 border border-white/20 text-white font-extrabold text-xs sm:text-sm backdrop-blur-xs active:scale-[0.98] transition-all"
              >
                {t.heroCtaSecondary}
              </Link>
            </div>

            {/* Compact Athletic KPI Strip (tabular-nums) */}
            <div className="pt-4 border-t border-white/10 grid grid-cols-3 gap-3 max-w-md">
              <div>
                <p className="text-lg sm:text-xl font-black text-white tabular-nums">+15 000</p>
                <p className="text-[11px] text-slate-400 font-medium">Clients au Maroc</p>
              </div>
              <div className="border-x border-white/10 px-3">
                <p className="text-lg sm:text-xl font-black text-amber-400 tabular-nums">74</p>
                <p className="text-[11px] text-slate-400 font-medium">Références USA/UE</p>
              </div>
              <div>
                <p className="text-lg sm:text-xl font-black text-blue-400 tabular-nums">24-48H</p>
                <p className="text-[11px] text-slate-400 font-medium">Paiement Cash COD</p>
              </div>
            </div>
          </div>

          {/* Right Interactive 3D Floating Studio Stage */}
          <div className="lg:col-span-6 perspective-1200">
            <Tilt3DCard
              maxTilt={9}
              glareOpacity={0.18}
              scaleOnHover={1.02}
              className="rounded-3xl p-3 bg-gradient-to-br from-white/12 via-white/5 to-blue-500/15 border border-white/15 shadow-[0_24px_64px_rgba(0,0,0,0.6)]"
            >
              <div className="relative rounded-[14px] overflow-hidden bg-gradient-to-b from-slate-100 to-slate-200 p-4 sm:p-6">
                {/* Interactive 3D Hint Pill */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900 text-white text-[10px] font-extrabold tracking-wider uppercase">
                    <Sparkles className="w-3 h-3 text-amber-400" />
                    Vue Studio 3D Interactive
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-600/15 text-emerald-800 text-[10px] font-extrabold">
                    <ShieldCheck className="w-3 h-3" />
                    Scellé Original
                  </span>
                </div>

                {/* Floating 3D Product Bundle */}
                <div className="relative flex items-center justify-center py-2">
                  {/* Ambient Studio Glow behind products */}
                  <div
                    aria-hidden="true"
                    className="absolute w-64 h-64 rounded-full bg-[#1545C2]/20 blur-2xl pointer-events-none"
                  />

                  <img
                    src={assetUrl('/images/hero-bundle.jpg')}
                    alt="100% Whey Isolate, Créatine Monohydrate et Shaker Protein Store Maroc"
                    width={900}
                    height={506}
                    fetchPriority="high"
                    className="relative z-10 w-full max-w-lg aspect-video object-contain rounded-xl animate-hero-float drop-shadow-[0_22px_26px_rgba(15,23,42,0.28)]"
                  />

                  {/* Floating Spec Badge 1 (Top Left, deep translateZ) */}
                  <div className="hidden sm:flex items-center gap-2 absolute top-3 left-2 z-20 px-3 py-2 rounded-xl bg-slate-950/90 text-white border border-white/15 shadow-xl animate-badge-float">
                    <Zap className="w-4 h-4 text-amber-400 shrink-0" />
                    <div className="leading-tight">
                      <p className="text-xs font-black tabular-nums">27g PROTÉINE</p>
                      <p className="text-[10px] text-slate-300">Isolat ultra-pur</p>
                    </div>
                  </div>

                  {/* Floating Spec Badge 2 (Bottom Right, deep translateZ) */}
                  <div className="hidden sm:flex items-center gap-2 absolute bottom-3 right-2 z-20 px-3 py-2 rounded-xl bg-[#123EA3] text-white border border-blue-400/30 shadow-xl animate-badge-float">
                    <Award className="w-4 h-4 text-amber-300 shrink-0" />
                    <div className="leading-tight">
                      <p className="text-xs font-black">0g SUCRE AJOUTÉ</p>
                      <p className="text-[10px] text-blue-100">Vérification colis COD</p>
                    </div>
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          </div>
        </div>
      </div>
    </section>
  );
}
