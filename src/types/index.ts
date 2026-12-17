export type Language = 'fr' | 'ar';

export type CategorySlug =
  | 'proteines-whey'
  | 'prise-de-masse'
  | 'creatine-force'
  | 'pre-workout'
  | 'seche-bruleurs'
  | 'packs-promo'
  | 'acides-amines-sante'
  | 'accessoires';

export type GoalTag = 'Muscle sec' | 'Prise de masse' | 'Force & Endurance' | 'Énergie & Focus' | 'Sèche & Définition';

export interface ProductVariant {
  size: string;
  servings: string;
  price: number;
  oldPrice?: number;
  stock: number;
}

export interface ProductNutritionRow {
  label: string;
  perServing: string;
  per100g: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  brand: string;
  category: CategorySlug;
  categoryLabel: string;
  goal: GoalTag;
  price: number;
  oldPrice?: number;
  discountPercent?: number;
  badge?: 'Best-Seller' | 'Nouveau' | 'Promo' | 'Pack Éco';
  isFlashSale?: boolean;
  rating: number;
  reviewCount: number;
  stock: number;
  defaultSize: string;
  servings: string;
  flavors: string[];
  variants: ProductVariant[];
  image: string;
  gallery: string[];
  shortDescription: string;
  description: string;
  usageInstructions: string;
  nutritionFacts: ProductNutritionRow[];
  keywords: string[];
}

export interface CategoryInfo {
  slug: CategorySlug;
  name: string;
  nameAr: string;
  badgeText: string;
  description: string;
  descriptionAr: string;
  seoTitle: string;
  seoDescription: string;
  iconType: 'whey' | 'gainer' | 'creatine' | 'preworkout' | 'fatburner' | 'pack' | 'amino' | 'accessory';
  image: string;
  isPrimary?: boolean;
}

export interface MoroccanCity {
  slug: string;
  name: string;
  nameAr: string;
  region: string;
  deliveryTime: string;
  shippingNote: string;
  isHub?: boolean;
  popularNeighborhoods: string[];
  localIntro: string;
  localKeywords: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  questionAr: string;
  answer: string;
  answerAr: string;
  category: 'authenticite' | 'livraison' | 'paiement' | 'conseil';
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  brand: string;
  image: string;
  flavor: string;
  size: string;
  price: number;
  quantity: number;
}

export interface SeoMetadata {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: 'website' | 'product' | 'article';
  ogImage?: string;
  ogImageAlt?: string;
  keywords?: string[];
  productMeta?: {
    priceAmount: number;
    priceCurrency: string;
    availability: 'in stock' | 'out of stock';
    brand: string;
  };
  jsonLd?: Record<string, unknown>[];
}
