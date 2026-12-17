import { MoroccanCity } from '../types';

export const MOROCCAN_CITIES: MoroccanCity[] = [
  {
    slug: 'marrakech',
    name: 'Marrakech',
    nameAr: 'مراكش',
    region: 'Marrakech-Safi',
    deliveryTime: 'Livraison Express le jour même (2h à 4h)',
    shippingNote: 'Dépôt principal à Marrakech — Retrait ou coursier direct Guéliz, Hivernage, Massira & Targa.',
    isHub: true,
    popularNeighborhoods: ['Guéliz', 'Hivernage', 'Targa', 'Massira', 'Daoudiate', 'Sidi Ghanem', 'M’hamid'],
    localIntro:
      'Basé au cœur de Marrakech, Protein Store Maroc assure l’expédition le jour même de vos protéines Whey, Créatine et Mass Gainers dans tous les quartiers de la ville ocre avec paiement à la livraison et ouverture du colis devant le livreur.',
    localKeywords: [
      'protéine marrakech',
      'whey isolate marrakech',
      'compléments alimentaires marrakech',
      'créatine guéliz marrakech',
      'achat protéine musculation marrakech',
    ],
  },
  {
    slug: 'casablanca',
    name: 'Casablanca',
    nameAr: 'الدار البيضاء',
    region: 'Casablanca-Settat',
    deliveryTime: 'Livraison Express 24h',
    shippingNote: 'Expédition quotidienne vers Casablanca (Maârif, Anfa, Ain Diab, Hay Hassani, Sidi Bernoussi).',
    popularNeighborhoods: ['Maârif', 'Anfa', 'Ain Diab', 'Bourgogne', 'Gauthier', 'Sidi Maârouf', 'Californie'],
    localIntro:
      'Commandez vos compléments alimentaires importés USA/UE depuis notre plateforme et recevez votre colis à Casablanca en 24h chrono. Paiement cash à la livraison après vérification du scellé de sécurité.',
    localKeywords: [
      'protéine casablanca',
      'whey maroc casablanca',
      'boutique nutrition sportive casablanca',
      'créatine monohydrate casa',
    ],
  },
  {
    slug: 'rabat',
    name: 'Rabat',
    nameAr: 'الرباط',
    region: 'Rabat-Salé-Kénitra',
    deliveryTime: 'Livraison Express 24h',
    shippingNote: 'Livraison à domicile ou au bureau sur Agdal, Hay Riad, Hassan et Souissi.',
    popularNeighborhoods: ['Agdal', 'Hay Riad', 'Hassan', 'Souissi', 'Océan', 'Akkari'],
    localIntro:
      'Sportifs et athlètes de Rabat et Salé : profitez de nos Whey Isolate, BCAA et Pre-Workouts certifiés avec suivi WhatsApp en direct et livraison gratuite dès 600 DH d’achat.',
    localKeywords: [
      'protéine rabat',
      'whey isolate agdal rabat',
      'compléments sportifs rabat salé',
      'mass gainer rabat',
    ],
  },
  {
    slug: 'tanger',
    name: 'Tanger',
    nameAr: 'طنجة',
    region: 'Tanger-Tétouan-Al Hoceïma',
    deliveryTime: 'Livraison 24h à 48h',
    shippingNote: 'Couverture complète de Tanger (Malabata, Centre-ville, Iberia, Bni Makada).',
    popularNeighborhoods: ['Malabata', 'Iberia', 'Centre-ville', 'Marchan', 'Castilla', 'Val Fleuri'],
    localIntro:
      'À Tanger, commandez en ligne ou par WhatsApp sans carte bancaire. Nos produits scellés d’origine arrivent chez vous sous 24h à 48h avec possibilité de vérifier l’authenticité avant paiement.',
    localKeywords: [
      'protéine tanger',
      'whey tanger maroc',
      'créatine tanger livraison',
      'suppléments musculation tanger',
    ],
  },
  {
    slug: 'agadir',
    name: 'Agadir',
    nameAr: 'أكادير',
    region: 'Souss-Massa',
    deliveryTime: 'Livraison Express 24h',
    shippingNote: 'Liaison directe quotidienne Marrakech → Agadir (Talborjt, Hay Mohammadi, Sonaba, Dakhla).',
    popularNeighborhoods: ['Talborjt', 'Hay Mohammadi', 'Founty', 'Dakhla', 'Cité Suisse', 'Inzegane'],
    localIntro:
      'Grâce à notre proximité logistique avec le Souss-Massa depuis Marrakech, vos commandes à Agadir et Inzegane sont livrées en 24h avec paiement à la réception.',
    localKeywords: [
      'protéine agadir',
      'whey isolate agadir',
      'nutrition sportive agadir',
      'mass gainer agadir',
    ],
  },
  {
    slug: 'fes',
    name: 'Fès',
    nameAr: 'فاس',
    region: 'Fès-Meknès',
    deliveryTime: 'Livraison 24h à 48h',
    shippingNote: 'Livraison rapide à Fès Ville Nouvelle, Champs de Course, Narjiss et Zouagha.',
    popularNeighborhoods: ['Ville Nouvelle', 'Champs de Course', 'Narjiss', 'Route d’Imouzzer', 'Saïss'],
    localIntro:
      'Protein Store Maroc accompagne les pratiquants de musculation et de fitness à Fès avec des compléments tracés, des conseils gratuits sur WhatsApp et la livraison gratuite dès 600 DH.',
    localKeywords: [
      'protéine fès',
      'whey fès maroc',
      'compléments musculation fès',
      'créatine fès',
    ],
  },
  {
    slug: 'meknes',
    name: 'Meknès',
    nameAr: 'مكناس',
    region: 'Fès-Meknès',
    deliveryTime: 'Livraison 24h à 48h',
    shippingNote: 'Expédition sécurisée vers Hamria, Marjane, Belle Vue et Sidi Baba.',
    popularNeighborhoods: ['Hamria', 'Marjane', 'Belle Vue', 'Zitoune', 'Sidi Baba'],
    localIntro:
      'Recevez vos packs prise de masse, Whey Isolate et Créatine à Meknès en 24 à 48h, avec paiement en espèces uniquement à la remise du colis.',
    localKeywords: ['protéine meknès', 'whey meknès', 'mass gainer meknès maroc'],
  },
  {
    slug: 'oujda',
    name: 'Oujda',
    nameAr: 'وجدة',
    region: 'Oriental',
    deliveryTime: 'Livraison 48h',
    shippingNote: 'Livraison à domicile dans tout l’Oriental (Oujda, Berkane, Nador).',
    popularNeighborhoods: ['Centre-ville', 'Al Qods', 'Lazaret', 'Sidi Yahya'],
    localIntro:
      'Nos partenaires transport desservent Oujda et toute la région de l’Oriental sous 48h, avec contrôle visuel autorisé devant le livreur avant paiement.',
    localKeywords: ['protéine oujda', 'whey oujda maroc', 'compléments alimentaires oriental'],
  },
  {
    slug: 'kenitra',
    name: 'Kénitra',
    nameAr: 'القنيطرة',
    region: 'Rabat-Salé-Kénitra',
    deliveryTime: 'Livraison 24h à 48h',
    shippingNote: 'Livraison express à Kénitra (Centre, Maâmora, Val Fleuri, Ouled Oujih).',
    popularNeighborhoods: ['Centre-ville', 'Maâmora', 'Val Fleuri', 'Mimosa', 'Bir Rami'],
    localIntro:
      'À Kénitra, commandez en toute confiance sur Protein Store Maroc : produits 100% scellés, conseils de coach gratuits 7j/7 et paiement à la livraison.',
    localKeywords: ['protéine kénitra', 'whey kénitra', 'créatine kénitra maroc'],
  },
  {
    slug: 'tetouan',
    name: 'Tétouan',
    nameAr: 'تطوان',
    region: 'Tanger-Tétouan-Al Hoceïma',
    deliveryTime: 'Livraison 48h',
    shippingNote: 'Livraison rapide à Tétouan, Martil et M’diq.',
    popularNeighborhoods: ['Ensanche', 'Wilaya', 'Martil', 'M’diq', 'Touabel'],
    localIntro:
      'Commandez vos compléments de musculation depuis Tétouan, Martil ou M’diq et profitez de la livraison gratuite dès 600 DH d’achat.',
    localKeywords: ['protéine tétouan', 'whey martil tétouan', 'suppléments tétouan'],
  },
];

export function getCityBySlug(slug: string): MoroccanCity | undefined {
  return MOROCCAN_CITIES.find((c) => c.slug === slug);
}
