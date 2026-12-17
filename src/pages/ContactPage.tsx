import { SeoHead } from '../components/SeoHead';
import { WhatsAppSupportSection } from '../components/WhatsAppSupportSection';
import { FaqSection } from '../components/FaqSection';
import { getSeoForPath } from '../utils/seo';

export function ContactPage() {
  const seo = getSeoForPath('/contact');
  return (
    <>
      <SeoHead seo={seo} />
      <h1 className="sr-only">Conseil Nutrition et Commande WhatsApp - Protein Store Maroc</h1>
      <WhatsAppSupportSection />
      <FaqSection />
    </>
  );
}
