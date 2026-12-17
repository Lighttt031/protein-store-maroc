import { FaqItem } from '../types';

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-authenticite',
    question: 'Les produits sont-ils 100% originaux ?',
    questionAr: 'هل المنتجات أصلية 100%؟',
    answer:
      'Oui, tous nos compléments sont importés directement des États-Unis et d’Europe auprès de distributeurs agréés avec scellé constructeur inviolable, numéro de lot traçable et date de péremption longue.',
    answerAr:
      'نعم، جميع مكملاتنا مستوردة مباشرة من الولايات المتحدة وأوروبا من موزعين معتمدين، مع ختم المصنع الأصلي ورقم دفعة قابل للتتبع.',
    category: 'authenticite',
  },
  {
    id: 'faq-delais',
    question: 'Quels sont les délais de livraison au Maroc ?',
    questionAr: 'ما هي مدة التوصيل داخل المغرب؟',
    answer:
      'Livraison le jour même à Marrakech (2h à 4h). Pour Casablanca, Rabat, Agadir, Tanger, Fès, Meknès et toutes les autres villes du Maroc, la livraison s’effectue en 24h à 48h ouvrées.',
    answerAr:
      'التوصيل في نفس اليوم بمراكش (من ساعتين إلى 4 ساعات)، وفي 24 إلى 48 ساعة لجميع المدن المغربية (الدار البيضاء، الرباط، أكادير، طنجة، فاس...).',
    category: 'livraison',
  },
  {
    id: 'faq-cod',
    question: 'Comment fonctionne le paiement à la livraison (COD) ?',
    questionAr: 'كيفاش كيخدم الدفع عند الاستلام؟',
    answer:
      'Aucune carte bancaire n’est requise. Vous passez commande sur le site ou via WhatsApp, et vous réglez le montant total en espèces uniquement lorsque le livreur vous remet le colis en main propre.',
    answerAr:
      'ماتحتاجش بطاقة بنكية. كتدوز الطلب فالموقع أو عبر واتساب، وكتخلص نقداً فقط ملي يوصلك الطلب ليديك.',
    category: 'paiement',
  },
  {
    id: 'faq-frais',
    question: 'Y a-t-il des frais de livraison ?',
    questionAr: 'واش كاين مصاريف التوصيل؟',
    answer:
      'La livraison est 100% GRATUITE partout au Maroc dès 600 DH d’achat. Pour toute commande inférieure à 600 DH, un forfait fixe de 30 DH s’applique quelle que soit votre ville.',
    answerAr:
      'التوصيل مجاني 100% لجميع مدن المغرب ابتداءً من 600 درهم. تحت هذا المبلغ، ثمن التوصيل ثابت وهو 30 درهم فقط.',
    category: 'livraison',
  },
  {
    id: 'faq-verification',
    question: 'Puis-je vérifier le colis avant de payer ?',
    questionAr: 'واش نقدر نتحقق من الطرد قبل ما نخلص؟',
    answer:
      'Absolument. Vous avez le droit d’ouvrir le carton devant le livreur pour vérifier l’état du pot, les saveurs commandées, le scellé et la date de validité avant de régler votre commande.',
    answerAr:
      'أكيد! يمكنك فتح الطرد أمام الموزع للتأكد من المنتج، النكهة، ختم الأمان وتاريخ الصلاحية قبل الدفع.',
    category: 'authenticite',
  },
  {
    id: 'faq-whatsapp',
    question: 'Comment contacter un conseiller WhatsApp ?',
    questionAr: 'كيفاش نتواصل مع خبير التغذية عبر واتساب؟',
    answer:
      'Notre équipe de coachs et le service commandes sont disponibles 7j/7 de 9h à 23h au 06 04 47 38 51 (WhatsApp) pour vous orienter selon votre objectif : sèche, prise de masse ou récupération.',
    answerAr:
      'فريقنا وخبراء التغذية متاحين 7 أيام على 7 من 9 صباحاً حتى 11 ليلاً على الرقم 0604473851 لإرشادك حسب هدفك.',
    category: 'conseil',
  },
];
