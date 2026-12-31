import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { LanguageProvider } from './src/context/LanguageContext';
import { SeoHead } from './src/components/SeoHead';
import { Header } from './src/components/Header';
import { Footer } from './src/components/Footer';
import { FloatingWhatsApp } from './src/components/FloatingWhatsApp';
import { HomePage } from './src/pages/HomePage';
import { ExpressEntryPage } from './src/pages/ExpressEntryPage';
import { ServiceDetailPage } from './src/pages/ServiceDetailPage';
import { AdminSupportPage } from './src/pages/AdminSupportPage';
import { AboutPage } from './src/pages/AboutPage';
import { FaqPage } from './src/pages/FaqPage';
import { ContactPage } from './src/pages/ContactPage';
import { LegalPage } from './src/pages/LegalPage';
import { NotFoundPage } from './src/pages/NotFoundPage';

const ScrollManager: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
};

const AppShell: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <SeoHead />
      <ScrollManager />
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/entree-express" element={<ExpressEntryPage />} />
          <Route path="/super-visa" element={<ServiceDetailPage slug="super-visa" />} />
          <Route path="/permis-etudes" element={<ServiceDetailPage slug="permis-etudes" />} />
          <Route path="/permis-travail" element={<ServiceDetailPage slug="permis-travail" />} />
          <Route
            path="/travailler-pendant-etudes"
            element={<ServiceDetailPage slug="travailler-pendant-etudes" />}
          />
          <Route path="/visa-visiteur" element={<ServiceDetailPage slug="visa-visiteur" />} />
          <Route
            path="/mobilite-francophone"
            element={<ServiceDetailPage slug="mobilite-francophone" />}
          />
          <Route path="/accompagnement-administratif" element={<AdminSupportPage />} />
          <Route path="/a-propos" element={<AboutPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/mentions-legales" element={<LegalPage slug="mentions-legales" />} />
          <Route path="/confidentialite" element={<LegalPage slug="confidentialite" />} />
          <Route
            path="/conditions-utilisation"
            element={<LegalPage slug="conditions-utilisation" />}
          />
          <Route
            path="/avis-de-non-responsabilite"
            element={<LegalPage slug="avis-de-non-responsabilite" />}
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </LanguageProvider>
  );
};

export default App;
