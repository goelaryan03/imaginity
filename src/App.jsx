import React, { useEffect, useLayoutEffect, useState } from 'react';
import { ToastProvider } from './context/ToastContext';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ProductProvider } from './context/ProductContext';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import FeaturedSection from './components/FeaturedSection';
import ProductCatalog from './components/ProductCatalog';
import CustomDesignBanner from './components/CustomDesignBanner';
import StudioFaq from './components/StudioFaq';
import Footer from './components/Footer';
import ModelUploadModal from './components/ModelUploadModal';
import ThemeStudioModal from './components/ThemeStudioModal';
import AdminLoginModal from './components/AdminLoginModal';
import AdminDashboard from './components/AdminDashboard';
import ToastContainer from './components/ToastContainer';

function ImaginityShell() {
  const { user } = useAuth();
  const [page, setPage] = useState('home');
  const [pendingSection, setPendingSection] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const [showDash, setShowDash] = useState(false);
  const [showTheme, setShowTheme] = useState(false);
  const [showUpload, setShowUpload] = useState(false);
  const openAdmin = () => (user ? setShowDash(true) : setShowLogin(true));

  const navigate = (target, sectionId = null) => {
    setPage(target);
    setPendingSection(sectionId);
  };

  useLayoutEffect(() => {
    const html = document.documentElement;
    const prevBehavior = html.style.scrollBehavior;
    html.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    html.scrollTop = 0;
    document.body.scrollTop = 0;
    html.style.scrollBehavior = prevBehavior;

    if (pendingSection) {
      requestAnimationFrame(() => {
        document.getElementById(pendingSection)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setPendingSection(null);
      });
    }
  }, [page, pendingSection]);

  useEffect(() => {
    const check = () => { if (window.location.hash === '#admin' || window.location.pathname.endsWith('/admin')) openAdmin(); };
    check();
    window.addEventListener('hashchange', check);
    return () => window.removeEventListener('hashchange', check);
  }, [user]);

  return (
    <div className="min-h-screen th-bg-primary th-text-on-primary">
      <Navbar onAdminTrigger={openAdmin} onNavigate={navigate} />
      <main>
        {page === 'home' ? (
          <>
            <HeroSection onOpenUpload={() => setShowUpload(true)} />
            <FeaturedSection onViewAll={() => navigate('products')} />
            <CustomDesignBanner onOpenUpload={() => setShowUpload(true)} />
            <StudioFaq />
          </>
        ) : (
          <ProductCatalog onBackHome={() => navigate('home')} />
        )}
      </main>
      <Footer onAdminTrigger={openAdmin} onOpenTheme={() => setShowTheme(true)} />
      <ModelUploadModal isOpen={showUpload} onClose={() => setShowUpload(false)} />
      <ThemeStudioModal isOpen={showTheme} onClose={() => setShowTheme(false)} />
      <AdminLoginModal isOpen={showLogin} onClose={() => setShowLogin(false)} onSuccess={() => { setShowLogin(false); setShowDash(true); }} />
      {showDash && user && <AdminDashboard onClose={() => setShowDash(false)} />}
      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AuthProvider>
          <ProductProvider>
            <ImaginityShell />
          </ProductProvider>
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}
