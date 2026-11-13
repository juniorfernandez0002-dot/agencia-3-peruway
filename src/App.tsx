import React, { useEffect } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { BrisaProvider, useBrisa } from './context/BrisaContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppLogo } from './components/SocialIcons';
import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { TourDetailPage } from './pages/TourDetailPage';
import { AboutPage } from './pages/AboutPage';
import { TripPlannerPage } from './pages/TripPlannerPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
};

const FloatingWhatsAppButton: React.FC = () => {
  const { lang, buildWhatsAppUrl } = useBrisa();
  return (
    <a
      href={buildWhatsAppUrl(
        lang === 'es'
          ? 'Hola PeruWay Travel, quiero asesoría para planificar un viaje.'
          : 'Hello PeruWay Travel, I would like assistance planning a trip.'
      )}
      target="_blank"
      rel="noreferrer"
      aria-label="WhatsApp Concierge"
      title="WhatsApp Concierge"
      className="fixed bottom-20 lg:bottom-5 right-4 sm:right-5 z-40 w-12 h-12 rounded-full bg-[#25D366] hover:bg-[#1EB958] text-white flex items-center justify-center shadow-lg transition-transform hover:scale-105"
    >
      <WhatsAppLogo className="w-6 h-6" />
    </a>
  );
};

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrisaProvider>
        <HashRouter>
          <ScrollToTop />
          <div className="min-h-screen flex flex-col bg-[#F9FCFD] text-[#0E2F44]">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/catalogo" element={<CatalogPage />} />
                <Route path="/viajes/:slug" element={<TourDetailPage />} />
                <Route path="/nosotros" element={<AboutPage />} />
                <Route path="/planificador" element={<TripPlannerPage />} />
                <Route path="*" element={<HomePage />} />
              </Routes>
            </main>
            <Footer />
            <FloatingWhatsAppButton />
          </div>
        </HashRouter>
      </BrisaProvider>
    </MotionConfig>
  );
}

export default App;
