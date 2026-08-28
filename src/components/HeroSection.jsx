import React from 'react';
import { BRAND_INFO } from '../data/pideData';
import { ShoppingBag } from 'lucide-react';

export default function HeroSection({ onOpenOrder, onOpenGallery, cartCount = 0 }) {
  const heroPhotos = [
    '/hero-pide.jpg',
    '/pide-kavurma.jpg',
    '/pide-kolot.jpg',
    '/oven-master.jpg',
    '/hero-pide.jpg',
    '/pide-kavurma.jpg',
    '/pide-kolot.jpg',
    '/oven-master.jpg',
    '/hero-pide.jpg'
  ];

  return (
    <div>
      {/* Hero with 3x3 Photo Collage & Overlay */}
      <section className="hero-wrapper-main">
        {/* Photo Grid Collage in Background */}
        <div className="hero-photo-grid">
          {heroPhotos.map((src, idx) => (
            <img
              key={idx}
              src={src}
              alt="Pide Göre Sun Lezzetleri"
              className="hero-photo-cell"
            />
          ))}
        </div>

        {/* Darkened Semi-transparent Overlay */}
        <div className="hero-overlay" />

        {/* Foreground Content */}
        <div className="hero-content-layer">
          {/* Top Bar: Address, Centered Brand Logo & Reservation */}
          <div className="hero-top-bar">
            {/* Left: Address */}
            <div className="hero-address-left">
              BeyCity Çarşı, Cumhuriyet Mah. No: 1<br />
              Beylikdüzü / İstanbul
            </div>

            {/* Center: Brand Logo & Navigation */}
            <div className="hero-brand-center">
              <div className="hero-logo-title">
                PİDE GÖRE SUN
              </div>
              <div style={{
                fontSize: '0.74rem',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: 'rgba(255, 255, 255, 0.85)',
                fontWeight: 700,
                marginBottom: '14px'
              }}>
                PİDECİ İBRAHİM USTA · DÜNYANIN EN İYİ PİDECİSİ · 1990
              </div>

              {/* Navigation Links directly below logo */}
              <nav className="hero-nav-links">
                <a href="#" className="active">Anasayfa</a>
                <a href="#menu">Menü</a>
                <button
                  onClick={onOpenGallery}
                  style={{
                    color: '#FFFFFF',
                    fontSize: '0.84rem',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    background: 'none',
                    border: 'none',
                    fontFamily: 'inherit'
                  }}
                >
                  Galeri
                </button>
                <a href="#hakkimizda">İbrahim Usta</a>
                <a href="#yorumlar">Misafir Yorumları</a>
                <a href="#iletisim">İletişim</a>
                <button
                  onClick={onOpenOrder}
                  style={{
                    backgroundColor: '#E25D33',
                    color: '#FFFFFF',
                    padding: '5px 12px',
                    borderRadius: '2px',
                    fontSize: '0.8rem',
                    fontWeight: 800,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    border: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    fontFamily: 'inherit'
                  }}
                >
                  <ShoppingBag size={14} />
                  <span>SEPETİM ({cartCount})</span>
                </button>
              </nav>
            </div>

            {/* Right: Reservation Phone */}
            <div className="hero-reservation-right">
              <a href={`tel:${BRAND_INFO.phoneRaw}`} style={{ color: '#FFFFFF' }}>
                REZERVASYON {BRAND_INFO.phone}
              </a>
            </div>
          </div>

          {/* Center Copy: Big Bold Uppercase Title & Stacked Rectangular Buttons */}
          <div className="hero-center-content">
            <h1 className="hero-main-title">
              35 YILLIK MİRAS, TAŞ<br />FIRIN LEZZETİ
            </h1>

            <p className="hero-subtext">
              Hafta içi 10:00-22:30 ve hafta sonu 09:00-22:30 saatleri arasında meşe odununda pişen taze lezzetlerimizi keşfedin.
            </p>

            <div className="hero-button-stack">
              <a
                href={`tel:${BRAND_INFO.phoneRaw}`}
                className="btn-rect-outline"
              >
                REZERVASYON TELEFON
              </a>

              <a
                href={`https://wa.me/${BRAND_INFO.whatsapp}?text=Merhaba,%20Pide%20G%C3%B6resun'dan%20sipari%C5%9F%20vermek%20istiyorum.`}
                target="_blank"
                rel="noreferrer"
                className="btn-rect-outline"
              >
                REZERVASYON WHATSAPP
              </a>
            </div>
          </div>

          {/* Bottom spacing anchor */}
          <div style={{ height: '30px' }} />
        </div>
      </section>

      {/* 4 Grey Floating Boxes */}
      <div className="container floating-boxes-bar">
        <div className="floating-boxes-grid">
          <a href="#menu" className="grey-box-card">
            <div className="grey-box-title">MENÜ</div>
            <div className="grey-box-sub">Lezzetleri Keşfet</div>
          </a>

          <div
            onClick={onOpenGallery}
            style={{ cursor: 'pointer' }}
            className="grey-box-card"
          >
            <div className="grey-box-title">İÇ MEKAN</div>
            <div className="grey-box-sub">Otantik ve Cana Yakın</div>
          </div>

          <a href="#hakkimizda" className="grey-box-card">
            <div className="grey-box-title">TAŞ FIRIN</div>
            <div className="grey-box-sub">Meşe Odununun Çıtırtısı</div>
          </a>

          <div
            onClick={onOpenOrder}
            style={{ cursor: 'pointer' }}
            className="grey-box-card"
          >
            <div className="grey-box-title">SEPETİM ({cartCount})</div>
            <div className="grey-box-sub">Fırına İlet & WhatsApp</div>
          </div>
        </div>
      </div>
    </div>
  );
}
