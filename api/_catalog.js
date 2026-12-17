// Sunucu tarafı güvenilir fiyat listesi (Stripe ve iyzico ödemelerinde doğrulama için)
const UCRETSIZ_KARGO_LIMITI = 0;
const KARGO_UCRETI = 0;

const CATALOG = {
    // Orkide
    'cift-dalli-turuncu-orkide': { ad: 'Çift Dallı Turuncu Orkide', kategori: 'Orkide', fiyat: 890 },
    'orkide-kraliyet-moru': { ad: 'Kraliyet Moru Çift Dallı Orkide', kategori: 'Orkide', fiyat: 920 },
    'orkide-fusya-aranjman': { ad: 'Fuşya & Beyaz Mini Orkide Aranjmanı', kategori: 'Orkide', fiyat: 1150 },

    // Zambak
    'mis-zambagi': { ad: 'Mis Zambağı (Saksıda)', kategori: 'Zambak', fiyat: 650 },
    'lilyum-zambak': { ad: 'Lilyum (Zambak)', kategori: 'Zambak', fiyat: 690 },

    // Ev Çiçekleri
    'baris-cicegi-alacali': { ad: 'Alacalı Barış Çiçeği', kategori: 'Ev Çiçekleri', fiyat: 520 },
    'spatifilyum-baris': { ad: 'Spatifilyum (Barış Çiçeği)', kategori: 'Ev Çiçekleri', fiyat: 480 },
    'philodendron-birkin': { ad: 'Philodendron Birkin', kategori: 'Ev Çiçekleri', fiyat: 560 },
    'philodendron-salon': { ad: 'Philodendron Salon Bitkisi', kategori: 'Ev Çiçekleri', fiyat: 1000 },
    'philodendron-alacali': { ad: 'Alacalı Philodendron (Ring of Fire)', kategori: 'Ev Çiçekleri', fiyat: 1750 },
    'ficus-bonsai': { ad: 'Ficus Ginseng Bonsai', kategori: 'Ev Çiçekleri', fiyat: 1250 },
    'dua-cicegi-difenbahya': { ad: 'Difenbahya / Dua Çiçeği', kategori: 'Ev Çiçekleri', fiyat: 750 },
    'zeze-bitkisi': { ad: 'Zeze (ZZ Bitkisi)', kategori: 'Ev Çiçekleri', fiyat: 1200 },
    'siyah-zeze-raven': { ad: 'Siyah Zeze (ZZ Raven)', kategori: 'Ev Çiçekleri', fiyat: 680 },
    'sari-kalanso': { ad: 'Sarı Kalanşo', kategori: 'Ev Çiçekleri', fiyat: 340 },
    'pembe-fittonya': { ad: 'Pembe Fittonya (Sinir Otu)', kategori: 'Ev Çiçekleri', fiyat: 320 },
    'rex-begonyasi': { ad: 'Rex Begonyası', kategori: 'Ev Çiçekleri', fiyat: 460 },
    'pembe-tillandsia': { ad: 'Pembe Tillandsia (Kılıç Çiçeği)', kategori: 'Ev Çiçekleri', fiyat: 490 },
    'yilbasi-paskalya': { ad: 'Yılbaşı / Paskalya Çiçeği', kategori: 'Ev Çiçekleri', fiyat: 380 },
    'prenses-cami': { ad: 'Prenses Çamı', kategori: 'Ev Çiçekleri', fiyat: 390 },
    'kucuk-hanim-aranjman': { ad: 'Küçük Hanım Aranjmanı', kategori: 'Ev Çiçekleri', fiyat: 620 },
    'eforbiya-sut-agaci': { ad: 'Eforbiya (Süt Ağacı)', kategori: 'Ev Çiçekleri', fiyat: 420 },
    'ciger-sukulent': { ad: 'Kalanchoe Thyrsiflora (Sukulent)', kategori: 'Ev Çiçekleri', fiyat: 280 },
    'crassula-morgan': { ad: "Crassula Morgan's Beauty", kategori: 'Ev Çiçekleri', fiyat: 290 },
    'echeveria-saksida': { ad: 'Echeveria (Saksıda Sukulent)', kategori: 'Ev Çiçekleri', fiyat: 260 },
    'tirtil-sukulent': { ad: 'Tırtıl Sukulent (Crassula)', kategori: 'Ev Çiçekleri', fiyat: 260 },
    'sirek-kulagi-sukulent': { ad: 'Shrek Kulağı (Crassula Gollum)', kategori: 'Ev Çiçekleri', fiyat: 280 },
    'kordilin-bitkisi': { ad: 'Kordilin (Cordyline)', kategori: 'Ev Çiçekleri', fiyat: 580 },
    'sikas-palmiyesi': { ad: 'Sikas (Cycas Palmiyesi)', kategori: 'Ev Çiçekleri', fiyat: 1500 },

    // Bahçe Çiçekleri
    'pembe-beyaz-acelya': { ad: 'Pembe Beyaz Açelya', kategori: 'Bahçe Çiçekleri', fiyat: 490 },
    'sari-mini-gul': { ad: 'Sarı Mini Gül (Saksıda)', kategori: 'Bahçe Çiçekleri', fiyat: 450 },
    'cift-renkli-kasimpati': { ad: 'Çift Renkli Kasımpatı', kategori: 'Bahçe Çiçekleri', fiyat: 390 },
    'mercan-kiraz-cicegi': { ad: 'Mercan Kiraz Çiçeği (Ardisia)', kategori: 'Bahçe Çiçekleri', fiyat: 1240 },
    'meyveli-kumkuat': { ad: 'Meyveli Kumkuat Ağacı', kategori: 'Bahçe Çiçekleri', fiyat: 950 },
    'kupeli-cicegi': { ad: 'Küpeli Çiçeği (Fuchsia)', kategori: 'Bahçe Çiçekleri', fiyat: 380 },
    'cennet-bambusu-nandina': { ad: 'Cennet Bambusu (Nandina)', kategori: 'Bahçe Çiçekleri', fiyat: 520 },
    'kokulu-lavanta': { ad: 'Kokulu Lavanta (Saksıda)', kategori: 'Bahçe Çiçekleri', fiyat: 360 },
    'fusya-sardunya': { ad: 'Canlı Fuşya Sardunya', kategori: 'Bahçe Çiçekleri', fiyat: 340 },
    'pembe-beyaz-siklamen': { ad: 'Pembe Beyaz Siklamen', kategori: 'Bahçe Çiçekleri', fiyat: 370 },
    'sari-yurops-papatya': { ad: 'Sarı Yurops (Euryops Papatyası)', kategori: 'Bahçe Çiçekleri', fiyat: 380 },
    'cesme-papatyasi': { ad: 'Çeşme Papatyası', kategori: 'Bahçe Çiçekleri', fiyat: 350 },
    'kokulu-sebboy': { ad: 'Kokulu Şebboy', kategori: 'Bahçe Çiçekleri', fiyat: 340 }
};

function hesaplaSepet(items) {
    if (!Array.isArray(items) || items.length === 0) {
        return { hata: 'Sepetiniz boş.' };
    }

    const dogrulanmis = [];
    let araToplam = 0;

    for (const item of items) {
        const adet = Math.max(1, Math.min(50, parseInt(item.adet, 10) || 1));
        const katalogUrunu = CATALOG[item.id];

        if (katalogUrunu) {
            dogrulanmis.push({
                id: item.id,
                ad: katalogUrunu.ad,
                kategori: katalogUrunu.kategori,
                fiyat: katalogUrunu.fiyat,
                adet
            });
            araToplam += katalogUrunu.fiyat * adet;
        }
    }

    if (dogrulanmis.length === 0) {
        return { hata: 'Geçerli ürün bulunamadı.' };
    }

    const kargo = 0;
    const genelToplam = araToplam;

    return {
        urunler: dogrulanmis,
        araToplam,
        kargo,
        genelToplam
    };
}

module.exports = { CATALOG, UCRETSIZ_KARGO_LIMITI, KARGO_UCRETI, hesaplaSepet };
