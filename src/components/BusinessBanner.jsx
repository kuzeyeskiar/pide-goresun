import React from 'react';
import { BRAND_INFO } from '../data/pideData';

export default function BusinessBanner({ onOpenOrder }) {
  return (
    <section className="black-banner-section">
      <div className="container">
        <div className="banner-subhead-gold">
          İş Toplantıları, Özel Günler ve ORGANİZASYONLAR
        </div>

        <h2 className="banner-big-title">
          PİDE GÖRE SUN & TOPLU ORGANİZASYON
        </h2>

        <p className="banner-desc">
          BeyCity Çarşı'da ferah aile oturma locaları, şirket yemeklerine ve grup toplantılarına uygun özel alanlar, 
          toplu fırın siparişleri ve özel ısı yalıtımlı ambalajla kapınıza kadar servis.
        </p>

        <a
          href={`tel:${BRAND_INFO.phoneRaw}`}
          className="btn-rect-outline"
          style={{ borderColor: '#FFFFFF', backgroundColor: 'transparent' }}
        >
          ORGANİZASYON REZERVASYONU
        </a>
      </div>
    </section>
  );
}
