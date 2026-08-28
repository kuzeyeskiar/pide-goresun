import React from 'react';
import { X } from 'lucide-react';

export default function GalleryModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const galleryImages = [
    { src: '/oven-master.jpg', title: 'İbrahim Usta & Meşe Odunlu Taş Fırın', desc: '1990 yılından beri meşe odunu korunda pişen tescilli lezzet.' },
    { src: '/hero-pide.jpg', title: 'Geleneksel Kıymalı Görele Pidesi', desc: 'Fırından çıkar çıkmaz tereyağı havuzuyla sunulan Görele klasiği.' },
    { src: '/pide-kavurma.jpg', title: 'Rize Kavurmalı Taş Fırın Pidesi', desc: 'Ağır ateşte pişmiş tel tel dana kavurma ve kolot peyniri.' },
    { src: '/pide-kolot.jpg', title: 'Kolot Peynirli Karadeniz Pidesi', desc: 'Giresun yaylalarından gelen uzayan tescilli peynir ziyafeti.' }
  ];

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        backdropFilter: 'blur(8px)',
        zIndex: 99999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px'
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div style={{
        backgroundColor: '#FFFFFF',
        color: '#111111',
        width: '100%',
        maxWidth: '850px',
        maxHeight: '90vh',
        overflowY: 'auto',
        borderRadius: '6px',
        padding: '32px',
        boxShadow: '0 25px 60px rgba(0, 0, 0, 0.5)',
        position: 'relative'
      }}>
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            color: '#111111',
            cursor: 'pointer',
            padding: '6px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
          aria-label="Kapat"
        >
          <X size={26} />
        </button>

        <div style={{ marginBottom: '24px', borderBottom: '2px solid #111111', paddingBottom: '12px' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#E25D33', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '4px' }}>
            PİDECİ İBRAHİM USTA
          </div>
          <h3 style={{ fontSize: '1.6rem', fontWeight: 900, color: '#111111', margin: 0, textTransform: 'uppercase' }}>
            Fırın & Mekan Galerisi
          </h3>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
          gap: '20px'
        }}>
          {galleryImages.map((img, idx) => (
            <div key={idx} style={{
              backgroundColor: '#F8F8F8',
              border: '1px solid #E5E5E5',
              borderRadius: '4px',
              overflow: 'hidden'
            }}>
              <div style={{ height: '220px', overflow: 'hidden' }}>
                <img
                  src={img.src}
                  alt={img.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div style={{ padding: '14px 16px' }}>
                <div style={{ fontWeight: 800, fontSize: '0.96rem', color: '#111111', marginBottom: '4px' }}>
                  {img.title}
                </div>
                <div style={{ fontSize: '0.82rem', color: '#666666' }}>
                  {img.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
