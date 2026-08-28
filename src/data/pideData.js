// Pideci İbrahim Usta - Pide Göresun (Göre Sun) Authentic Culinary Dataset
// BeyCity Çarşı, Beylikdüzü / İstanbul

export const BRAND_INFO = {
  name: "PİDE GÖRE SUN",
  brandMark: "PİDE GÖRE SUN",
  master: "Pideci İbrahim Usta",
  tagline: "Dünyanın En İyi Pidecisi — Meşhur Görele Pidesi",
  subtext: "1990'lardan bu yana Bakırköy'den Beylikdüzü'ne uzanan 35 yıllık meşe odunlu taş fırın geleneği. Hakiki Görele pidesi, Karadeniz yayla peynirleri ve sarı yayla tereyağı.",
  phone: "0538 507 00 15",
  phoneAlt: "0535 761 95 56",
  phoneRaw: "+905385070015",
  whatsapp: "905385070015",
  instagram: "@goresunpide",
  instagramUrl: "https://www.instagram.com/goresunpide/",
  address: "BeyCity Çarşı, Cumhuriyet Mah., Beylikdüzü / İstanbul",
  mapsUrl: "https://maps.app.goo.gl/J2dRKfZhiegsFzdW6",
  hours: "Her Gün 09:00 – 22:00",
  rating: "4.7",
  reviewCount: "850+",
  followers: "8.800+"
};

export const GORELE_RITUAL = [
  {
    step: "01",
    title: "Kenarı Elle Koparın",
    desc: "Taş fırından nar gibi kızarmış, kabarık ve gevrek çıtır pide kenarını çatal bıçak kullanmadan elinizle nazikçe koparın."
  },
  {
    step: "02",
    title: "Tereyağı Havuzuna Banın",
    desc: "Kopardığınız sıcak hamuru, pidenin ortasında fokurdayarak eriyen sarı Giresun yayla tereyağı ve köy yumurtası sarısına cömertçe daldırın."
  },
  {
    step: "03",
    title: "Sıcağı Sıcağına Tüketin",
    desc: "Tereyağının lezzeti donmadan, fırın sıcaklığı damağınızdayken dostlarınızla aynı sofrada afiyetle ve samimiyetle tüketin."
  }
];

export const DAILY_OVEN_BOARD = [
  {
    name: "Özel Göresun Atom Pide",
    desc: "Kavurma, pastırma, kıyma, uzayan kolot peyniri ve çift yayla tereyağı",
    price: "420 ₺",
    tag: "Ustanın Gururu"
  },
  {
    name: "Geleneksel Kıymalı Görele",
    desc: "Özel harçla dinlendirilmiş dana kıyma, fırın çıkışı ortasında eriyen köy tereyağı",
    price: "340 ₺",
    tag: "Tescilli Reçete"
  },
  {
    name: "Açık Kolot Peynirli & Yumurtalı",
    desc: "Trabzon/Giresun yaylalarından tescilli kolot peyniri ve gezen tavuk yumurtası",
    price: "310 ₺",
    tag: "Yayla Klasiği"
  },
  {
    name: "Fırında Hakiki Mıhlama",
    desc: "Bakır tavada mısır unu, taze yayık tereyağı ve uzayan telli peynir şöleni",
    price: "240 ₺",
    tag: "Sıcak Başlangıç"
  }
];

export const PIDE_MENU = [
  {
    category: "Görele Klasikleri",
    badge: "Tescilli Usul",
    items: [
      {
        id: "gorele-kiymali",
        name: "Kıymalı Görele Pidesi",
        desc: "İncecik çıtır hamur üzerinde özel soğan ve baharat dengesiyle marine edilmiş dana kıyma, fırından çıkar çıkmaz ortasında eriyen yayla tereyağı.",
        price: "340 ₺",
        isPopular: true,
        image: "/hero-pide.jpg"
      },
      {
        id: "gorele-peynirli",
        name: "Kolot Peynirli Görele Pidesi",
        desc: "Doğu Karadeniz yaylalarının yağlı ve tuzsuz kolot peyniri. Fırın alevinde uzayan erimiş peynir ve bol tereyağı havuzu.",
        price: "310 ₺",
        isPopular: true,
        image: "/pide-kolot.jpg"
      },
      {
        id: "gorele-kavurmali",
        name: "Rize Kavurmalı Görele Pidesi",
        desc: "Kendi yağında ağır ateşte pişirilmiş enfes dana kavurma, isteğe göre eritilmiş kaşar veya kolot peyniri ilavesiyle.",
        price: "390 ₺",
        isPopular: true,
        image: "/pide-kavurma.jpg"
      },
      {
        id: "gorele-kusbasili",
        name: "Bıçak Arası Kuşbaşılı Pide",
        desc: "Zırhla ince doğranmış dana but eti, taze domates, yeşil biber ve hafif sarımsak dokunuşu.",
        price: "380 ₺"
      }
    ]
  },
  {
    category: "Ustanın İmzası & Karışıklar",
    badge: "Özel Harman",
    items: [
      {
        id: "goresun-atom",
        name: "Göresun Atom Karışık Pide",
        desc: "Kavurma, pastırma, kıyma, sucuk, kolot peyniri ve üzerine kırılan çift köy yumurtası ile tam bir güç ziyafeti.",
        price: "420 ₺",
        isPopular: true,
        image: "/pide-kavurma.jpg"
      },
      {
        id: "pastirmali-kasarli",
        name: "Çemenli Kayseri Pastırmalı & Kaşarlı",
        desc: "Özel dinlenmiş dana pastırma dilimleri ve fırında nar gibi eriyen eski kaşar peyniri.",
        price: "390 ₺"
      },
      {
        id: "sucuklu-yumurtali",
        name: "Kasap Sucuklu & Köy Yumurtalı",
        desc: "Baharatlı dana kasap sucuğu ve fırında rafadan kıvamda pişen gezen tavuk yumurtası.",
        price: "330 ₺"
      },
      {
        id: "bafra-kapali",
        name: "Çıtır Kapalı Bafra Pidesi",
        desc: "Özel kıymalı harç ile kapatılıp çıtır çıtır pişirilen, üzerine tereyağı sürülerek dilimlenen Karadeniz klasiği.",
        price: "340 ₺"
      }
    ]
  },
  {
    category: "Tava, Güveç & Tatlı Kapanış",
    badge: "Yan Lezzetler",
    items: [
      {
        id: "firin-mihlama",
        name: "Fırında Tereyağlı Mıhlama (Kuymak)",
        desc: "Hakiki mısır unu, Trabzon yayık tereyağı ve uzayan kolot peynirinin bakır sahandaki muhteşem buluşması.",
        price: "240 ₺",
        isPopular: true
      },
      {
        id: "yayik-ayran",
        name: "Köpüklü Hakiki Yayık Ayranı (Bakır Maşrapa)",
        desc: "Köy yoğurdundan taze çalkalanmış, bol köpüklü ve ferahlatıcı Karadeniz ayranı.",
        price: "50 ₺"
      },
      {
        id: "firin-sutlac",
        name: "Hamsiköy Usulü Fırın Sütlaç",
        desc: "Köy sütü ve pirinç ile taş fırında üzeri nar gibi yakılmış, bol fındıklı geleneksel tatlı.",
        price: "130 ₺",
        isPopular: true
      }
    ]
  }
];

export const MASTER_STORY = {
  quote: "Pide sadece hamur ve et değildir. Pide; meşe odununun dumanı, ustanın küreği tutuşundaki edep ve fırından çıktığında o tereyağının çıkardığı cızırtıdır.",
  history: "İbrahim Usta, çocukluk yıllarında Giresun Görele'nin tarihi taş fırınlarında hamur teknesinin başında çıraklığa başladı. 1990'lı yıllarda bu tescilli lezzeti İstanbul Bakırköy İncirli'ye taşıyarak binlerce lezzet severe gerçek Karadeniz pidesini tanıttı. Kanal 7'den Cem TV'ye ulusal yayınlarda Görele pidesinin inceliklerini anlatan usta, bugün Beylikdüzü BeyCity Çarşı'da aynı heyecanla meşe odununu yakmaya devam ediyor.",
  principles: [
    { title: "Sadece Meşe Odunu", desc: "Gaz veya elektrikli fırın asla kullanılmaz; taş fırınımız sadece kurutulmuş meşe odunu ateşiyle yanar." },
    { title: "Katkısız Maya & Hamur", desc: "Hamurumuz dinlendirilerek olgunlaşır; mideyi yormayan gevrek ve sindirimi kolay bir çıtırlığa kavuşur." },
    { title: "Hakiki Yayla Tereyağı", desc: "Endüstriyel yağlar mutfağa giremez; sadece Giresun ve Trabzon yaylalarının sarı tereyağı kullanılır." }
  ]
};

export const REVIEWS = [
  {
    name: "Hakan Çelik",
    role: "Müdavim Misafir",
    date: "2 hafta önce",
    text: "İstanbul'da Görele pidesi adı altında çok yer yedim ama İbrahim Usta'nınki bambaşka bir seviye. Pidenin kenarını koparıp o tereyağına banarken Karadeniz'e gidip geliyorsunuz.",
    rating: 5
  },
  {
    name: "Seda Yurtsever",
    role: "Yemek Bloggerı",
    date: "1 ay önce",
    text: "BeyCity Çarşı'daki gizli hazine. Kıymalı ve kolot peynirli söyledik, hamurun inceliği ve tereyağının kokusu muazzamdı. Kesinlikle abartılan değil, hakkı teslim edilen bir usta.",
    rating: 5
  },
  {
    name: "Emre Karadeniz",
    role: "Doğrulanmış Müşteri",
    date: "3 hafta önce",
    text: "Giresunlu biri olarak memleket hasretimi dindiren tek fırın. Paket serviste bile çıtırlığını kaybetmeden sıcacık ulaştı. İbrahim Usta'nın ellerine sağlık.",
    rating: 5
  }
];
