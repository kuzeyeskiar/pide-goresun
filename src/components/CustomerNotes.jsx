import React from 'react';
import { REVIEWS, BRAND_INFO } from '../data/pideData';
import { MapPin, Star } from 'lucide-react';

export default function CustomerNotes() {
  return (
    <section id="yorumlar" className="testimonials-section">
      <div className="container">
        <div className="testimonials-header">
          <h2 className="testimonials-title">
            MİSAFİRLERİMİZİN YORUMLARI
          </h2>
          <div style={{ marginTop: '10px' }}>
            <a
              href={BRAND_INFO.mapsUrl}
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 18px',
                border: '1.5px solid #4285F4',
                borderRadius: '4px',
                backgroundColor: '#FFFFFF',
                color: '#1A73E8',
                fontSize: '0.78rem',
                fontWeight: 800,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                boxShadow: '0 2px 8px rgba(66, 133, 244, 0.12)',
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
              <MapPin size={14} color="#EA4335" />
              <span>Google Haritalarda Bizi Destekleyin (4.7 ★ 850+ Yorum)</span>
            </a>
          </div>
        </div>

        <div className="testimonials-grid">
          {REVIEWS.map((rev, idx) => (
            <div key={idx} className="review-card-main">
              <div>
                <div className="review-card-top">
                  <div className="review-avatar">
                    {rev.name.charAt(0)}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.92rem', color: '#111111' }}>
                      {rev.name}
                    </div>
                    <div style={{ fontSize: '0.74rem', color: '#888888' }}>
                      {rev.role}
                    </div>
                  </div>
                </div>

                <div className="review-stars">
                  ★★★★★
                </div>

                <p className="review-text-snippet">
                  "{rev.text}"
                </p>
              </div>

              <div style={{ marginTop: '14px', fontSize: '0.75rem', color: '#999999', textAlign: 'right' }}>
                {rev.date} · Doğrulanmış Misafir
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
