import React from 'react';
import { BRAND_INFO } from '../data/pideData';
import { Instagram, Facebook, Twitter, Youtube, ExternalLink, MapPin } from 'lucide-react';

export default function Footer() {
  const deliveryPlatforms = [
    {
      name: "Yemeksepeti",
      url: "https://www.yemeksepeti.com/restaurant/pide-goresun",
      bgColor: "#FFF0F4",
      borderColor: "#FFCCD8",
      renderLogo: () => (
        <span style={{ color: '#EA004B', fontWeight: 900, fontSize: '1rem', letterSpacing: '-0.02em', fontStyle: 'italic' }}>
          yemeksepeti
        </span>
      )
    },
    {
      name: "Migros Yemek",
      url: "https://www.migros.com.tr/yemek",
      bgColor: "#FFF5F0",
      borderColor: "#FFDAC8",
      renderLogo: () => (
        <div style={{ display: 'inline-flex', alignItems: 'baseline', gap: '3px' }}>
          <span style={{ color: '#FF6000', fontWeight: 900, fontSize: '0.95rem', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
            MİGROS
          </span>
          <span style={{ color: '#111111', fontWeight: 800, fontSize: '0.92rem' }}>
            yemek
          </span>
        </div>
      )
    },
    {
      name: "Getir Yemek",
      url: "https://getir.com/yemek/",
      bgColor: "#F6F4FC",
      borderColor: "#E2DBF6",
      renderLogo: () => (
        <div style={{ display: 'inline-flex', alignItems: 'baseline', gap: '3px' }}>
          <span style={{ color: '#5D3EBC', fontWeight: 900, fontSize: '1rem', letterSpacing: '-0.01em' }}>
            getir
          </span>
          <span style={{ color: '#FFD10D', fontWeight: 900, fontSize: '1rem', textShadow: '0 0 1px #5D3EBC' }}>
            yemek
          </span>
        </div>
      )
    },
    {
      name: "Trendyol Yemek",
      url: "https://www.trendyol.com/yemek",
      bgColor: "#FFF5EC",
      borderColor: "#FCD8B8",
      renderLogo: () => (
        <div style={{ display: 'inline-flex', alignItems: 'baseline', gap: '4px' }}>
          <span style={{ color: '#F27A1A', fontWeight: 900, fontSize: '0.96rem', letterSpacing: '-0.02em' }}>
            trendyol
          </span>
          <span style={{
            backgroundColor: '#F27A1A',
            color: '#FFFFFF',
            fontSize: '0.66rem',
            fontWeight: 800,
            padding: '1px 5px',
            borderRadius: '2px',
            textTransform: 'uppercase'
          }}>
            YEMEK
          </span>
        </div>
      )
    }
  ];

  return (
    <footer className="footer-main" id="iletisim">
      <div className="container">
        {/* 3 Columns: Adres, Rezervasyon, Hizmet Saati */}
        <div className="footer-columns-grid">
          {/* Column 1: Adres */}
          <div>
            <div className="footer-col-title">
              ADRES:
            </div>
            <p className="footer-col-desc">
              PİDE GÖRE SUN (Pideci İbrahim Usta)<br />
              {BRAND_INFO.address}
            </p>
          </div>

          {/* Column 2: Rezervasyon */}
          <div>
            <div className="footer-col-title">
              REZERVASYON & SİPARİŞ:
            </div>
            <p className="footer-col-desc">
              PİDE GÖRE SUN · +90 538 507 00 15 / +90 535 761 95 56<br />
              <a href={`tel:${BRAND_INFO.phoneRaw}`} style={{ fontWeight: 700, color: '#111111' }}>
                {BRAND_INFO.phone}
              </a>
            </p>
          </div>

          {/* Column 3: Hizmet Saati */}
          <div>
            <div className="footer-col-title">
              HİZMET SAATİ:
            </div>
            <p className="footer-col-desc">
              PİDE GÖRE SUN Haftaiçi: 10:00-22:30<br />
              Haftasonu: 09:00-22:30 (Resmi ve dini tatillerde açıktır)
            </p>
          </div>
        </div>

        {/* Online Sipariş Platformları (Totemdeki Kanallar) */}
        <div style={{
          padding: '24px 0',
          borderTop: '1px solid #EEEEEE',
          borderBottom: '1px solid #EEEEEE',
          margin: '30px 0 25px 0'
        }}>
          <div style={{
            fontSize: '0.78rem',
            fontWeight: 800,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: '#222222',
            marginBottom: '16px',
            textAlign: 'center'
          }}>
            Online Paket Sipariş Kanallarımız
          </div>

          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px'
          }}>
            {deliveryPlatforms.map((platform, idx) => (
              <a
                key={idx}
                href={platform.url}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '9px 18px',
                  backgroundColor: platform.bgColor,
                  border: `1px solid ${platform.borderColor}`,
                  borderRadius: '4px',
                  textDecoration: 'none',
                  boxShadow: '0 2px 6px rgba(0, 0, 0, 0.04)',
                  transition: 'all 0.2s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 6px 14px rgba(0, 0, 0, 0.08)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 2px 6px rgba(0, 0, 0, 0.04)';
                }}
              >
                {platform.renderLogo()}
                <ExternalLink size={12} color="#888888" />
              </a>
            ))}
          </div>
        </div>

        {/* Social Icons & Google Support */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px', marginBottom: '20px' }}>
          <div className="footer-social-icons" style={{ marginBottom: 0 }}>
            <a href={BRAND_INFO.instagramUrl} target="_blank" rel="noreferrer" className="footer-social-circle" aria-label="Instagram">
              <Instagram size={16} />
            </a>
            <a href="#" className="footer-social-circle" aria-label="Facebook">
              <Facebook size={16} />
            </a>
            <a href="#" className="footer-social-circle" aria-label="Twitter">
              <Twitter size={16} />
            </a>
            <a href="#" className="footer-social-circle" aria-label="Youtube">
              <Youtube size={16} />
            </a>
          </div>

          <a
            href={BRAND_INFO.mapsUrl}
            target="_blank"
            rel="noreferrer"
            style={{
              fontSize: '0.78rem',
              color: '#1A73E8',
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <MapPin size={13} color="#EA4335" />
            <span>Google Haritalar'da Pide Göre Sun (4.7 ★ 850+ Değerlendirme)</span>
          </a>
        </div>

        {/* Copyright */}
        <div className="footer-copyright-line">
          © {new Date().getFullYear()} PİDE GÖRE SUN — Pideci İbrahim Usta. Tüm Hakları Saklıdır.
        </div>
      </div>
    </footer>
  );
}
