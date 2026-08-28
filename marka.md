# Marka Tasarım Sistemi (Design DNA)
Referans: Mycel - Functional Mushroom Wellness Landing Page (Rylic Studio / Dribbble)
Hedef Marka: Pideci İbrahim Usta — Pide Göresun (@goresunpide)

---

## 🎨 1. Renk Paleti (Color Tokens)

Rylic Studio'nun "Mycel" tasarımındaki imza palet; organik, dingin, sıcak ve lüks bir DTC (Direct-To-Consumer) hissi taşır. Bu palet, taş fırın ve yayla tereyağı zanaatımıza kusursuz şekilde uyarlanmıştır:

- **Ana Zemin (Warm Cream / Oatmeal Canvas):** `#F6F3EC`
  - Yumuşak, gözü yormayan, doğal lif ve un dokusu hissi veren sıcak keten tonu.
- **Kart ve Yüzey Zeminleri (Crisp White / Porcelain):** `#FFFFFF`
  - Yüksek kontrastlı, net ve ferah ürün/içerik kartları.
- **İkincil Yüzey (Soft Sand):** `#EDE8DE`
  - Bölüm ayrımları, hap butonlar ve rozet arka planları.
- **Vurgu Rengi 1 (Warm Terracotta / Hearth Ember):** `#C8623A` (Hover: `#B7532D`)
  - Meşe odunu alevi, taze fırınlanmış hamur sıcaklığı ve birincil CTA butonu.
- **Vurgu Rengi 2 (Golden Butter / Honey Ochre):** `#D99C2B` (Hover: `#E6AB39`)
  - Giresun yayla tereyağı, köy yumurtası sarısı ve lezzet yıldızları.
- **Birincil Metin (Deep Espresso Charcoal):** `#1A1613`
  - Simsiyah değil; derin, sıcak ve asil bir meşe kömürü tonu.
- **İkincil / Muted Metin (Warm Stone Taupe):** `#6B6259`
- **Kenarlıklar (Subtle Hairline):** `rgba(26, 22, 19, 0.08)`
- **Yüzen Hap Navbar (Floating Glass Capsule):** `rgba(246, 243, 236, 0.82)` + `backdrop-filter: blur(16px)`

---

## ✒️ 2. Tipografi (Typography Pairing)

Rylic Studio'nun görsel gücü, editoryal yüksek moda serifi ile ultra-temiz geometrik sans-serif arasındaki keskin dengeden gelir:

- **Başlık Fontu (Display / Editorial Serif):** `'Playfair Display', Georgia, serif`
  - İtalik vurgular, büyük editoryal harfler, `letter-spacing: -0.02em`
  - Display: `clamp(2.6rem, 5.5vw, 4.4rem)`
  - H1/H2: `clamp(2rem, 3.8vw, 3.2rem)`
- **Gövde & Arayüz Fontu (Clean Geometric Sans):** `'Inter', -apple-system, sans-serif`
  - Okunabilir, ferah, `line-height: 1.7`
  - Küçük rozetler ve butonlar: `font-size: 0.76rem`, `letter-spacing: 0.14em`, `text-transform: uppercase`, `font-weight: 700`

---

## 📐 3. Boşluk, Izgara & Şekil Dili (Spatial Hierarchy & Radii)

Mycel tasarımının en belirgin fiziksel özelliği **yuvarlatılmış organik köşeler ve havadar beyaz alanlardır**:

- **Konteyner Maksimum Genişliği:** `1180px`
- **Dikey Bölüm Boşlukları:** `110px – 130px` (İçeriğin nefes almasını sağlayan macro whitespace)
- **Border Radius Sistemi:**
  - **Kapsül Haplar & Butonlar:** `9999px` (Tam yuvarlak pill radius)
  - **Büyük Ürün & Deneyim Kartları:** `28px – 32px` (Yumuşak, modern e-ticaret kartları)
  - **İç Rozetler & Çipler:** `9999px` veya `12px`
- **Gölge & Derinlik:**
  - `box-shadow: 0 20px 45px -15px rgba(26, 22, 19, 0.06)` (Ağır siyah gölgeler yerine dağınık, yumuşak doğal ışık)

---

## ⚡ 4. Bileşen Yapısı & Mycel Arayüz Kurgusu

1. **Floating Capsule Header (Yüzen Kapsül Navbar):**
   - Sayfanın üzerinde yüzen, köşeleri `9999px` yuvarlatılmış, cam efektli (`blur(16px)`) kapsül bar.
   - Sol: Minimalist marka amblemi ve "GÖRESUN".
   - Orta: Temiz hap linkler (Ritüel, Menü, Usta, Yorumlar).
   - Sağ: Kavisli terracotta "Sipariş Ver" butonu ve sepet sayacı.
2. **Hero Bölümü (Mycel Wellness E-Ticaret Formatı):**
   - Sol/Orta: Zarif büyük başlık: *"Doğal Yayla Tereyağı & Odun Ateşinin Saf Zarafeti"*.
   - Yüzen Özellik Çipleri: `[ %100 Doğal Yayla Malzemesi ]`, `[ 4.7 ★ Google Doğrulanmış ]`.
   - Merkez Odak: Yüksek kaliteli görsel kartı, fırın sıcaklığı göstergesi ve tek tıkla sepete ekleme aksiyonu.
3. **Pide Seçici & Malzeme Şeffaflığı (Customizer & Ingredients):**
   - Mycel'in "Mushroom Blend" modülü yerine: *"Görele Lezzet Seçici"* (Kıymalı, Kolot Peynirli, Kavurmalı, Karışık).
   - İçerik şeffaflık kartları: Tescilli Giresun Kolot Peyniri, Meşe Odunu Koru, Sarı Yayla Tereyağı.
4. **3 Adımlı Deneyim (The Ritual):**
   - 3 adet yan yana `32px` kavisli, ferah, minimalist kart.
5. **Modern Minimalist Sepet ve Sipariş Çekmecesi:**
   - WhatsApp ve online sipariş entegrasyonu.
