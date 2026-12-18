import React, { useEffect } from 'react';
import { BrowserRouter as Router, MemoryRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SazoArchSvgDef from './components/SazoArch';
import GlobalAmbientBackground from './components/GlobalAmbientBackground';
import { AudioProvider } from './context/AudioContext';

import HomePage from './pages/HomePage';
import MissionPage, { ProductsPage } from './pages/MissionPage';
import PrivacyPage from './pages/PrivacyPage';
import TermsPage from './pages/TermsPage';
import NotFoundPage from './pages/NotFoundPage';
import SeoHead from './components/SeoHead';
import BidnavaPage from './pages/BidnavaPage';

// Auto-scroll to top on route change
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) { requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView()); } else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export function AppContent() {
  const { pathname } = useLocation();
  if (pathname.replace(/\/$/, "") === "/bidnava") return <BidnavaPage />;
  return (
    <div className="min-h-screen relative text-[#29251F] selection:bg-[#DECDB6] selection:text-[#29251F] flex flex-col justify-between overflow-x-hidden">
      
      {/* Global Ambient Background Video (Warm Clouds Drift across entire website except Hero) */}
      <GlobalAmbientBackground />

      {/* Global Signature SAZO Arch SVG Definitions */}
      <SazoArchSvgDef />

      {/* Universal Multi-Page Architectural Navigation */}
      <Navbar />

      {/* Dynamic Multi-Page Router */}
      <main className="flex-grow relative z-10">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/mission" element={<MissionPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          {['/services','/services/*','/studio','/ai-designer','/voice-designer','/what-we-do','/pricing','/partnership','/begin'].map(path=><Route key={path} path={path} element={<Navigate to="/products" replace />} />)}
          {['/about','/approach','/results','/journal','/why-kamn','/principles','/how-it-works'].map(path=><Route key={path} path={path} element={<Navigate to="/mission" replace />} />)}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      {/* Universal Architectural Footer */}
      <Footer />

    </div>
  );
}

export default function App() {
  return (
    <AudioProvider>
      <Router>
        <ScrollToTop />
        <SeoHead />
        <AppContent />
      </Router>
    </AudioProvider>
  );
}

// Dedicated Prerendering Entry Point for Build-Time SSR
export function PrerenderApp({ url }) {
  return (
    <AudioProvider>
      <MemoryRouter initialEntries={[url]}>
        <AppContent />
      </MemoryRouter>
    </AudioProvider>
  );
}

