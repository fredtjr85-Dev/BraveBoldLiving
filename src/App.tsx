import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { CartDrawer } from './components/shop/CartDrawer';
import { VisitorAIAssistant } from './components/ai/VisitorAIAssistant';
import { BraveBoxModal } from './components/foundation/BraveBoxModal';
import { DonationModal } from './components/foundation/DonationModal';
import { ToastContainer } from './components/common/Toast';

import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { BlogPage } from './pages/BlogPage';
import { BlogPostDetail } from './pages/BlogPostDetail';
import { FoundationPage } from './pages/FoundationPage';
import { ServicesPage } from './pages/ServicesPage';
import { ShopPage } from './pages/ShopPage';
import { EventsPage } from './pages/EventsPage';
import { ContactPage } from './pages/ContactPage';
import { AdminLayout } from './pages/admin/AdminLayout';
import { Sparkles } from 'lucide-react';

const AppContent: React.FC = () => {
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [isDonateOpen, setIsDonateOpen] = useState(false);
  const [isBraveBoxOpen, setIsBraveBoxOpen] = useState(false);
  const location = useLocation();

  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className="min-h-screen flex flex-col justify-between">
      {!isAdminRoute && (
        <Navbar
          onOpenAssistant={() => setIsAssistantOpen(true)}
          onOpenDonate={() => setIsDonateOpen(true)}
        />
      )}

      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                onOpenAssistant={() => setIsAssistantOpen(true)}
                onOpenDonate={() => setIsDonateOpen(true)}
                onOpenBraveBox={() => setIsBraveBoxOpen(true)}
              />
            }
          />
          <Route
            path="/about"
            element={
              <AboutPage
                onOpenBraveBox={() => setIsBraveBoxOpen(true)}
                onOpenDonate={() => setIsDonateOpen(true)}
              />
            }
          />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPostDetail />} />
          <Route
            path="/foundation"
            element={
              <FoundationPage
                onOpenBraveBox={() => setIsBraveBoxOpen(true)}
                onOpenDonate={() => setIsDonateOpen(true)}
              />
            }
          />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/admin" element={<AdminLayout />} />
          <Route
            path="*"
            element={
              <HomePage
                onOpenAssistant={() => setIsAssistantOpen(true)}
                onOpenDonate={() => setIsDonateOpen(true)}
                onOpenBraveBox={() => setIsBraveBoxOpen(true)}
              />
            }
          />
        </Routes>
      </main>

      {!isAdminRoute && <Footer />}

      {/* Floating AI Assistant Trigger for visitors */}
      {!isAdminRoute && !isAssistantOpen && (
        <button
          onClick={() => setIsAssistantOpen(true)}
          className="fixed bottom-6 right-6 z-40 p-4 rounded-full bg-gradient-to-tr from-brave-800 via-amber-700 to-brave-900 text-white shadow-2xl hover:scale-110 active:scale-95 transition-all group flex items-center gap-2 border-2 border-amber-300/40"
          title="Open Brave Guide AI Companion"
        >
          <Sparkles className="w-5 h-5 text-amber-300 animate-pulse" />
          <span className="text-xs font-bold hidden sm:inline pr-1">Brave Guide AI</span>
        </button>
      )}

      {/* Modals & Drawers */}
      <CartDrawer />
      <VisitorAIAssistant
        isOpen={isAssistantOpen}
        onClose={() => setIsAssistantOpen(false)}
        onOpenBraveBox={() => {
          setIsAssistantOpen(false);
          setIsBraveBoxOpen(true);
        }}
        onOpenDonate={() => {
          setIsAssistantOpen(false);
          setIsDonateOpen(true);
        }}
      />
      <BraveBoxModal
        isOpen={isBraveBoxOpen}
        onClose={() => setIsBraveBoxOpen(false)}
      />
      <DonationModal
        isOpen={isDonateOpen}
        onClose={() => setIsDonateOpen(false)}
      />
      <ToastContainer />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <StoreProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </StoreProvider>
  );
};

export default App;
