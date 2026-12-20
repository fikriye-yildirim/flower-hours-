// Sunucu tarafı güvenilir fiyat ve sabit teslimat ücreti listesi (Stripe ve iyzico doğrulaması)
const TESLIMAT_UCRETLERI = {
    kucuk: { etiket: 'Sabit Teslimat', ucret: 1000 },
    orta:  { etiket: 'Sabit Teslimat', ucret: 1000 },
    buyuk: { etiket: 'Sabit Teslimat', ucret: 1000 }
};

const CATALOG = {
    // Orkide
    'cift-dalli-turuncu-orkide': { ad: 'Çift Dallı Turuncu Orkide', kategori: 'Orkide', boyut: 'orta', fiyat: 1250 },
    'orkide-kraliyet-moru': { ad: 'Kraliyet Moru Çift Dallı Orkide', kategori: 'Orkide', boyut: 'orta', fiyat: 1300 },
    'orkide-fusya-aranjman': { ad: 'Fuşya & Beyaz Mini Orkide Aranjmanı', kategori: 'Orkide', boyut: 'orta', fiyat: 1450 },

    // Zambak
    'mis-zambagi': { ad: 'Mis Zambağı (Saksıda)', kategori: 'Zambak', boyut: 'orta', fiyat: 900 },
    'lilyum-zambak': { ad: 'Lilyum (Zambak)', kategori: 'Zambak', boyut: 'orta', fiyat: 950 },

    // Ev Çiçekleri
    'baris-cicegi-alacali': { ad: 'Alacalı Barış Çiçeği', kategori: 'Ev Çiçekleri', boyut: 'orta', fiyat: 850 },
    'spatifilyum-baris': { ad: 'Spatifilyum (Barış Çiçeği)', kategori: 'Ev Çiçekleri', boyut: 'orta', fiyat: 650 },
    'philodendron-birkin': { ad: 'Philodendron Birkin', kategori: 'Ev Çiçekleri', boyut: 'orta', fiyat: 850 },
    'philodendron-salon': { ad: 'Philodendron Salon Bitkisi', kategori: 'Ev Çiçekleri', boyut: 'buyuk', fiyat: 1000 },
    'philodendron-alacali': { ad: 'Alacalı Philodendron (Ring of Fire)', kategori: 'Ev Çiçekleri', boyut: 'buyuk', fiyat: 1750 },
    'ficus-bonsai': { ad: 'Ficus Ginseng Bonsai', kategori: 'Ev Çiçekleri', boyut: 'buyuk', fiyat: 1250 },
    'dua-cicegi-difenbahya': { ad: 'Difenbahya / Dua Çiçeği', kategori: 'Ev Çiçekleri', boyut: 'orta', fiyat: 750 },
    'zeze-bitkisi': { ad: 'Zeze (ZZ Bitkisi)', kategori: 'Ev Çiçekleri', boyut: 'buyuk', fiyat: 1200 },
    'siyah-zeze-raven': { ad: 'Siyah Zeze (ZZ Raven)', kategori: 'Ev Çiçekleri', boyut: 'buyuk', fiyat: 1550 },
    'sari-kalanso': { ad: 'Sarı Kalanşo', kategori: 'Ev Çiçekleri', boyut: 'kucuk', fiyat: 350 },
    'pembe-fittonya': { ad: 'Pembe Fittonya (Sinir Otu)', kategori: 'Ev Çiçekleri', boyut: 'kucuk', fiyat: 250 },
    'rex-begonyasi': { ad: 'Rex Begonyası', kategori: 'Ev Çiçekleri', boyut: 'orta', fiyat: 650 },
    'pembe-tillandsia': { ad: 'Pembe Tillandsia (Kılıç Çiçeği)', kategori: 'Ev Çiçekleri', boyut: 'orta', fiyat: 600 },
    'yilbasi-paskalya': { ad: 'Yılbaşı / Paskalya Çiçeği', kategori: 'Ev Çiçekleri', boyut: 'orta', fiyat: 350 },
    'prenses-cami': { ad: 'Prenses Çamı', kategori: 'Ev Çiçekleri', boyut: 'kucuk', fiyat: 450 },
    'kucuk-hanim-aranjman': { ad: 'Küçük Hanım Aranjmanı', kategori: 'Ev Çiçekleri', boyut: 'orta', fiyat: 850 },
    'eforbiya-sut-agaci': { ad: 'Eforbiya (Süt Ağacı)', kategori: 'Ev Çiçekleri', boyut: 'orta', fiyat: 450 },
    'ciger-sukulent': { ad: 'Kalanchoe Thyrsiflora (Sukulent)', kategori: 'Ev Çiçekleri', boyut: 'kucuk', fiyat: 220 },
    'crassula-morgan': { ad: "Crassula Morgan's Beauty", kategori: 'Ev Çiçekleri', boyut: 'kucuk', fiyat: 240 },
    'echeveria-saksida': { ad: 'Echeveria (Saksıda Sukulent)', kategori: 'Ev Çiçekleri', boyut: 'kucuk', fiyat: 200 },
    'tirtil-sukulent': { ad: 'Tırtıl Sukulent (Crassula)', kategori: 'Ev Çiçekleri', boyut: 'kucuk', fiyat: 200 },
    'sirek-kulagi-sukulent': { ad: 'Shrek Kulağı (Crassula Gollum)', kategori: 'Ev Çiçekleri', boyut: 'kucuk', fiyat: 220 },
    'kordilin-bitkisi': { ad: 'Kordilin (Cordyline)', kategori: 'Ev Çiçekleri', boyut: 'buyuk', fiyat: 950 },
    'sikas-palmiyesi': { ad: 'Sikas (Cycas Palmiyesi)', kategori: 'Ev Çiçekleri', boyut: 'buyuk', fiyat: 1500 },

    // Bahçe Çiçekleri
    'pembe-beyaz-acelya': { ad: 'Pembe Beyaz Açelya', kategori: 'Bahçe Çiçekleri', boyut: 'orta', fiyat: 600 },
    'sari-mini-gul': { ad: 'Sarı Mini Gül (Saksıda)', kategori: 'Bahçe Çiçekleri', boyut: 'orta', fiyat: 550 },
    'cift-renkli-kasimpati': { ad: 'Çift Renkli Kasımpatı', kategori: 'Bahçe Çiçekleri', boyut: 'orta', fiyat: 400 },
    'mercan-kiraz-cicegi': { ad: 'Mercan Kiraz Çiçeği (Ardisia)', kategori: 'Bahçe Çiçekleri', boyut: 'buyuk', fiyat: 1240 },
    'meyveli-kumkuat': { ad: 'Meyveli Kumkuat Ağacı', kategori: 'Bahçe Çiçekleri', boyut: 'buyuk', fiyat: 1650 },
    'kupeli-cicegi': { ad: 'Küpeli Çiçeği (Fuchsia)', kategori: 'Bahçe Çiçekleri', boyut: 'orta', fiyat: 280 },
    'cennet-bambusu-nandina': { ad: 'Cennet Bambusu (Nandina)', kategori: 'Bahçe Çiçekleri', boyut: 'buyuk', fiyat: 750 },
    'kokulu-lavanta': { ad: 'Kokulu Lavanta (Saksıda)', kategori: 'Bahçe Çiçekleri', boyut: 'orta', fiyat: 350 },
    'fusya-sardunya': { ad: 'Canlı Fuşya Sardunya', kategori: 'Bahçe Çiçekleri', boyut: 'orta', fiyat: 320 },
    'pembe-beyaz-siklamen': { ad: 'Pembe Beyaz Siklamen', kategori: 'Bahçe Çiçekleri', boyut: 'orta', fiyat: 450 },
    'sari-yurops-papatya': { ad: 'Sarı Yurops (Euryops Papatyası)', kategori: 'Bahçe Çiçekleri', boyut: 'orta', fiyat: 300 },
    'cesme-papatyasi': { ad: 'Çeşme Papatyası', kategori: 'Bahçe Çiçekleri', boyut: 'orta', fiyat: 250 },
    'kokulu-sebboy': { ad: 'Kokulu Şebboy', kategori: 'Bahçe Çiçekleri', boyut: 'orta', fiyat: 250 }
};

function hesaplaSepet(items) {
    if (!Array.isArray(items) || items.length === 0) {
        return { hata: 'Sepetiniz boş.' };
    }

    const dogrulanmis = [];
    let araToplam = 0;
    let enYuksekKargo = 0;
    let kargoEtiket = '';

    for (const item of items) {
        const adet = Math.max(1, Math.min(50, parseInt(item.adet, 10) || 1));
        const katalogUrunu = CATALOG[item.id];

        if (katalogUrunu) {
            const boyutBilgi = TESLIMAT_UCRETLERI[katalogUrunu.boyut] || TESLIMAT_UCRETLERI.orta;
            if (boyutBilgi.ucret > enYuksekKargo) {
                enYuksekKargo = boyutBilgi.ucret;
                kargoEtiket = boyutBilgi.etiket;
            }

            dogrulanmis.push({
                id: item.id,
                ad: katalogUrunu.ad,
                kategori: katalogUrunu.kategori,
                boyut: katalogUrunu.boyut,
                fiyat: katalogUrunu.fiyat,
                adet
            });
            araToplam += katalogUrunu.fiyat * adet;
        }
    }

    if (dogrulanmis.length === 0) {
        return { hata: 'Geçerli ürün bulunamadı.' };
    }

    const kargo = enYuksekKargo;
    const genelToplam = araToplam + kargo;

    return {
        urunler: dogrulanmis,
        araToplam,
        kargo,
        kargoEtiket,
        genelToplam
    };
}

module.exports = { CATALOG, TESLIMAT_UCRETLERI, hesaplaSepet };
