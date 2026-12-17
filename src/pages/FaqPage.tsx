import { FaqSection } from '../components/FaqSection';
import { SeoHead } from '../components/SeoHead';
import { WhatsAppSupportSection } from '../components/WhatsAppSupportSection';
import { getSeoForPath } from '../utils/seo';

export function FaqPage() {
  const seo = getSeoForPath('/faq');
  return (
    <>
      <SeoHead seo={seo} />
      <h1 className="sr-only">Foire Aux Questions et Centre d'Aide - Protein Store Maroc</h1>
      <FaqSection />
      <WhatsAppSupportSection />
    </>
  );
}
