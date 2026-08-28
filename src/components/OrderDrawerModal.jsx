import React, { useState } from 'react';
import { BRAND_INFO } from '../data/pideData';
import { X, Plus, Minus, MessageSquare, Phone, ShoppingBag, Check } from 'lucide-react';

export default function OrderDrawerModal({ isOpen, onClose, cartItems, onUpdateQuantity, onClearCart }) {
  const [customerName, setCustomerName] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [orderNote, setOrderNote] = useState('');

  if (!isOpen) return null;

  const totalAmount = cartItems.reduce((acc, item) => {
    const numericPrice = parseInt(item.price.replace(/[^0-9]/g, '')) || 0;
    return acc + (numericPrice * item.quantity);
  }, 0);

  const handleSendWhatsApp = (e) => {
    e.preventDefault();

    let itemsText = cartItems.map((item, idx) => `${idx + 1}. ${item.name} (${item.quantity} Adet) - ${item.price}`).join('\n');
    if (cartItems.length === 0) {
      itemsText = "Görele Pidesi siparişi vermek istiyorum.";
    }

    const message = `*PİDE GÖRE SUN (PİDECİ İBRAHİM USTA) SİPARİŞİ*\n\n` +
      `*Müşteri:* ${customerName || 'Misafir'}\n` +
      `*Teslimat Adresi:* ${deliveryAddress || 'Belirtilmedi / Gel-Al'}\n` +
      `*Özel Not:* ${orderNote || 'Yok'}\n\n` +
      `*Sipariş Edilen Ürünler:*\n${itemsText}\n\n` +
      `*Toplam Tutar:* ~${totalAmount} ₺\n\n` +
      `Siparişi onaylıyor musunuz?`;

    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${BRAND_INFO.whatsapp}?text=${encoded}`, '_blank');
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.75)',
        backdropFilter: 'blur(6px)',
        zIndex: 99999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px'
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div style={{
        backgroundColor: '#FFFFFF',
        color: '#111111',
        width: '100%',
        maxWidth: '520px',
        maxHeight: '92vh',
        overflowY: 'auto',
        borderRadius: '6px',
        padding: '32px 28px',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)',
        position: 'relative',
        border: '1px solid #E0E0E0'
      }}>
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            color: '#666666',
            cursor: 'pointer',
            padding: '6px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
          aria-label="Kapat"
        >
          <X size={24} />
        </button>

        {/* Title */}
        <div style={{ marginBottom: '24px', borderBottom: '2px solid #111111', paddingBottom: '14px' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#E25D33', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '4px' }}>
            PİDE GÖRE SUN · SİPARİŞ SEPETİ
          </div>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#111111', margin: 0, textTransform: 'uppercase' }}>
            Sıcak Pide Sipariş Sepeti
          </h3>
        </div>

        {/* Cart Items List */}
        {cartItems.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
            {cartItems.map((item) => (
              <div
                key={item.name}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  backgroundColor: '#F8F8F8',
                  border: '1px solid #EEEEEE',
                  borderRadius: '4px',
                  padding: '12px 16px'
                }}
              >
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.94rem', color: '#111111' }}>{item.name}</div>
                  <div style={{ fontSize: '0.84rem', color: '#E25D33', fontWeight: 700 }}>{item.price}</div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <button
                    onClick={() => onUpdateQuantity(item.name, item.quantity - 1)}
                    style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '3px',
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #CCCCCC',
                      color: '#111111',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      fontWeight: 700
                    }}
                  >
                    <Minus size={13} />
                  </button>

                  <span style={{ fontWeight: 800, minWidth: '22px', textAlign: 'center', fontSize: '0.92rem' }}>
                    {item.quantity}
                  </span>

                  <button
                    onClick={() => onUpdateQuantity(item.name, item.quantity + 1)}
                    style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '3px',
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #CCCCCC',
                      color: '#111111',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      fontWeight: 700
                    }}
                  >
                    <Plus size={13} />
                  </button>
                </div>
              </div>
            ))}

            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingTop: '12px',
              borderTop: '1px solid #EEEEEE'
            }}>
              <span style={{ fontSize: '0.92rem', fontWeight: 600, color: '#666666' }}>Toplam Tutar:</span>
              <span style={{ fontSize: '1.5rem', fontWeight: 900, color: '#111111' }}>
                ~{totalAmount} ₺
              </span>
            </div>
          </div>
        ) : (
          <div style={{
            textAlign: 'center',
            padding: '24px',
            backgroundColor: '#F8F8F8',
            borderRadius: '4px',
            marginBottom: '24px',
            fontSize: '0.9rem',
            color: '#666666'
          }}>
            Sepetinizde henüz ürün bulunmuyor. Menüden ekleyebilir veya aşağıdaki form ile doğrudan fırına sipariş iletebilirsiniz.
          </div>
        )}

        {/* Order Form */}
        <form onSubmit={handleSendWhatsApp} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, color: '#333333', marginBottom: '5px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Adınız Soyadınız:
            </label>
            <input
              type="text"
              required
              placeholder="Örn: Ahmet Bey"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 14px',
                borderRadius: '4px',
                backgroundColor: '#FFFFFF',
                border: '1px solid #CCCCCC',
                color: '#111111',
                outline: 'none',
                fontSize: '0.92rem',
                fontFamily: 'inherit'
              }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, color: '#333333', marginBottom: '5px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Teslimat Adresi veya Fırından Gel-Al:
            </label>
            <input
              type="text"
              required
              placeholder="Örn: Barış Mah. ... Sok. veya Fırından Gel-Al"
              value={deliveryAddress}
              onChange={(e) => setDeliveryAddress(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 14px',
                borderRadius: '4px',
                backgroundColor: '#FFFFFF',
                border: '1px solid #CCCCCC',
                color: '#111111',
                outline: 'none',
                fontSize: '0.92rem',
                fontFamily: 'inherit'
              }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, color: '#333333', marginBottom: '5px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Özel Notunuz (Bol Tereyağlı, Yumurtalı vb.):
            </label>
            <input
              type="text"
              placeholder="Fırıncımıza özel notunuz..."
              value={orderNote}
              onChange={(e) => setOrderNote(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 14px',
                borderRadius: '4px',
                backgroundColor: '#FFFFFF',
                border: '1px solid #CCCCCC',
                color: '#111111',
                outline: 'none',
                fontSize: '0.92rem',
                fontFamily: 'inherit'
              }}
            />
          </div>

          <button
            type="submit"
            style={{
              width: '100%',
              padding: '14px',
              marginTop: '8px',
              backgroundColor: '#25D366',
              color: '#FFFFFF',
              borderRadius: '4px',
              fontWeight: 800,
              fontSize: '0.88rem',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              boxShadow: '0 4px 15px rgba(37, 211, 102, 0.35)',
              cursor: 'pointer'
            }}
          >
            <MessageSquare size={18} />
            <span>WhatsApp ile Fırına İlet</span>
          </button>

          <a
            href={`tel:${BRAND_INFO.phoneRaw}`}
            style={{
              width: '100%',
              padding: '12px',
              textAlign: 'center',
              border: '1px solid #111111',
              color: '#111111',
              borderRadius: '4px',
              fontWeight: 700,
              fontSize: '0.82rem',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              cursor: 'pointer'
            }}
          >
            <Phone size={15} />
            <span>Telefonla Ara: {BRAND_INFO.phone}</span>
          </a>
        </form>
      </div>
    </div>
  );
}
