import { useEffect } from 'react';
import { Route, Routes, useLocation, useParams } from 'react-router-dom';
import { CartDrawer } from './components/CartDrawer';
import { CodCheckoutModal } from './components/CodCheckoutModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import { CartProvider } from './context/CartContext';
import { LanguageProvider } from './context/LanguageContext';
import { CityLandingPage } from './pages/CityLandingPage';
import { ContactPage } from './pages/ContactPage';
import { FaqPage } from './pages/FaqPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ShopPage } from './pages/ShopPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function KeyedCategoryShopPage() {
  const { slug } = useParams<{ slug: string }>();
  return <ShopPage key={slug || 'category'} />;
}

export function AppRoutes() {
  return (
    <LanguageProvider>
      <CartProvider>
        <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
          <ScrollToTop />
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/boutique" element={<ShopPage key="boutique-all" />} />
              <Route path="/categorie/:slug" element={<KeyedCategoryShopPage />} />
              <Route path="/produit/:slug" element={<ProductDetailPage />} />
              <Route path="/livraison/:citySlug" element={<CityLandingPage />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
          <CartDrawer />
          <CodCheckoutModal />
          <WhatsAppWidget />
        </div>
      </CartProvider>
    </LanguageProvider>
  );
}
