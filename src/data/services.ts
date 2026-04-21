import { Sun, BatteryCharging, Factory, Lightbulb, Wrench, Home, LucideIcon } from "lucide-react";

export interface ServiceDetail {
  id: string;
  icon: LucideIcon;
  title: string;
  desc: string;
  longDesc: string;
  howItWorks: string;
  installationProcess: string[];
  equipment: string[];
  duration: string;
  advantages: string[];
  usageAreas: string[];
  systemTypes: string[];
  images: string[];
  stats: { label: string; value: string }[];
}

export const SERVICES_DATA: ServiceDetail[] = [
  {
    id: "ges",
    icon: Sun,
    title: "Güneş Enerji Sistemleri",
    desc: "Çatı ve arazi uygulamaları için yüksek verimli anahtar teslim GES projeleri.",
    longDesc: "Güneşin sınırsız gücünü kullanarak işletmenizin veya evinizin enerji ihtiyacını karşılıyoruz. Çevreci, sürdürülebilir ve yüksek teknolojiye sahip Güneş Enerjisi Sistemleri (GES) ile elektrik faturalarınızı sıfırlıyor, yatırımınızın kısa sürede geri dönmesini sağlıyoruz. Anahtar teslim sunduğumuz projeler, mühendislik tasarımından kurulum ve yasal izin süreçlerine kadar her adımı kapsar.",
    howItWorks: "Güneş panelleri, güneşten gelen fotonları doğru akım (DC) elektriğe dönüştürür. Inverter (evirici) cihazlar bu enerjiyi şebeke veya ev kullanımına uygun alternatif akıma (AC) çevirerek sisteme entegre eder.",
    installationProcess: [
      "Ücretsiz alan keşfi ve fizibilite raporunun hazırlanması",
      "Mühendislik tasarımı ve projelendirme (Gölgeleme analizi, statik hesaplamalar)",
      "Yasal izinler ve şebeke bağlantı başvurularının yapılması",
      "Sistem bileşenlerinin (Panel, Inverter, Konstrüksiyon) tedariki",
      "Mekanik ve elektriksel kurulumun tamamlanması",
      "Test, devreye alma ve TEDAŞ kabul işlemleri"
    ],
    equipment: ["Monokristal Half-Cut Güneş Panelleri", "String veya Mikro Inverterler", "Korozyona Dayanıklı Alüminyum Konstrüksiyon", "Solar Kablo ve Koruma Ekipmanları", "Enerji İzleme ve Otomasyon Sistemi"],
    duration: "Proje büyüklüğüne bağlı olarak 3-8 Hafta",
    advantages: [
      "Elektrik faturasında %100'e varan tasarruf",
      "Üretilen fazla elektriği şebekeye satarak ek gelir imkanı",
      "Çevre dostu ve %100 yenilenebilir enerji kullanımı",
      "Karbon ayak izini azaltarak kurumsal prestij artışı",
      "Minimum bakım maliyeti ve 25+ yıl panel performans garantisi"
    ],
    usageAreas: ["Endüstriyel Fabrikalar", "Tarımsal Sulama Sistemleri", "Ticari Binalar ve AVM'ler", "Müstakil Evler ve Villalar", "Boş Araziler (Arazi Tipi GES)"],
    systemTypes: ["Çatı Üzeri (On-Grid) GES", "Arazi Tipi (On-Grid) GES", "Akülü (Off-Grid) Bağımsız Sistemler", "Tarımsal Sulama GES"],
    images: [
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?q=80&w=2000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1521618755572-156ae0cdd74d?q=80&w=2000&auto=format&fit=crop"
    ],
    stats: [
      { label: "Geri Dönüş Süresi", value: "3-5 Yıl" },
      { label: "Panel Ömrü", value: "25+ Yıl" },
      { label: "Bakım İhtiyacı", value: "Düşük" }
    ]
  },
  {
    id: "ev-charging",
    icon: BatteryCharging,
    title: "EV Şarj İstasyonları",
    desc: "Bireysel ve kurumsal kullanıma uygun hızlı ve güvenli araç şarj çözümleri.",
    longDesc: "Elektrikli araç (EV) kullanımının hızla arttığı günümüzde, evinize, sitenize veya iş yerinize en uygun şarj istasyonlarını kuruyoruz. AC (Normal) ve DC (Hızlı) şarj üniteleri ile araçlarınızı güvenle ve yüksek verimle şarj etmenizi sağlayan, akıllı şebeke altyapısına uygun modern çözümler sunuyoruz.",
    howItWorks: "Şarj istasyonu, şebekeden aldığı elektriği aracın batarya yönetim sistemine uygun formatta iletir. AC sistemler gücü aracın dahili dönüştürücüsüne verirken, DC sistemler gücü doğrudan bataryaya aktararak çok daha hızlı şarj sağlar.",
    installationProcess: [
      "Lokasyonun elektrik altyapısının incelenmesi ve güç kapasitesi kontrolü",
      "İhtiyaca uygun AC veya DC şarj cihazının seçilmesi",
      "Gerekli altyapı ve kablolama işlemlerinin yapılması",
      "Şarj ünitesinin fiziksel montajı ve elektriksel bağlantıları",
      "Yazılım entegrasyonu, ödeme sistemi (varsa) ayarları ve test işlemi"
    ],
    equipment: ["AC Wallbox Şarj Üniteleri (7.4kW - 22kW)", "DC Hızlı Şarj Üniteleri (50kW - 300kW+)", "Kaçak Akım ve Aşırı Gerilim Koruma Röleleri", "Tip 2 ve CCS Şarj Kabloları", "RFID Okuyucu ve Haberleşme Modülleri"],
    duration: "AC kurulumlar 1-2 Gün / DC kurulumlar 1-3 Hafta",
    advantages: [
      "Ev konforunda veya iş yerinde güvenli şarj imkanı",
      "Halka açık istasyonlara göre çok daha ekonomik şarj maliyeti",
      "Akıllı telefon üzerinden şarj durumu ve maliyet takibi",
      "Ticari işletmeler için ek gelir kalemi ve müşteri çekme avantajı",
      "Güneş enerjisi (GES) ile entegre edilerek bedava şarj imkanı"
    ],
    usageAreas: ["Müstakil Evler ve Villa Garajları", "Site ve Apartman Otoparkları", "Alışveriş Merkezleri (AVM)", "Otel ve Restoranlar", "Akaryakıt İstasyonları", "Şirket Filo Otoparkları"],
    systemTypes: ["Bireysel AC Wallbox Sistemleri", "Ticari Paylaşımlı AC İstasyonlar", "Yüksek Güçlü DC Hızlı Şarj İstasyonları"],
    images: [
      "https://images.unsplash.com/photo-1593941707882-a5bba14938cb?q=80&w=2000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1660634629472-749e77eb7a40?q=80&w=2000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1593941707882-a5bba14938cb?q=80&w=2000&auto=format&fit=crop"
    ],
    stats: [
      { label: "AC Şarj Süresi", value: "4-8 Saat" },
      { label: "DC Şarj Süresi", value: "30-60 Dk" },
      { label: "Tasarruf", value: "%60'a Varan" }
    ]
  },
  {
    id: "industrial",
    icon: Factory,
    title: "Endüstriyel Elektrik",
    desc: "Fabrikalar ve sanayi tesisleri için güçlü ve güvenli elektrik altyapısı kurulumu.",
    longDesc: "Endüstriyel tesislerin kalbi olan elektrik altyapısının kusursuz çalışması üretim sürekliliği için hayatidir. Yüksek gerilim trafo merkezlerinden, alçak gerilim dağıtım panolarına, makine otomasyonundan aydınlatma sistemlerine kadar fabrikanızın tüm elektrik taahhüt işlerini uluslararası standartlarda ve sıfır hata prensibiyle gerçekleştiriyoruz.",
    howItWorks: "Tesisin enerji ihtiyacına göre tasarlanan ana dağıtım şebekesi, gücü trafolar aracılığıyla güvenli seviyelere düşürerek makinelere, aydınlatmalara ve otomasyon panolarına kayıpsız bir şekilde dağıtır.",
    installationProcess: [
      "Tesisin güç ihtiyacının ve yük dağılımının hesaplanması",
      "Elektrik tek hat şemalarının ve uygulama projelerinin çizilmesi",
      "Kablo tavaları ve altyapı hatlarının çekilmesi",
      "Ana dağıtım, kompanzasyon ve MCC panolarının montajı",
      "Makine enerji beslemelerinin yapılması",
      "Topraklama, yıldırımdan korunma ve izolasyon testleri"
    ],
    equipment: ["Dağıtım ve Kompanzasyon Panoları", "Güç ve Kumanda Kabloları", "Kablo Taşıma Sistemleri (Tava, Merdiven)", "Şalt Malzemeleri (Şalter, Kontaktör, Röle)", "Busbar Enerji Dağıtım Sistemleri"],
    duration: "Proje ölçeğine göre 1-6 Ay",
    advantages: [
      "Üretim duruşlarını engelleyen sağlam ve yedekli altyapı",
      "Kompanzasyon sistemleri ile reaktif güç cezalarından kurtulma",
      "Enerji kayıplarının minimize edilmesi",
      "İş güvenliği standartlarına (İSG) tam uyumluluk",
      "Gelecekteki kapasite artışlarına uygun ölçeklenebilir tasarım"
    ],
    usageAreas: ["Üretim Fabrikaları", "Depo ve Lojistik Merkezleri", "Gıda İşleme Tesisleri", "Otomotiv Sanayi", "Ağır Sanayi Tesisleri"],
    systemTypes: ["O.G. Trafo Merkezi Kurulumu", "A.G. Güç Dağıtım Sistemleri", "Fabrika Otomasyon ve Motor Kontrol", "Busbar Sistemleri"],
    images: [
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1535090467336-9501f96eef89?q=80&w=2000&auto=format&fit=crop"
    ],
    stats: [
      { label: "İş Güvenliği", value: "%100" },
      { label: "Verimlilik Artışı", value: "%20" },
      { label: "Standartlar", value: "ISO & TSE" }
    ]
  },
  {
    id: "smart-energy",
    icon: Home,
    title: "Akıllı Enerji Sistemleri",
    desc: "Ev ve işyerleri için enerji verimliliğini artıran otomasyon çözümleri.",
    longDesc: "Binalarınızın enerji tüketimini zekice yöneterek hem konforunuzu artırıyor hem de tasarruf sağlıyoruz. Akıllı bina otomasyonu, IoT (Nesnelerin İnterneti) cihazları ve merkezi yönetim yazılımları ile aydınlatma, ısıtma, soğutma ve cihaz tüketimlerini anlık olarak izleyip optimize etmenize olanak tanıyoruz.",
    howItWorks: "Sensörlerden ve cihazlardan toplanan veriler merkezi bir kontrol ünitesine veya bulut sistemine iletilir. Yapay zeka destekli algoritmalar veya kullanıcı tarafından belirlenen senaryolar (örn: oda boşaldığında ışıkları kapat) doğrultusunda sistem enerjiyi otomatik olarak yönetir.",
    installationProcess: [
      "Bina enerji tüketim haritasının çıkarılması",
      "Otomasyon senaryolarının (Aydınlatma, İklimlendirme) planlanması",
      "Akıllı röle, sensör ve termostatların fiziksel montajı",
      "Kablolu (KNX, DALI) veya kablosuz (Zigbee, Wi-Fi) ağ altyapısının kurulumu",
      "Mobil uygulama ve merkezi sunucu yazılım entegrasyonu"
    ],
    equipment: ["Akıllı Termostatlar ve İklimlendirme Kontrolcüleri", "Hareket ve Varlık Sensörleri", "Enerji Analizörleri ve Akıllı Sayaçlar", "DALI Aydınlatma Sürücüleri", "Merkezi Kontrol Panelleri"],
    duration: "Kurulum alanına bağlı olarak 3-14 Gün",
    advantages: [
      "Gereksiz tüketimi önleyerek elektrik faturalarında %30'a varan düşüş",
      "Dünyanın her yerinden cep telefonu ile kontrol imkanı",
      "Karbon emisyonunu azaltarak çevreye katkı",
      "Kişiselleştirilmiş aydınlatma ve ısı senaryoları ile maksimum konfor",
      "Bina enerji performans sertifikası (EKB) değerinde artış"
    ],
    usageAreas: ["Akıllı Evler ve Villalar", "Plazalar ve Ofis Binaları", "Oteller ve Konaklama Tesisleri", "Hastaneler", "Eğitim Kurumları"],
    systemTypes: ["Aydınlatma Otomasyonu", "İklimlendirme (HVAC) Yönetimi", "Enerji İzleme Sistemleri (SCADA)", "Akıllı Priz ve Cihaz Kontrolü"],
    images: [
      "https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=2000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1558442074-3c19857bc1dc?q=80&w=2000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2000&auto=format&fit=crop"
    ],
    stats: [
      { label: "Enerji Tasarrufu", value: "%30" },
      { label: "Kontrol Kolaylığı", value: "Mobil & Web" },
      { label: "Konfor Artışı", value: "Yüksek" }
    ]
  },
  {
    id: "consulting",
    icon: Lightbulb,
    title: "Enerji Danışmanlığı",
    desc: "Maliyetlerinizi düşürecek stratejik enerji yönetimi ve mühendislik danışmanlığı.",
    longDesc: "İşletmenizin enerji maliyetlerini analiz ediyor, israf noktalarını tespit ediyor ve en verimli yatırım stratejilerini oluşturuyoruz. ISO 50001 Enerji Yönetim Sistemi standartlarına uygun olarak hazırladığımız verimlilik artırıcı projeler (VAP) ile enerji yoğunluğunuzu düşürüyor, sürdürülebilirlik hedeflerinize ulaşmanıza rehberlik ediyoruz.",
    howItWorks: "Uzman mühendislerimiz işletmenizde ölçümler yapar, fatura geçmişinizi inceler ve termal kameralarla kayıpları tespit eder. Elde edilen veriler analiz edilerek amortisman süresi kısa olan teknik çözümler rapor halinde sunulur.",
    installationProcess: [
      "Ön etüt çalışmaları ve veri toplama",
      "Tesis içerisinde detaylı elektriksel ve mekanik ölçümlerin yapılması",
      "Enerji tüketim haritasının ve kayıp/kaçak noktalarının belirlenmesi",
      "Verimlilik Artırıcı Projelerin (VAP) geliştirilmesi ve maliyet analizleri",
      "ISO 50001 belgelendirme süreçlerine destek verilmesi",
      "Uygulama sonrası performans doğrulaması"
    ],
    equipment: ["Gelişmiş Enerji Analizörleri", "Termal Kameralar", "Debimetre ve Ultrasonik Akış Ölçerler", "Kayıt Cihazları (Datalogger)", "Simülasyon ve Analiz Yazılımları"],
    duration: "Tesis büyüklüğüne göre Etüt ve Raporlama 2-4 Hafta",
    advantages: [
      "Gizli enerji kayıplarının tespiti ve önlenmesi",
      "Devlet teşvikleri ve hibe desteklerinden (VAP) yararlanma imkanı",
      "Karbon vergisi gibi yasal mevzuatlara önceden hazırlık",
      "Tesis ekipmanlarının ömrünün uzaması",
      "Üretim maliyetlerinin düşmesiyle rekabet avantajı sağlama"
    ],
    usageAreas: ["Ağır ve Hafif Sanayi Kuruluşları", "Büyük Ticari Binalar ve Plazalar", "Belediyeler ve Kamu Binaları", "Organize Sanayi Bölgeleri (OSB)"],
    systemTypes: ["Enerji Etüdü ve Raporlama", "ISO 50001 Danışmanlığı", "VAP (Verimlilik Artırıcı Proje) Geliştirme", "Karbon Ayak İzi Hesaplama"],
    images: [
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2000&auto=format&fit=crop"
    ],
    stats: [
      { label: "Teşvik Danışmanlığı", value: "Var" },
      { label: "Maliyet Azaltımı", value: "Optimizasyon" },
      { label: "Sürdürülebilirlik", value: "Yeşil Enerji" }
    ]
  },
  {
    id: "maintenance",
    icon: Wrench,
    title: "Bakım ve Servis",
    desc: "Sistemlerinizin kesintisiz çalışması için periyodik bakım ve 7/24 teknik servis.",
    longDesc: "Enerji sistemlerinizin (Güneş enerjisi santralleri, elektrik panoları, trafolar) ilk günkü verimlilikle, güvenli ve kesintisiz çalışabilmesi için düzenli bakım şarttır. Olası arızaları önceden tespit eden kestirimci bakım yaklaşımlarımız ve 7/24 hazır bekleyen acil müdahale ekiplerimizle işletmenizin kalbi olan enerjinin hiç durmamasını sağlıyoruz.",
    howItWorks: "Termal kameralar ve test cihazları ile sistemler aşırı ısınma, izolasyon hataları veya mekanik yorgunluklara karşı taranır. Aşınan parçalar arıza yaratmadan önce yenileriyle değiştirilir ve sistemler temizlenerek verimlilik kaybı önlenir.",
    installationProcess: [
      "Sistem bazlı yıllık periyodik bakım planının oluşturulması",
      "Görsel denetimler ve bağlantı noktalarının tork kontrolleri",
      "Termografik inceleme ile ısınan riskli noktaların tespiti",
      "Elektriksel testler (İzolasyon, topraklama, RCD açma testleri)",
      "Solar panellerin saf su ve özel robotlarla yıkanması/temizlenmesi",
      "Detaylı servis raporunun sunulması ve önerilerin iletilmesi"
    ],
    equipment: ["Termal Kameralar", "İzolasyon Megerleri ve Topraklama Ölçüm Cihazları", "Solar Panel Temizleme Robotları ve Fırçaları", "Şebeke Analizörleri", "Yedek Parça Kiti (Sigorta, Röle, Konnektör)"],
    duration: "Sözleşmeye bağlı Periyodik Plan & Acil Servis",
    advantages: [
      "Beklenmedik duruşların (arıza) önüne geçilmesi",
      "Güneş paneli temizliği ile enerji üretiminde %15-25 artış",
      "Ekipmanların çalışma ömrünün uzatılması",
      "Elektrik kaynaklı yangın ve kaza risklerinin minimize edilmesi",
      "Acil durumlarda öncelikli teknik servis desteği"
    ],
    usageAreas: ["Güneş Enerjisi Santralleri (GES)", "Fabrika Ana ve Tali Dağıtım Panoları", "Trafo Merkezleri", "EV Şarj İstasyonları Ağları", "Jeneratör ve UPS Sistemleri"],
    systemTypes: ["Kestirimci ve Önleyici Bakım", "GES Panel Temizliği ve Verim Testi", "Trafo Bakımı ve Yağ Analizi", "7/24 Arıza Müdahale"],
    images: [
      "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?q=80&w=2000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=2000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2000&auto=format&fit=crop"
    ],
    stats: [
      { label: "Destek Süresi", value: "7/24" },
      { label: "Müdahale Hızı", value: "Aynı Gün" },
      { label: "Verim Kaybı Önleme", value: "%20'ye Kadar" }
    ]
  }
];
