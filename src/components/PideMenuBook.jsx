import React from 'react';
import { Plus, Minus, Check, ShoppingBag } from 'lucide-react';

export default function PideMenuBook({ onAddToCart, onUpdateQuantity, onOpenOrder, cartItems = [] }) {
  const menuSections = [
    {
      categoryTitle: "GÖRELE KLASİKLERİ & TESCİLLİ LEZZETLER",
      subtitle: "Meşe odununun 280°C taş fırın korunda dinlenen, katkısız hamur ve yayla tereyağlı geleneksel tarifler.",
      items: [
        {
          name: "Kıymalı Görele Pidesi",
          price: "₺340",
          desc: "Özel soğan ve baharat harçlı dana kıyma, fırından çıkar çıkmaz göbeğinde eriyen yayla tereyağı ve çıtır kenar.",
          image: "/hero-pide.jpg"
        },
        {
          name: "Kolot Peynirli Görele Pidesi",
          price: "₺310",
          desc: "Doğu Karadeniz yaylalarının yağlı ve tuzsuz kolot peyniri. Fırın alevinde uzayan erimiş peynir ve bol tereyağı havuzu.",
          image: "/pide-kolot.jpg"
        },
        {
          name: "Kuşbaşılı Görele Pidesi",
          price: "₺380",
          desc: "Zırhla ince doğranmış dana but eti, taze domates, yeşil biber ve hafif sarımsak dokunuşu.",
          image: "/pide-kavurma.jpg"
        }
      ]
    },
    {
      categoryTitle: "UZUN SÜRE PİŞEN ETLER (MEŞE ATEŞİNDE KAVURMA)",
      subtitle: "Dana ve kuzu etlerinin taş fırında saatlerce kendi yağı ve suyuyla ağır ağır pişmesiyle hazırlanan efsane lezzetler.",
      items: [
        {
          name: "Rize Kavurmalı Görele Pidesi",
          price: "₺390",
          desc: "Kendi yağında ağır ateşte pişirilmiş enfes tel tel dana kavurma, eritilmiş kolot peyniri ilavesiyle.",
          image: "/pide-kavurma.jpg"
        },
        {
          name: "Göresun Atom Karışık Pide",
          price: "₺420",
          desc: "Kavurma, pastırma, kıyma, sucuk, kolot peyniri ve üzerine kırılan çift köy yumurtası ile tam bir güç ziyafeti.",
          image: "/hero-pide.jpg"
        },
        {
          name: "Çemenli Kayseri Pastırmalı & Kaşarlı",
          price: "₺390",
          desc: "Özel dinlenmiş dana pastırma dilimleri ve fırında nar gibi eriyen eski kaşar peyniri.",
          image: "/pide-kavurma.jpg"
        },
        {
          name: "Çıtır Kapalı Bafra Pidesi",
          price: "₺340",
          desc: "Özel kıymalı harç ile kapatılıp çıtır çıtır pişirilen, üzerine tereyağı sürülerek dilimlenen Karadeniz klasiği.",
          image: "/hero-pide.jpg"
        }
      ]
    },
    {
      categoryTitle: "ÇORBALAR, TAVALAR & YAN LEZZETLER",
      subtitle: "Geleneksel Karadeniz usulü bakır tavada pişen lezzetler ve fırın başlangıçları.",
      items: [
        {
          name: "Fırında Tereyağlı Mıhlama (Kuymak)",
          price: "₺260",
          desc: "Özel mısır unu, Trabzon tereyağı ve uzayan kolot peynirinin bakır tavada muazzam dansı.",
          image: "/pide-kolot.jpg"
        },
        {
          name: "Gerdan / Mercimek Çorbası",
          price: "₺180",
          desc: "Taş fırında pişen etlerin suyuyla hazırlanan zengin kıvamlı sıcacık başlangıç çorbası.",
          image: "/oven-master.jpg"
        },
        {
          name: "Hakiki Yayık Köy Ayranı",
          price: "₺45",
          desc: "Tombul bardakta bol köpüklü, doğal yayık yoğurdundan taze çalkalanmış köy ayranı.",
          image: "/hero-pide.jpg"
        }
      ]
    }
  ];

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const totalCartAmount = cartItems.reduce((acc, item) => {
    const priceNum = parseInt(item.price.replace(/[^0-9]/g, '')) || 0;
    return acc + (priceNum * item.quantity);
  }, 0);

  return (
    <div id="menu">
      {menuSections.map((sec, sIdx) => (
        <section key={sIdx} className="menu-block-section" style={{
          borderBottom: '1px solid #EEEEEE'
        }}>
          <div className="container">
            {/* Category Header with thick underline */}
            <div className="menu-category-header">
              <h2 className="menu-category-title">
                {sec.categoryTitle}
              </h2>
              <p style={{ maxWidth: '680px', margin: '14px auto 0 auto', color: '#666666', fontSize: '0.9rem' }}>
                {sec.subtitle}
              </p>
            </div>

            {/* Menu Items with Dotted Connectors */}
            <div className="menu-items-container">
              {sec.items.map((item, iIdx) => {
                const cartItem = cartItems.find((c) => c.name === item.name);
                const quantity = cartItem ? cartItem.quantity : 0;

                return (
                  <div key={iIdx} className="menu-item-row-main">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="menu-item-thumb"
                    />

                    <div className="menu-item-content">
                      <div className="menu-item-line">
                        <span className="menu-item-name">{item.name}</span>
                        <div className="menu-dots-leader" />
                        <span className="menu-item-price">{item.price}</span>
                      </div>

                      <p className="menu-item-desc-text">
                        {item.desc}
                      </p>

                      {/* Add to cart / Quantity Selector */}
                      <div style={{ marginTop: '6px' }}>
                        {quantity === 0 ? (
                          <button
                            onClick={() => onAddToCart(item.name, item.price)}
                            style={{
                              backgroundColor: '#FFF5F0',
                              border: '1px solid #FCD9C6',
                              padding: '5px 14px',
                              borderRadius: '4px',
                              color: '#E25D33',
                              fontWeight: 800,
                              fontSize: '0.78rem',
                              letterSpacing: '0.04em',
                              cursor: 'pointer',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '6px',
                              transition: 'all 0.2s ease',
                              fontFamily: 'inherit'
                            }}
                          >
                            <Plus size={14} />
                            <span>+ SEPETE EKLE</span>
                          </button>
                        ) : (
                          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
                            <div style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              backgroundColor: '#111111',
                              color: '#FFFFFF',
                              borderRadius: '4px',
                              padding: '3px 8px',
                              gap: '8px'
                            }}>
                              <button
                                onClick={() => onUpdateQuantity(item.name, quantity - 1)}
                                style={{
                                  color: '#FFFFFF',
                                  width: '22px',
                                  height: '22px',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  cursor: 'pointer',
                                  border: 'none',
                                  background: 'none'
                                }}
                                aria-label="Azalt"
                              >
                                <Minus size={12} />
                              </button>
                              <span style={{ fontWeight: 800, fontSize: '0.88rem', minWidth: '16px', textAlign: 'center' }}>
                                {quantity}
                              </span>
                              <button
                                onClick={() => onUpdateQuantity(item.name, quantity + 1)}
                                style={{
                                  color: '#FFFFFF',
                                  width: '22px',
                                  height: '22px',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  cursor: 'pointer',
                                  border: 'none',
                                  background: 'none'
                                }}
                                aria-label="Artır"
                              >
                                <Plus size={12} />
                              </button>
                            </div>
                            <span style={{ fontSize: '0.78rem', color: '#25D366', fontWeight: 800 }}>
                              ✓ Sepette ({quantity})
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Category CTA Button: opens order screen after user finishes adding */}
            <div className="menu-category-footer-btn">
              {totalCartCount > 0 ? (
                <button
                  onClick={() => onOpenOrder()}
                  style={{
                    backgroundColor: '#111111',
                    color: '#FFFFFF',
                    border: '2px solid #111111',
                    padding: '12px 36px',
                    fontSize: '0.84rem',
                    fontWeight: 800,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '10px',
                    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.15)'
                  }}
                >
                  <ShoppingBag size={16} />
                  <span>SEPETİ GÖR & SİPARİŞİ TAMAMLA ({totalCartCount} Ürün · ~{totalCartAmount} ₺)</span>
                </button>
              ) : (
                <button
                  onClick={() => onOpenOrder()}
                  className="btn-black-rect"
                >
                  MENÜMÜZDE BULUNAN TÜM LEZZETLERİ KEŞFEDİN
                </button>
              )}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
