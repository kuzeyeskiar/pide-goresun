import React from 'react';
import { BRAND_INFO } from '../data/pideData';
import { Phone, Clock, MessageSquare } from 'lucide-react';

export default function TopTicker({ onOpenOrder }) {
  return (
    <div style={{
      backgroundColor: 'var(--bs-surface)',
      borderBottom: '1px solid var(--bs-border)',
      padding: '8px 20px',
      fontSize: '0.78rem',
      color: 'var(--bs-text-muted)'
    }}>
      <div className="container" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '10px'
      }}>
        {/* Left: Operating Hours */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Clock size={13} style={{ color: 'var(--bs-accent)' }} />
          <span>Hafta İçi: 10:00 – 22:30 / Hafta Sonu: 09:00 – 22:30</span>
        </div>

        {/* Right: Direct Reservation & Phone */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          <a
            href={`tel:${BRAND_INFO.phoneRaw}`}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              color: 'var(--bs-text-primary)',
              fontWeight: 600
            }}
          >
            <Phone size={13} style={{ color: 'var(--bs-accent)' }} />
            <span>Rezervasyon / Sipariş: {BRAND_INFO.phone}</span>
          </a>

          <button
            onClick={() => onOpenOrder()}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              color: 'var(--bs-accent)',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            <MessageSquare size={13} />
            <span>WhatsApp Sipariş</span>
          </button>
        </div>
      </div>
    </div>
  );
}
