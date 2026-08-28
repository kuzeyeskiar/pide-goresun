import React, { useState, useRef } from 'react';
import HeroSection from './components/HeroSection';
import MasterStory from './components/MasterStory';
import BusinessBanner from './components/BusinessBanner';
import PideMenuBook from './components/PideMenuBook';
import CustomerNotes from './components/CustomerNotes';
import Footer from './components/Footer';
import OrderDrawerModal from './components/OrderDrawerModal';
import GalleryModal from './components/GalleryModal';
import { ShoppingBag } from 'lucide-react';

export default function App() {
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [galleryModalOpen, setGalleryModalOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const appRef = useRef(null);

  // Add to cart WITHOUT interrupting user with popup modal!
  const handleAddToCart = (name, price) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.name === name);
      if (existing) {
        return prev.map((item) =>
          item.name === name ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { name, price, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (name, newQuantity) => {
    if (newQuantity <= 0) {
      setCart((prev) => prev.filter((item) => item.name !== name));
    } else {
      setCart((prev) =>
        prev.map((item) =>
          item.name === name ? { ...item, quantity: newQuantity } : item
        )
      );
    }
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalCartAmount = cart.reduce((acc, item) => {
    const priceNum = parseInt(item.price.replace(/[^0-9]/g, '')) || 0;
    return acc + (priceNum * item.quantity);
  }, 0);

  return (
    <div ref={appRef} style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#FFFFFF' }}>
      {/* 1. Hero: 3x3 Photo Grid, Top Bar with Address/Logo/Phone, Massive Title, 2 Rectangular Buttons & 4 Grey Boxes */}
      <HeroSection
        onOpenOrder={() => setOrderModalOpen(true)}
        onOpenGallery={() => setGalleryModalOpen(true)}
        cartCount={totalCartCount}
      />

      {/* 2. Hakkımızda / Pide Göre Sun Kimdir? Section (Left Text & Right 6-Photo Collage) */}
      <MasterStory />

      {/* 3. Pide Göre Sun Toplu Organizasyon Full-Width Black Banner */}
      <BusinessBanner onOpenOrder={() => setOrderModalOpen(true)} />

      {/* 4. Menu Sections with Dotted Connectors, Circular Thumbnails & Inline Cart Controls */}
      <PideMenuBook
        onAddToCart={handleAddToCart}
        onUpdateQuantity={handleUpdateQuantity}
        onOpenOrder={() => setOrderModalOpen(true)}
        cartItems={cart}
      />

      {/* 5. Misafirlerimizin Yorumları (Testimonials) */}
      <CustomerNotes />

      {/* 6. 3-Column White Footer */}
      <Footer />

      {/* 7. Interactive Order Drawer & WhatsApp / Phone Dispatch (Opens ONLY when user clicks to order) */}
      <OrderDrawerModal
        isOpen={orderModalOpen}
        onClose={() => setOrderModalOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onClearCart={handleClearCart}
      />

      {/* 8. Photo Gallery Lightbox Modal */}
      <GalleryModal
        isOpen={galleryModalOpen}
        onClose={() => setGalleryModalOpen(false)}
      />

      {/* 9. Floating Sticky Cart Pill (Appears when items are in cart) */}
      {totalCartCount > 0 && (
        <button
          onClick={() => setOrderModalOpen(true)}
          style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            zIndex: 9999,
            backgroundColor: '#111111',
            color: '#FFFFFF',
            border: '2px solid #E25D33',
            borderRadius: '40px',
            padding: '12px 24px',
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            boxShadow: '0 10px 35px rgba(0, 0, 0, 0.45)',
            cursor: 'pointer',
            fontFamily: 'inherit'
          }}
          aria-label="Sepeti Aç"
        >
          <div style={{
            backgroundColor: '#E25D33',
            color: '#FFFFFF',
            width: '28px',
            height: '28px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.86rem',
            fontWeight: 900
          }}>
            {totalCartCount}
          </div>
          <div style={{ textAlign: 'left' }}>
            <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#E25D33', fontWeight: 800 }}>
              SEPETİNİZ ({totalCartCount} Ürün)
            </div>
            <div style={{ fontSize: '0.96rem', fontWeight: 900 }}>
              ~{totalCartAmount} ₺ · Siparişi Tamamla →
            </div>
          </div>
        </button>
      )}
    </div>
  );
}
