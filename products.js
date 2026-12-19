/*
 * Flower Hours - Ürün, Boyut ve Teslimat Ücreti Listesi
 * ------------------------------------------------
 * Teslimat ücretleri çiçek büyüklüğüne göre belirlenir:
 * - kucuk: 150 TL (Mini saksı ve sukulentler)
 * - orta:  250 TL (Orta boy saksı çiçekleri)
 * - buyuk: 400 TL (Büyük boy salon ve bahçe bitkileri)
 * Sepette birden fazla çiçek varsa en büyük çiçeğin teslimat ücreti tek sefer alınır.
 */

window.FLOWER_HOURS_CONFIG = {
    teslimatUcretleri: {
        kucuk: { etiket: 'Küçük Boy', ucret: 150 },
        orta:  { etiket: 'Orta Boy',  ucret: 250 },
        buyuk: { etiket: 'Büyük Boy', ucret: 400 }
    },
    paraBirimi: 'TRY',
    magazaAdi: 'Flower Hours'
};

window.FLOWER_HOURS_CATEGORIES = [
    {
        id: 'orkide',
        ad: 'Orkide',
        kisaAciklama: 'Zarif turuncu, mor ve fuşya orkide çeşitleri',
        kapakResim: 'resimler/cift-dalli-orkide.jpg',
        tema: 'theme-orkide',
        ikon: '🌸',
        baslangicFiyat: 890
    },
    {
        id: 'zambak',
        ad: 'Zambak',
        kisaAciklama: 'Büyüleyici kokulu mis zambağı ve lilyumlar',
        kapakResim: 'resimler/mis-zambagi.jpg',
        tema: 'theme-zambak',
        ikon: '🌺',
        baslangicFiyat: 650
    },
    {
        id: 'ev-cicekleri',
        ad: 'Ev Çiçekleri',
        kisaAciklama: 'Yaşam alanlarınıza renk ve nefes katan salon bitkileri ve sukulentler',
        kapakResim: 'resimler/baris-cicegi.jpg',
        tema: 'theme-ev',
        ikon: '🌿',
        baslangicFiyat: 260
    },
    {
        id: 'bahce-cicekleri',
        ad: 'Bahçe Çiçekleri',
        kisaAciklama: 'Güneşle parlayan rengarenk bahçe ve balkon çiçekleri',
        kapakResim: 'resimler/acelya.jpg',
        tema: 'theme-bahce',
        ikon: '🌻',
        baslangicFiyat: 340
    }
];

window.FLOWER_HOURS_PRODUCTS = [
    // ==================== ORKİDE ====================
    {
        id: 'cift-dalli-turuncu-orkide',
        kategori: 'orkide',
        boyut: 'orta',
        ad: 'Çift Dallı Turuncu Orkide',
        fiyat: 890,
        eskiFiyat: 1050,
        rozet: 'Çok Satan',
        resim: 'resimler/cift-dalli-orkide.jpg',
        aciklama: 'Canlı turuncu ve fuşya merkezli, bol tomurcuklu çift dallı özel Phalaenopsis orkide.'
    },
    {
        id: 'orkide-kraliyet-moru',
        kategori: 'orkide',
        boyut: 'orta',
        ad: 'Kraliyet Moru Çift Dallı Orkide',
        fiyat: 920,
        eskiFiyat: 1090,
        rozet: 'Popüler',
        resim: 'resimler/orkide-mor.jpg',
        aciklama: 'Parlak seramik saksısında çift dallı, canlı mor ve fuşya tonlarında taze Phalaenopsis orkide.'
    },
    {
        id: 'orkide-fusya-aranjman',
        kategori: 'orkide',
        boyut: 'orta',
        ad: 'Fuşya & Beyaz Mini Orkide Aranjmanı',
        fiyat: 1150,
        eskiFiyat: null,
        rozet: 'Özel Tasarım',
        resim: 'resimler/orkide-fusya.jpg',
        aciklama: 'Rose-gold tasarım saksı içinde canlı fuşya ve saf beyaz mini orkidelerin zarif sunumu.'
    },

    // ==================== ZAMBAK ====================
    {
        id: 'mis-zambagi',
        kategori: 'zambak',
        boyut: 'orta',
        ad: 'Mis Zambağı (Saksıda)',
        fiyat: 650,
        eskiFiyat: 740,
        rozet: 'Mis Kokulu',
        resim: 'resimler/mis-zambagi.jpg',
        aciklama: 'Bol tomurcuklu, açtığında odayı büyüleyici çiçek kokusuyla saran taze mis zambağı.'
    },
    {
        id: 'lilyum-zambak',
        kategori: 'zambak',
        boyut: 'orta',
        ad: 'Lilyum (Zambak)',
        fiyat: 690,
        eskiFiyat: null,
        rozet: 'Yeni',
        resim: 'resimler/lilyum.jpg',
        aciklama: 'Zarif yaprakları ve iri tomurcuklarıyla uzun süre canlılığını koruyan taze saksı lilyumu.'
    },

    // ==================== EV ÇİÇEKLERİ ====================
    {
        id: 'baris-cicegi-alacali',
        kategori: 'ev-cicekleri',
        boyut: 'orta',
        ad: 'Alacalı Barış Çiçeği',
        fiyat: 520,
        eskiFiyat: 610,
        rozet: 'Çok Satan',
        resim: 'resimler/baris-cicegi.jpg',
        aciklama: 'Beyaz desenli zarif yaprakları ve saf beyaz çiçekleriyle havayı temizleyen alacalı barış çiçeği.'
    },
    {
        id: 'spatifilyum-baris',
        kategori: 'ev-cicekleri',
        boyut: 'orta',
        ad: 'Spatifilyum (Barış Çiçeği)',
        fiyat: 480,
        eskiFiyat: null,
        rozet: 'Popüler',
        resim: 'resimler/spati.jpg',
        aciklama: 'Klasik parlak yeşil yapraklı, kolay bakımlı ve iç mekân uyumu yüksek spatifilyum.'
    },
    {
        id: 'philodendron-birkin',
        kategori: 'ev-cicekleri',
        boyut: 'orta',
        ad: 'Philodendron Birkin',
        fiyat: 560,
        eskiFiyat: 650,
        rozet: 'Trend',
        resim: 'resimler/birkin.jpg',
        aciklama: 'Koyu yeşil yaprakları üzerindeki ince beyaz çizgileriyle modern dekorasyonların gözdesi.'
    },
    {
        id: 'philodendron-salon',
        kategori: 'ev-cicekleri',
        boyut: 'buyuk',
        ad: 'Philodendron Salon Bitkisi',
        fiyat: 1000,
        eskiFiyat: null,
        rozet: 'Canlı Form',
        resim: 'resimler/philodendron.jpg',
        aciklama: 'Dalgalı parlak yeşil yapraklarıyla salonlara tropikal bir ferahlık katan gür Philodendron.'
    },
    {
        id: 'philodendron-alacali',
        kategori: 'ev-cicekleri',
        boyut: 'buyuk',
        ad: 'Alacalı Philodendron (Ring of Fire)',
        fiyat: 1750,
        eskiFiyat: null,
        rozet: 'Koleksiyon',
        resim: 'resimler/pilihondira.jpg',
        aciklama: 'Testere formlu, krem ve pembe alacalı yapraklarıyla nadir koleksiyonluk salon bitkisi.'
    },
    {
        id: 'ficus-bonsai',
        kategori: 'ev-cicekleri',
        boyut: 'buyuk',
        ad: 'Ficus Ginseng Bonsai',
        fiyat: 1250,
        eskiFiyat: null,
        rozet: 'Özel Hediye',
        resim: 'resimler/bonzai.jpg',
        aciklama: 'Canlı sarı dekoratif saksısında estetik gövdeli, uzun ömürlü Ficus Ginseng bonsai ağacı.'
    },
    {
        id: 'dua-cicegi-difenbahya',
        kategori: 'ev-cicekleri',
        boyut: 'orta',
        ad: 'Difenbahya / Dua Çiçeği',
        fiyat: 750,
        eskiFiyat: null,
        rozet: 'Kolay Bakım',
        resim: 'resimler/dua-cicegi.jpg',
        aciklama: 'Geniş, beyaz damarlı canlı koyu yeşil yapraklarıyla ev ve ofislere şıklık katar.'
    },
    {
        id: 'zeze-bitkisi',
        kategori: 'ev-cicekleri',
        boyut: 'buyuk',
        ad: 'Zeze (ZZ Bitkisi)',
        fiyat: 1200,
        eskiFiyat: null,
        rozet: 'Dayanıklı',
        resim: 'resimler/zeze.jpg',
        aciklama: 'Az ışıkta bile parlak yeşil yapraklarını koruyan, zahmetsiz bakım sunan Zamioculcas.'
    },
    {
        id: 'siyah-zeze-raven',
        kategori: 'ev-cicekleri',
        boyut: 'buyuk',
        ad: 'Siyah Zeze (ZZ Raven)',
        fiyat: 680,
        eskiFiyat: 790,
        rozet: 'Nadir',
        resim: 'resimler/siyah-zeze.jpg',
        aciklama: 'Koyu antrasit-siyah parlak yapraklarıyla modern mekanlarda fark yaratan özel ZZ Raven.'
    },
    {
        id: 'sari-kalanso',
        kategori: 'ev-cicekleri',
        boyut: 'kucuk',
        ad: 'Sarı Kalanşo',
        fiyat: 340,
        eskiFiyat: null,
        rozet: 'Canlı Renk',
        resim: 'resimler/kalanso.jpg',
        aciklama: 'Güneş sarısı katmerli çiçekleri ve bol tomurcuklarıyla uzun süre çiçek açan kalanşo.'
    },
    {
        id: 'pembe-fittonya',
        kategori: 'ev-cicekleri',
        boyut: 'kucuk',
        ad: 'Pembe Fittonya (Sinir Otu)',
        fiyat: 320,
        eskiFiyat: null,
        rozet: 'Renkli Yaprak',
        resim: 'resimler/fittonya.jpg',
        aciklama: 'Canlı pembe damarlı kadifemsi yapraklarıyla masa üstleri ve teraryumlar için ideal.'
    },
    {
        id: 'rex-begonyasi',
        kategori: 'ev-cicekleri',
        boyut: 'orta',
        ad: 'Rex Begonyası',
        fiyat: 460,
        eskiFiyat: 540,
        rozet: 'Desenli',
        resim: 'resimler/rex-begonya.jpg',
        aciklama: 'Zümrüt yeşili ve koyu bordo benekli etkileyici yaprak desenlerine sahip özel begonya.'
    },
    {
        id: 'pembe-tillandsia',
        kategori: 'ev-cicekleri',
        boyut: 'orta',
        ad: 'Pembe Tillandsia (Kılıç Çiçeği)',
        fiyat: 490,
        eskiFiyat: null,
        rozet: 'Egzotik',
        resim: 'resimler/tillandsia.jpg',
        aciklama: 'Canlı fuşya-pembe çiçek başağıyla tropikal enerji getiren zarif Tillandsia.'
    },
    {
        id: 'yilbasi-paskalya',
        kategori: 'ev-cicekleri',
        boyut: 'orta',
        ad: 'Yılbaşı / Paskalya Çiçeği',
        fiyat: 380,
        eskiFiyat: null,
        rozet: 'Sezon Favorisi',
        resim: 'resimler/yilbasi_paskalya.jpg',
        aciklama: 'Sarkan yeşil dalları ve parlak çiçekleriyle kış ve bahar aylarının en sevilen ev çiçeği.'
    },
    {
        id: 'prenses-cami',
        kategori: 'ev-cicekleri',
        boyut: 'kucuk',
        ad: 'Prenses Çamı',
        fiyat: 390,
        eskiFiyat: null,
        rozet: 'Ferah',
        resim: 'resimler/prenses_cami.jpg',
        aciklama: 'Limon ferahlığında ince yapraklı, kompakt formuyla ev ve ofis masalarına çok yakışan mini çam.'
    },
    {
        id: 'kucuk-hanim-aranjman',
        kategori: 'ev-cicekleri',
        boyut: 'orta',
        ad: 'Küçük Hanım Aranjmanı',
        fiyat: 620,
        eskiFiyat: 720,
        rozet: 'Hediye Seti',
        resim: 'resimler/kucuk-hanim.jpg',
        aciklama: 'Metalik bronz tasarım saksıda mini çam, kalanşo ve dekoratif toplarla hazırlanan şık aranjman.'
    },
    {
        id: 'eforbiya-sut-agaci',
        kategori: 'ev-cicekleri',
        boyut: 'orta',
        ad: 'Eforbiya (Süt Ağacı)',
        fiyat: 420,
        eskiFiyat: null,
        rozet: 'Dekoratif',
        resim: 'resimler/eforbiya.jpg',
        aciklama: 'Dik duruşlu, yeşil yapraklı modern formuyla bakımı son derece kolay kaktüs-sukulent türü.'
    },
    {
        id: 'ciger-sukulent',
        kategori: 'ev-cicekleri',
        boyut: 'kucuk',
        ad: 'Kalanchoe Thyrsiflora (Sukulent)',
        fiyat: 280,
        eskiFiyat: null,
        rozet: 'Sukulent',
        resim: 'resimler/ciger.jpg',
        aciklama: 'Kırmızı kenarlı geniş etli yapraklarıyla dikkat çeken, az su isteyen şık sukulent.'
    },
    {
        id: 'crassula-morgan',
        kategori: 'ev-cicekleri',
        boyut: 'kucuk',
        ad: 'Crassula Morgan\'s Beauty',
        fiyat: 290,
        eskiFiyat: null,
        rozet: 'Sukulent',
        resim: 'resimler/crassula.jpg',
        aciklama: 'Gümüşi yeşil dolgun yaprakları ve pembe saksısıyla masa üstlerine renk katan sukulent.'
    },
    {
        id: 'echeveria-saksida',
        kategori: 'ev-cicekleri',
        boyut: 'kucuk',
        ad: 'Echeveria (Saksıda Sukulent)',
        fiyat: 260,
        eskiFiyat: null,
        rozet: 'Sukulent',
        resim: 'resimler/echeveria.jpg',
        aciklama: 'Pembe uçlu gül rozeti formundaki yapraklarıyla en sevilen dekoratif Echeveria.'
    },
    {
        id: 'tirtil-sukulent',
        kategori: 'ev-cicekleri',
        boyut: 'kucuk',
        ad: 'Tırtıl Sukulent (Crassula)',
        fiyat: 260,
        eskiFiyat: null,
        rozet: 'Sukulent',
        resim: 'resimler/tirtil.jpg',
        aciklama: 'Üst üste dizili sevimli yaprak formuyla çalışma masalarına karakter katan mini sukulent.'
    },
    {
        id: 'sirek-kulagi-sukulent',
        kategori: 'ev-cicekleri',
        boyut: 'kucuk',
        ad: 'Shrek Kulağı (Crassula Gollum)',
        fiyat: 280,
        eskiFiyat: null,
        rozet: 'Sukulent',
        resim: 'resimler/sirek.jpg',
        aciklama: 'Borucuk formlu eğlenceli yapraklarıyla çok sevilen ve uzun yıllar yaşayan özel sukulent.'
    },
    {
        id: 'kordilin-bitkisi',
        kategori: 'ev-cicekleri',
        boyut: 'buyuk',
        ad: 'Kordilin (Cordyline)',
        fiyat: 580,
        eskiFiyat: null,
        rozet: 'Modern',
        resim: 'resimler/kordilin.jpg',
        aciklama: 'Uzun, ince bronz-yeşil yapraklarıyla salon ve teraslara mimari bir görünüm kazandırır.'
    },
    {
        id: 'sikas-palmiyesi',
        kategori: 'ev-cicekleri',
        boyut: 'buyuk',
        ad: 'Sikas (Cycas Palmiyesi)',
        fiyat: 1500,
        eskiFiyat: null,
        rozet: 'Gösterişli',
        resim: 'resimler/sikas.jpg',
        aciklama: 'Simetrik palmiye yaprakları ve dekoratif gövdesiyle hem iç mekân hem teraslar için göz alıcı.'
    },

    // ==================== BAHÇE ÇİÇEKLERİ ====================
    {
        id: 'pembe-beyaz-acelya',
        kategori: 'bahce-cicekleri',
        boyut: 'orta',
        ad: 'Pembe Beyaz Açelya',
        fiyat: 490,
        eskiFiyat: 580,
        rozet: 'Çok Satan',
        resim: 'resimler/acelya.jpg',
        aciklama: 'Fuşya-beyaz katmerli çiçekleri ve bol tomurcuklarıyla balkonu ve bahçeyi şenlendiren açelya.'
    },
    {
        id: 'sari-mini-gul',
        kategori: 'bahce-cicekleri',
        boyut: 'orta',
        ad: 'Sarı Mini Gül (Saksıda)',
        fiyat: 450,
        eskiFiyat: null,
        rozet: 'Canlı Sarı',
        resim: 'resimler/gul.jpg',
        aciklama: 'Parlak sarı çiçekleri ve sağlıklı yeşil yapraklarıyla hediye paketli saksı gülü.'
    },
    {
        id: 'cift-renkli-kasimpati',
        kategori: 'bahce-cicekleri',
        boyut: 'orta',
        ad: 'Çift Renkli Kasımpatı',
        fiyat: 390,
        eskiFiyat: null,
        rozet: 'Göz Alıcı',
        resim: 'resimler/kasimpati.jpg',
        aciklama: 'Bordo ve altın sarısı çift renkli taç yapraklarıyla büyüleyen dolgun kasımpatı.'
    },
    {
        id: 'mercan-kiraz-cicegi',
        kategori: 'bahce-cicekleri',
        boyut: 'buyuk',
        ad: 'Mercan Kiraz Çiçeği (Ardisia)',
        fiyat: 1240,
        eskiFiyat: null,
        rozet: 'Özel',
        resim: 'resimler/kiraz-cicegi.jpg',
        aciklama: 'Parlak kırmızı mercan meyveleri ve zümrüt yeşili yapraklarıyla aylarca dekoratif kalır.'
    },
    {
        id: 'meyveli-kumkuat',
        kategori: 'bahce-cicekleri',
        boyut: 'buyuk',
        ad: 'Meyveli Kumkuat Ağacı',
        fiyat: 950,
        eskiFiyat: 1120,
        rozet: 'Meyveli',
        resim: 'resimler/kumkuat.jpg',
        aciklama: 'Üzerinde taze turuncu meyveleriyle balkon ve bahçelere Akdeniz esintisi getiren kumkuat.'
    },
    {
        id: 'kupeli-cicegi',
        kategori: 'bahce-cicekleri',
        boyut: 'orta',
        ad: 'Küpeli Çiçeği (Fuchsia)',
        fiyat: 380,
        eskiFiyat: null,
        rozet: 'Zarif',
        resim: 'resimler/kupeli.jpg',
        aciklama: 'Mor ve fuşya sarkıcı çiçekleriyle balkonların en romantik ve zarif bahçe çiçeği.'
    },
    {
        id: 'cennet-bambusu-nandina',
        kategori: 'bahce-cicekleri',
        boyut: 'buyuk',
        ad: 'Cennet Bambusu (Nandina)',
        fiyat: 520,
        eskiFiyat: null,
        rozet: 'Kızıl Yaprak',
        resim: 'resimler/landini.jpg',
        aciklama: 'Dört mevsim renk değiştiren canlı kızıl-bordo yapraklarıyla bahçe ve terasların yıldızı.'
    },
    {
        id: 'kokulu-lavanta',
        kategori: 'bahce-cicekleri',
        boyut: 'orta',
        ad: 'Kokulu Lavanta (Saksıda)',
        fiyat: 360,
        eskiFiyat: null,
        rozet: 'Mis Kokulu',
        resim: 'resimler/lavanta.jpg',
        aciklama: 'Gümüşi yeşil yaprakları ve rahatlatıcı doğal lavanta kokusuyla güneşli balkonların vazgeçilmezi.'
    },
    {
        id: 'fusya-sardunya',
        kategori: 'bahce-cicekleri',
        boyut: 'orta',
        ad: 'Canlı Fuşya Sardunya',
        fiyat: 340,
        eskiFiyat: null,
        rozet: 'Balkon Favorisi',
        resim: 'resimler/sardunya.jpg',
        aciklama: 'Parlak fuşya çiçekleri ve gür yapraklarıyla bahar-yaz boyu durmadan çiçek açan sardunya.'
    },
    {
        id: 'pembe-beyaz-siklamen',
        kategori: 'bahce-cicekleri',
        boyut: 'orta',
        ad: 'Pembe Beyaz Siklamen',
        fiyat: 370,
        eskiFiyat: null,
        rozet: 'Serin Mevsim',
        resim: 'resimler/siklamen.jpg',
        aciklama: 'Kelebek kanadını andıran pembe-beyaz çiçekleri ve desenli kalp yapraklarıyla çok zarif.'
    },
    {
        id: 'sari-yurops-papatya',
        kategori: 'bahce-cicekleri',
        boyut: 'orta',
        ad: 'Sarı Yurops (Euryops Papatyası)',
        fiyat: 380,
        eskiFiyat: null,
        rozet: 'Güneş Rengi',
        resim: 'resimler/yurops.jpg',
        aciklama: 'Güneş gibi parlayan sarı papatya çiçekleriyle bahçelere canlılık katan dayanıklı bitki.'
    },
    {
        id: 'cesme-papatyasi',
        kategori: 'bahce-cicekleri',
        boyut: 'orta',
        ad: 'Çeşme Papatyası',
        fiyat: 350,
        eskiFiyat: null,
        rozet: 'Taze',
        resim: 'resimler/cesme_papatyasi.jpg',
        aciklama: 'Bembeyaz taç yaprakları ve sarı göbeğiyle Ege esintisi taşıyan bol tomurcuklu papatya.'
    },
    {
        id: 'kokulu-sebboy',
        kategori: 'bahce-cicekleri',
        boyut: 'orta',
        ad: 'Kokulu Şebboy',
        fiyat: 340,
        eskiFiyat: null,
        rozet: 'Hoş Kokulu',
        resim: 'resimler/sebboy.jpg',
        aciklama: 'Akşamları büyüleyici kokusunu yayan, rengarenk çiçek salkımlarıyla klasik bahçe çiçeği.'
    }
];
