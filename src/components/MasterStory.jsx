import React from 'react';
import { BRAND_INFO } from '../data/pideData';
import { MapPin, Star } from 'lucide-react';

export default function MasterStory() {
  const collagePhotos = [
    '/hero-pide.jpg',
    '/oven-master.jpg',
    '/pide-kavurma.jpg',
    '/pide-kolot.jpg',
    '/hero-pide.jpg',
    '/oven-master.jpg'
  ];

  return (
    <section id="hakkimizda" className="about-section">
      <div className="container">
        <div className="about-grid">
          {/* Left Column */}
          <div>
            <div className="section-label-top">
              Hakkımızda
            </div>

            <h2 className="section-main-heading">
              İBRAHİM USTA KİMDİR ?
            </h2>

            <div className="about-tagline">
              35 yıldır meşe odunu ateşi ve taş fırın ustalığıyla Pide Göre Sun'a hoş geldiniz.
            </div>

            <p className="about-body-p">
              Pide Göre Sun markasının kurucusu <strong>Pideci İbrahim Usta (İbrahim Kodal)</strong>, 1990 yılında Bakırköy İncirli'de başlattığı fırıncılık serüvenini bugün Beylikdüzü BeyCity Çarşı'daki taş fırınında sürdürüyor. Katkısız dinlenmiş hamur, Giresun yaylalarından gelen tescilli kolot peyniri, hakiki sarı yayla tereyağı ve %100 meşe odunu ateşiyle hazırlanan pidelerimiz, Karadeniz'in kadim lezzet mirasını yaşatır.
            </p>
            <p className="about-body-p">
              Kanal 7 ve Cem TV gastronomi programlarında tanıtılan tescilli Görele tariflerimiz; meşe dumanının kokusu, çıtır hamur ve fırından çıktığında cızırdayan yayla tereyağıyla sofranıza gelir.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', marginTop: '10px' }}>
              <a href="#menu" className="btn-black-rect">
                LEZZETLERİ KEŞFET
              </a>

              <a
                href={BRAND_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 20px',
                  border: '1.5px solid #4285F4',
                  backgroundColor: '#FFFFFF',
                  color: '#1A73E8',
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  boxShadow: '0 2px 8px rgba(66, 133, 244, 0.15)',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#4285F4';
                  e.currentTarget.style.color = '#FFFFFF';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#FFFFFF';
                  e.currentTarget.style.color = '#1A73E8';
                }}
              >
                <MapPin size={15} color="#EA4335" />
                <span>GOOGLE HARİTALARDA BİZİ DESTEKLEYİN</span>
              </a>
            </div>
          </div>

          {/* Right Column: 6-Photo Collage */}
          <div className="photo-collage-grid">
            {collagePhotos.map((src, idx) => (
              <img
                key={idx}
                src={src}
                alt="Pide Göre Sun Taş Fırın"
                className="photo-collage-item"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
