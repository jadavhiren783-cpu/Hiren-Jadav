/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import AboutTrustSection from './components/AboutTrustSection';
import BanquetHallsSection from './components/BanquetHallsSection';
import CartDrawer from './components/CartDrawer';
import EnquiryWhatsAppSection, {
  EnquiryMode,
} from './components/EnquiryWhatsAppSection';
import FloatingWhatsAppButton from './components/FloatingWhatsAppButton';
import Footer from './components/Footer';
import GallerySection from './components/GallerySection';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import OnlineMenuSection from './components/OnlineMenuSection';
import { HALL_SPACES } from './data/restaurantData';

const CART_STORAGE_KEY = 'saubhagya_dholka_cart_v1';

export default function App() {
  const [cart, setCart] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<string, number>) : {};
    } catch {
      return {};
    }
  });
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedHall, setSelectedHall] = useState(HALL_SPACES[0].name);
  const [enquiryMode, setEnquiryMode] = useState<EnquiryMode>('hall');

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage write errors in restricted environments
    }
  }, [cart]);

  const handleAddItem = (id: string) => {
    setCart((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  };

  const handleRemoveItem = (id: string) => {
    setCart((prev) => {
      const current = prev[id] || 0;
      if (current <= 1) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return { ...prev, [id]: current - 1 };
    });
  };

  const handleClearCart = () => {
    setCart({});
  };

  const scrollToEnquiry = (hallName?: string) => {
    if (hallName) {
      setSelectedHall(hallName);
    }
    setEnquiryMode('hall');
    const el = document.getElementById('enquiry');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const cartCount = Object.values(cart).reduce((sum, qty) => sum + qty, 0);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-stone-900">
      <Header cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />

      <main>
        <HeroSection onBookHallClick={() => scrollToEnquiry()} />

        <OnlineMenuSection
          cart={cart}
          onAddItem={handleAddItem}
          onRemoveItem={handleRemoveItem}
          onOpenCart={() => setCartOpen(true)}
        />

        <BanquetHallsSection onSelectHall={(name) => scrollToEnquiry(name)} />

        <AboutTrustSection />

        <GallerySection />

        <EnquiryWhatsAppSection
          selectedHall={selectedHall}
          enquiryMode={enquiryMode}
          onModeChange={setEnquiryMode}
        />
      </main>

      <Footer />

      <FloatingWhatsAppButton />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onAddItem={handleAddItem}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
