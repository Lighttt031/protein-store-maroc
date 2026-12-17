import React, { createContext, useContext, useEffect, useState } from 'react';
import { Language } from '../types';

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  isRtl: boolean;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const UI_TEXT = {
  fr: {
    announcement:
      'LIVRAISON EXPRESS 24-48H PARTOUT AU MAROC | PRODUITS 100% AUTHENTIQUES | PAIEMENT À LA LIVRAISON (COD)',
    navProteins: 'PROTÉINES',
    navMass: 'PRISE DE MASSE',
    navCreatine: 'CRÉATINE',
    navPacks: 'PACKS PROMO',
    navAccessories: 'ACCESSOIRES',
    navShop: 'BOUTIQUE',
    navFaq: 'FAQ',
    searchPlaceholder: 'Rechercher un produit, une marque (Whey, Créatine...)',
    wishlist: 'Wishlist',
    cart: 'Panier',
    heroTitle: 'DÉPASSE TES LIMITES • LE N°1 DES COMPLÉMENTS AU MAROC',
    heroSubtitle: 'PROTEIN STORE MAROC • Importation Directe USA/UE • Paiement à la Livraison (COD) depuis Marrakech',
    heroCtaPrimary: 'VOIR LES PROMOS',
    heroCtaSecondary: 'DÉCOUVRIR LES PACKS',
    usp1: '100% Authentique',
    usp2: 'Paiement à la Livraison',
    usp3: 'Livraison 24h/48h',
    usp4: 'Conseil Expert WhatsApp',
    categoriesTitle: 'PARCOURIR PAR OBJECTIF & CATÉGORIE',
    categoriesSubtitle: 'Trouvez les compléments adaptés à vos objectifs fitness',
    discoverCategory: 'Découvrir la catégorie',
    flashTitle: 'VENTES FLASH - OFFRES LIMITÉES',
    flashSubtitle: 'Profitez de réductions exclusives jusqu’à épuisement des stocks',
    addToCart: 'AJOUTER AU PANIER',
    stockLeftPrefix: 'Plus que',
    stockLeftSuffix: 'en stock',
    faqTitle: 'FOIRE AUX QUESTIONS (FAQ) - TOUT SAVOIR',
    faqSubtitle: 'Des questions ? Nous y répondons',
    faqSearchPlaceholder: 'Rechercher une question...',
    needImmediateHelp: 'Besoin d’aide immédiate ?',
    contactWhatsapp: 'CONTACTER SUR WHATSAPP',
    whatsappTitle: 'CONSEIL & COMMANDE DIRECTE WHATSAPP',
    whatsappSubtitle:
      'Assistance nutritionnelle gratuite et commande rapide sur WhatsApp partout au Maroc',
    launchWhatsapp: 'Lancer la discussion WhatsApp',
    myCart: 'MON PANIER',
    freeShippingUnlocked: 'Livraison gratuite activée !',
    freeShippingMissingPrefix: 'Plus que',
    freeShippingMissingSuffix: 'pour la livraison gratuite',
    emptyCartTitle: 'Votre panier est vide',
    emptyCartDesc: 'Ajoutez vos protéines, créatines ou packs pour profiter de la livraison express au Maroc.',
    exploreShop: 'Découvrir la boutique',
    subtotal: 'Sous-total',
    shipping: 'Livraison',
    shippingFree: 'GRATUITE',
    total: 'Total',
    fastOrderCod: 'COMMANDER RAPIDEMENT',
    codSubtext: '(Paiement à la Livraison)',
    continueShopping: 'Continuer mes achats',
    codBadgeNote: 'Paiement en espèces à la livraison • Vérification colis possible',
  },
  ar: {
    announcement:
      'توصيل سريع 24-48 ساعة لجميع مدن المغرب | منتجات أصلية 100% | الدفع عند الاستلام',
    navProteins: 'البروتينات',
    navMass: 'تضخيم العضلات',
    navCreatine: 'الكرياتين',
    navPacks: 'باقات التوفير',
    navAccessories: 'إكسسوارات',
    navShop: 'المتجر',
    navFaq: 'الأسئلة الشائعة',
    searchPlaceholder: 'ابحث عن منتج أو علامة تجارية (واي، كرياتين...)',
    wishlist: 'المفضلة',
    cart: 'السلة',
    heroTitle: 'تجاوز حدودك • المتجر رقم 1 للمكملات الغذائية بالمغرب',
    heroSubtitle: 'PROTEIN STORE MAROC • استيراد مباشر أمريكا وأوروبا • الدفع عند الاستلام من مراكش لكل المغرب',
    heroCtaPrimary: 'اكتشف العروض',
    heroCtaSecondary: 'تصفح الباقات',
    usp1: 'أصلي 100%',
    usp2: 'الدفع عند الاستلام',
    usp3: 'توصيل 24-48 ساعة',
    usp4: 'استشارة واتساب مجانية',
    categoriesTitle: 'تصفح حسب الهدف والفئة',
    categoriesSubtitle: 'اختر المكملات المناسبة لأهدافك الرياضية',
    discoverCategory: 'اكتشف الفئة',
    flashTitle: 'عروض فلاش محدودة',
    flashSubtitle: 'استفد من تخفيضات حصرية قبل نفاذ الكمية',
    addToCart: 'أضف إلى السلة',
    stockLeftPrefix: 'متبقي فقط',
    stockLeftSuffix: 'في المخزون',
    faqTitle: 'الأسئلة الشائعة - كل ما تحتاج معرفته',
    faqSubtitle: 'لديك سؤال؟ نجاوبك بوضوح',
    faqSearchPlaceholder: 'ابحث عن سؤال...',
    needImmediateHelp: 'تحتاج مساعدة فورية؟',
    contactWhatsapp: 'تواصل عبر واتساب',
    whatsappTitle: 'استشارة مجانية وطلب مباشر عبر واتساب',
    whatsappSubtitle: 'خبراء التغذية الرياضية معكم طيلة الأسبوع في جميع مدن المغرب',
    launchWhatsapp: 'ابدأ المحادثة على واتساب',
    myCart: 'سلة المشتريات',
    freeShippingUnlocked: 'التوصيل المجاني مفعّل!',
    freeShippingMissingPrefix: 'متبقي فقط',
    freeShippingMissingSuffix: 'للحصول على توصيل مجاني',
    emptyCartTitle: 'سلة المشتريات فارغة',
    emptyCartDesc: 'أضف البروتين أو الكرياتين للاستفادة من التوصيل السريع بالمغرب.',
    exploreShop: 'تصفح المتجر',
    subtotal: 'المجموع الفرعي',
    shipping: 'التوصيل',
    shippingFree: 'مجاني',
    total: 'المجموع الإجمالي',
    fastOrderCod: 'اطلب الآن بسرعة',
    codSubtext: '(الدفع نقداً عند الاستلام)',
    continueShopping: 'مواصلة التسوق',
    codBadgeNote: 'الدفع نقداً عند الاستلام • إمكانية فحص الطرد قبل الدفع',
  },
} as const;

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Language>('fr');

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang === 'ar' ? 'ar-MA' : 'fr-MA';
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    }
  }, [lang]);

  const toggleLang = () => setLang((prev) => (prev === 'fr' ? 'ar' : 'fr'));

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, isRtl: lang === 'ar' }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
