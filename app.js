// Flower Hours — Ana Mağaza & Online Ödeme Mantığı
(function () {
    const CONFIG = window.FLOWER_HOURS_CONFIG;
    const CATEGORIES = window.FLOWER_HOURS_CATEGORIES;
    const BASE_PRODUCTS = window.FLOWER_HOURS_PRODUCTS;

    const KEYS = {
        CART: 'fh_cart_v2',
        FAVS: 'fh_favs_v2',
        CUSTOM_PRODUCTS: 'fh_custom_products_v2'
    };

    let aktifFiltre = 'tumu';
    let aramaMetni = '';
    let siralama = 'onerilen';
    let sepet = guvenliOku(KEYS.CART, []);
    let favoriler = guvenliOku(KEYS.FAVS, []);
    let ozelUrunler = guvenliOku(KEYS.CUSTOM_PRODUCTS, []);
    let sonSiparisVerisi = null;

    function guvenliOku(anahtar, varsayilan) {
        try {
            const raw = localStorage.getItem(anahtar);
            return raw ? JSON.parse(raw) : varsayilan;
        } catch (e) {
            return varsayilan;
        }
    }

    function guvenliYaz(anahtar, veri) {
        try {
            localStorage.setItem(anahtar, JSON.stringify(veri));
        } catch (e) {
            // Tarayıcı depolama limiti aşılırsa sessizce devam et
        }
    }

    function tumUrunler() {
        return [...ozelUrunler, ...BASE_PRODUCTS];
    }

    function kategoriAdiBul(katId) {
        const kat = CATEGORIES.find((k) => k.id === katId);
        return kat ? kat.ad : katId;
    }

    function boyutBilgisiBul(boyutKey) {
        const tablo = CONFIG.teslimatUcretleri || {
            kucuk: { etiket: 'Küçük Boy', ucret: 150 },
            orta:  { etiket: 'Orta Boy',  ucret: 250 },
            buyuk: { etiket: 'Büyük Boy', ucret: 400 }
        };
        return tablo[boyutKey] || tablo.orta;
    }

    function tlFormat(sayi) {
        return Number(sayi).toLocaleString('tr-TR') + ' TL';
    }

    function htmlKacir(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function toastGoster(mesaj, uyari = false) {
        const toast = document.getElementById('toast');
        toast.textContent = mesaj;
        toast.className = 'toast show' + (uyari ? ' warning' : '');
        clearTimeout(toast._timer);
        toast._timer = setTimeout(() => toast.classList.remove('show'), 3200);
    }

    // Üst menü kaydırma efekti
    window.addEventListener('scroll', () => {
        const header = document.getElementById('site-header');
        header.classList.toggle('scrolled', window.scrollY > 45);
    });

    // Mobil menü
    window.mobilMenuToggle = function () {
        document.getElementById('nav-links').classList.toggle('open');
    };

    window.mobilMenuKapat = function () {
        document.getElementById('nav-links').classList.remove('open');
    };

    // 4 Ana Kategoriyi Çiz
    function kategorileriCiz() {
        const grid = document.getElementById('category-grid');
        const urunler = tumUrunler();

        grid.innerHTML = CATEGORIES.map((kat) => {
            const katUrunleri = urunler.filter((u) => u.kategori === kat.id);
            const kapak = katUrunleri[0] ? katUrunleri[0].resim : kat.kapakResim;

            return `
                <article class="category-card ${kat.tema}" onclick="kategoriFiltrele('${kat.id}')">
                    <div class="category-img-wrap">
                        <img src="${kapak}" alt="${htmlKacir(kat.ad)}" loading="lazy">
                        <span class="cat-badge">${kat.ikon} ${htmlKacir(kat.ad)}</span>
                        <span class="cat-count">${katUrunleri.length} ürün</span>
                    </div>
                    <div class="category-body">
                        <h3>${htmlKacir(kat.ad)}</h3>
                        <p>${htmlKacir(kat.kisaAciklama)}</p>
                        <button class="category-cta" type="button">Kategoriyi İncele →</button>
                    </div>
                </article>
            `;
        }).join('');
    }

    // Filtre Butonlarını Çiz
    function filtreleriCiz() {
        const kapsayici = document.getElementById('filter-pills');
        const butonlar = [
            { id: 'tumu', etiket: 'Tümü' },
            ...CATEGORIES.map((k) => ({ id: k.id, etiket: `${k.ikon} ${k.ad}` })),
            { id: 'favoriler', etiket: `♥ Favoriler (${favoriler.length})` }
        ];

        kapsayici.innerHTML = butonlar.map((b) => `
            <button type="button" class="filter-pill ${aktifFiltre === b.id ? 'active' : ''}" onclick="filtreSec('${b.id}')">
                ${b.etiket}
            </button>
        `).join('');
    }

    window.kategoriFiltrele = function (katId) {
        aktifFiltre = katId;
        filtreleriCiz();
        katalogCiz();
        document.getElementById('cicekler').scrollIntoView({ behavior: 'smooth' });
    };

    window.filtreSec = function (filtreId) {
        aktifFiltre = filtreId;
        filtreleriCiz();
        katalogCiz();
    };

    window.favorileriGoster = function () {
        aktifFiltre = 'favoriler';
        filtreleriCiz();
        katalogCiz();
        document.getElementById('cicekler').scrollIntoView({ behavior: 'smooth' });
    };

    // Ürün Kataloğunu Çiz
    function katalogCiz() {
        const grid = document.getElementById('catalog-grid');
        let liste = tumUrunler();

        if (aktifFiltre === 'favoriler') {
            liste = liste.filter((u) => favoriler.includes(u.id));
        } else if (aktifFiltre !== 'tumu') {
            liste = liste.filter((u) => u.kategori === aktifFiltre);
        }

        if (aramaMetni.trim()) {
            const q = aramaMetni.trim().toLocaleLowerCase('tr-TR');
            liste = liste.filter((u) =>
                u.ad.toLocaleLowerCase('tr-TR').includes(q) ||
                u.aciklama.toLocaleLowerCase('tr-TR').includes(q) ||
                kategoriAdiBul(u.kategori).toLocaleLowerCase('tr-TR').includes(q)
            );
        }

        if (siralama === 'fiyat-artan') {
            liste.sort((a, b) => a.fiyat - b.fiyat);
        } else if (siralama === 'fiyat-azalan') {
            liste.sort((a, b) => b.fiyat - a.fiyat);
        }

        if (liste.length === 0) {
            grid.innerHTML = `
                <div class="empty-catalog">
                    <h4>Aramanıza uygun çiçek bulunamadı</h4>
                    <p>Farklı bir kategori seçebilir veya arama kelimesini temizleyebilirsiniz.</p>
                </div>
            `;
            return;
        }

        grid.innerHTML = liste.map((u) => {
            const favMi = favoriler.includes(u.id);
            const boyut = boyutBilgisiBul(u.boyut);
            return `
                <article class="product-card">
                    <div class="product-img-box" onclick="urunModalAc('${u.id}')">
                        <img src="${u.resim}" alt="${htmlKacir(u.ad)}" loading="lazy">
                        ${u.rozet ? `<span class="product-badge">${htmlKacir(u.rozet)}</span>` : ''}
                        <button type="button" class="fav-btn ${favMi ? 'active' : ''}" onclick="event.stopPropagation(); favoriDegistir('${u.id}')" aria-label="Favorilere ekle">
                            ${favMi ? '♥' : '♡'}
                        </button>
                        ${u.ozel ? `<button type="button" class="delete-custom-btn" onclick="event.stopPropagation(); ozelUrunSil('${u.id}')">Sil</button>` : ''}
                    </div>
                    <div class="product-info">
                        <div class="product-meta-row">
                            <span class="product-cat-label">${htmlKacir(kategoriAdiBul(u.kategori))}</span>
                            <span class="size-pill size-${u.boyut || 'orta'}">${boyut.etiket} • +${boyut.ucret} TL teslimat</span>
                        </div>
                        <h3 onclick="urunModalAc('${u.id}')">${htmlKacir(u.ad)}</h3>
                        <p class="product-desc">${htmlKacir(u.aciklama)}</p>
                        <div class="price-row">
                            <span class="price-current">${tlFormat(u.fiyat)}</span>
                            ${u.eskiFiyat ? `<span class="price-old">${tlFormat(u.eskiFiyat)}</span>` : ''}
                        </div>
                        <button type="button" class="add-to-cart-btn" onclick="sepeteEkle('${u.id}')">Sepete Ekle</button>
                    </div>
                </article>
            `;
        }).join('');
    }

    // Favoriler
    window.favoriDegistir = function (urunId) {
        const idx = favoriler.indexOf(urunId);
        if (idx >= 0) {
            favoriler.splice(idx, 1);
            toastGoster('Favorilerden çıkarıldı.');
        } else {
            favoriler.push(urunId);
            toastGoster('Favorilerinize eklendi! ♥');
        }
        guvenliYaz(KEYS.FAVS, favoriler);
        document.getElementById('favori-sayisi').textContent = favoriler.length;
        filtreleriCiz();
        katalogCiz();
    };

    // Quick View Modal
    window.urunModalAc = function (urunId) {
        const urun = tumUrunler().find((u) => u.id === urunId);
        if (!urun) return;

        const boyut = boyutBilgisiBul(urun.boyut);
        document.getElementById('qv-img').src = urun.resim;
        document.getElementById('qv-img').alt = urun.ad;
        document.getElementById('qv-cat').textContent = `${kategoriAdiBul(urun.kategori)} • ${boyut.etiket}`;
        document.getElementById('qv-title').textContent = urun.ad;
        document.getElementById('qv-price').textContent = tlFormat(urun.fiyat);
        document.getElementById('qv-old-price').textContent = urun.eskiFiyat ? tlFormat(urun.eskiFiyat) : '';
        document.getElementById('qv-desc').textContent = urun.aciklama;
        const qvDelivery = document.getElementById('qv-delivery');
        if (qvDelivery) {
            qvDelivery.textContent = `🚚 ${boyut.etiket} özel çiçek teslimatı: ${tlFormat(boyut.ucret)}`;
        }

        const btn = document.getElementById('qv-add-btn');
        btn.onclick = () => {
            sepeteEkle(urun.id);
            urunModalKapat();
        };

        document.getElementById('urun-modal').classList.remove('hidden');
    };

    window.urunModalKapat = function () {
        document.getElementById('urun-modal').classList.add('hidden');
    };

    // Kendi Fotoğrafını Ekleme (Önizleme)
    window.ozelUrunModalAc = function () {
        document.getElementById('ozel-urun-modal').classList.remove('hidden');
    };

    window.ozelUrunModalKapat = function () {
        document.getElementById('ozel-urun-modal').classList.add('hidden');
    };

    window.ozelUrunSil = function (urunId) {
        ozelUrunler = ozelUrunler.filter((u) => u.id !== urunId);
        guvenliYaz(KEYS.CUSTOM_PRODUCTS, ozelUrunler);
        kategorileriCiz();
        katalogCiz();
        toastGoster('Özel fotoğraf kaldırıldı.');
    };

    document.getElementById('ozel-dosya').addEventListener('change', (e) => {
        const dosya = e.target.files[0];
        document.getElementById('ozel-dosya-adi').textContent = dosya ? dosya.name : 'JPG, PNG veya WEBP';
    });

    document.getElementById('ozel-urun-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const dosya = document.getElementById('ozel-dosya').files[0];
        if (!dosya) return;

        const okuyucu = new FileReader();
        okuyucu.onload = (ev) => {
            const kategori = document.getElementById('ozel-kategori').value;
            const ad = document.getElementById('ozel-ad').value.trim();
            const fiyat = Number(document.getElementById('ozel-fiyat').value) || 650;
            const aciklama = document.getElementById('ozel-aciklama').value.trim() ||
                'Flower Hours özel taze çiçek aranjmanı.';

            ozelUrunler.unshift({
                id: 'ozel-' + Date.now(),
                kategori,
                ad,
                fiyat,
                eskiFiyat: null,
                rozet: 'Yeni Eklendi',
                resim: ev.target.result,
                aciklama,
                ozel: true
            });

            guvenliYaz(KEYS.CUSTOM_PRODUCTS, ozelUrunler);
            aktifFiltre = kategori;
            kategorileriCiz();
            filtreleriCiz();
            katalogCiz();
            ozelUrunModalKapat();
            e.target.reset();
            document.getElementById('ozel-dosya-adi').textContent = 'JPG, PNG veya WEBP';
            toastGoster(ad + ' kategoriye eklendi! 🌸');
        };
        okuyucu.readAsDataURL(dosya);
    });

    // Sepet İşlemleri (Boyuta Göre Teslimat Ücreti)
    function sepetOzetHesapla() {
        const tum = tumUrunler();
        let araToplam = 0;
        let toplamAdet = 0;
        let enYuksekKargo = 0;
        let kargoEtiket = '';

        sepet.forEach((item) => {
            const katalogUrunu = tum.find((u) => u.id === item.id);
            const boyutKey = item.boyut || (katalogUrunu && katalogUrunu.boyut) || 'orta';
            const boyutBilgi = boyutBilgisiBul(boyutKey);
            araToplam += item.fiyat * item.adet;
            toplamAdet += item.adet;
            if (boyutBilgi.ucret > enYuksekKargo) {
                enYuksekKargo = boyutBilgi.ucret;
                kargoEtiket = boyutBilgi.etiket;
            }
        });

        const kargo = sepet.length === 0 ? 0 : enYuksekKargo;
        const genelToplam = araToplam + kargo;
        return { araToplam, kargo, kargoEtiket, genelToplam, toplamAdet };
    }

    window.sepeteEkle = function (urunId) {
        const urun = tumUrunler().find((u) => u.id === urunId);
        if (!urun) return;

        const mevcut = sepet.find((s) => s.id === urun.id);
        if (mevcut) {
            mevcut.adet++;
        } else {
            sepet.push({
                id: urun.id,
                ad: urun.ad,
                fiyat: urun.fiyat,
                boyut: urun.boyut || 'orta',
                resim: urun.resim,
                ozel: Boolean(urun.ozel),
                adet: 1
            });
        }

        guvenliYaz(KEYS.CART, sepet);
        sepetiCiz();
        toastGoster(urun.ad + ' sepete eklendi!');
    };

    window.adetDegistir = function (index, fark) {
        if (!sepet[index]) return;
        sepet[index].adet += fark;
        if (sepet[index].adet <= 0) {
            sepet.splice(index, 1);
        }
        guvenliYaz(KEYS.CART, sepet);
        sepetiCiz();
    };

    window.sepettenCikar = function (index) {
        sepet.splice(index, 1);
        guvenliYaz(KEYS.CART, sepet);
        sepetiCiz();
    };

    function sepetiCiz() {
        const ozet = sepetOzetHesapla();
        document.getElementById('sepet-sayisi').textContent = ozet.toplamAdet;
        document.getElementById('sepet-ara-toplam').textContent = tlFormat(ozet.araToplam);
        document.getElementById('sepet-kargo').textContent =
            ozet.kargo === 0 ? 'Boyuta göre (150–400 TL)' : `${tlFormat(ozet.kargo)} (${ozet.kargoEtiket})`;
        document.getElementById('sepet-toplam').textContent = tlFormat(ozet.genelToplam);

        const kargoMetni = document.getElementById('kargo-durum-metni');
        if (sepet.length === 0) {
            kargoMetni.textContent = '🚚 Boyuta göre teslimat: Küçük 150 TL • Orta 250 TL • Büyük 400 TL';
        } else {
            kargoMetni.textContent = `🚚 Sepet teslimat sınıfı: ${ozet.kargoEtiket} (${tlFormat(ozet.kargo)}) — tek kurye ücreti`;
        }

        const listeEl = document.getElementById('sepet-listesi');
        const odemeBtn = document.getElementById('odemeye-gec-btn');
        odemeBtn.disabled = sepet.length === 0;

        if (sepet.length === 0) {
            listeEl.innerHTML = '<p class="empty-cart">Sepetiniz şu an boş.<br>Canlı çiçeklerimizden ekleyerek başlayın!</p>';
            return;
        }

        listeEl.innerHTML = sepet.map((item, idx) => `
            <div class="cart-item">
                <img src="${item.resim}" alt="${htmlKacir(item.ad)}">
                <div class="cart-item-info">
                    <strong>${htmlKacir(item.ad)}</strong>
                    <small>${tlFormat(item.fiyat * item.adet)}</small>
                    <div class="qty-controls">
                        <button type="button" class="qty-btn" onclick="adetDegistir(${idx}, -1)">−</button>
                        <span>${item.adet}</span>
                        <button type="button" class="qty-btn" onclick="adetDegistir(${idx}, 1)">+</button>
                    </div>
                </div>
                <button type="button" class="remove-item-btn" onclick="sepettenCikar(${idx})" aria-label="Sil">&times;</button>
            </div>
        `).join('');
    }

    window.sepetGoster = function () {
        document.getElementById('sepet-overlay').classList.remove('hidden');
        document.getElementById('sepet-panel').classList.add('open');
    };

    window.sepetKapat = function () {
        document.getElementById('sepet-overlay').classList.add('hidden');
        document.getElementById('sepet-panel').classList.remove('open');
    };

    // Online Ödeme Modalı (iyzico & Stripe)
    window.odemeModalAc = function () {
        if (sepet.length === 0) {
            toastGoster('Ödeme için sepetinize çiçek eklemelisiniz.', true);
            return;
        }

        sepetKapat();
        const ozet = sepetOzetHesapla();
        const bugun = new Date().toISOString().split('T')[0];
        const tarihInput = document.getElementById('teslimat-tarih');
        tarihInput.min = bugun;
        if (!tarihInput.value) tarihInput.value = bugun;

        document.getElementById('odeme-ozet').innerHTML = `
            <strong>Sipariş Özeti (${ozet.toplamAdet} ürün)</strong>
            <div style="margin-top:6px; display:flex; justify-content:space-between; flex-wrap:wrap; gap:6px;">
                <span>Ara Toplam: ${tlFormat(ozet.araToplam)} • Teslimat (${ozet.kargoEtiket}): ${tlFormat(ozet.kargo)}</span>
                <strong style="color:var(--magenta);">${tlFormat(ozet.genelToplam)}</strong>
            </div>
        `;

        const bilgiKutusu = document.getElementById('odeme-bilgi-kutusu');
        bilgiKutusu.classList.add('hidden');
        bilgiKutusu.innerHTML = '';

        document.getElementById('odeme-modal').classList.remove('hidden');
    };

    window.odemeModalKapat = function () {
        document.getElementById('odeme-modal').classList.add('hidden');
    };

    // Sağlayıcı kart vurgusu
    document.querySelectorAll('input[name="odeme-saglayici"]').forEach((radio) => {
        radio.addEventListener('change', () => {
            document.getElementById('opt-iyzico').classList.toggle('active', radio.value === 'iyzico' && radio.checked);
            document.getElementById('opt-stripe').classList.toggle('active', radio.value === 'stripe' && radio.checked);
        });
    });

    function demoBilgiGoster(sebep, saglayici) {
        const bilgiKutusu = document.getElementById('odeme-bilgi-kutusu');
        const saglayiciAd = saglayici === 'stripe' ? 'Stripe' : 'iyzico';
        const envOrnek = saglayici === 'stripe'
            ? '<code>STRIPE_SECRET_KEY</code>'
            : '<code>IYZICO_API_KEY</code> ve <code>IYZICO_SECRET_KEY</code>';

        bilgiKutusu.innerHTML = `
            <strong>Canlı ${saglayiciAd} Anahtarı Henüz Bağlı Değil</strong><br>
            ${sebep}<br>
            Siteyi Vercel'de yayınlayıp ${envOrnek} bilgisini eklediğiniz anda gerçek kart ödemesi otomatik açılır. Şimdilik sipariş akışını test etmek için aşağıdaki butonu kullanabilirsiniz:
            <div>
                <button type="button" class="demo-btn" onclick="demoSiparisOlustur()">✓ Test Siparişi Oluştur (Demo)</button>
            </div>
        `;
        bilgiKutusu.classList.remove('hidden');
    }

    document.getElementById('odeme-form').addEventListener('submit', async (e) => {
        e.preventDefault();

        const saglayici = document.querySelector('input[name="odeme-saglayici"]:checked').value;
        const gonderBtn = document.getElementById('odeme-gonder-btn');
        const customer = {
            adSoyad: document.getElementById('musteri-ad').value.trim(),
            telefon: document.getElementById('musteri-telefon').value.trim(),
            email: document.getElementById('musteri-email').value.trim(),
            sehir: document.getElementById('musteri-sehir').value.trim(),
            adres: document.getElementById('musteri-adres').value.trim(),
            teslimatTarihi: document.getElementById('teslimat-tarih').value,
            teslimatSaati: document.getElementById('teslimat-saat').value,
            not: document.getElementById('cicek-notu').value.trim()
        };

        sonSiparisVerisi = { customer, saglayici, ozet: sepetOzetHesapla() };

        // Doğrudan bilgisayardan file:// olarak açıldıysa API sunucusu yoktur
        if (window.location.protocol === 'file:') {
            demoBilgiGoster('Site şu an bilgisayarınızdan dosya olarak (file://) açılmış.', saglayici);
            return;
        }

        const endpoint = saglayici === 'stripe' ? '/api/checkout' : '/api/iyzico';
        const eskiYazi = gonderBtn.textContent;
        gonderBtn.disabled = true;
        gonderBtn.textContent = 'Güvenli ödeme sayfasına bağlanılıyor...';

        try {
            const res = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    items: sepet.map((s) => ({
                        id: s.id,
                        ad: s.ad,
                        fiyat: s.fiyat,
                        adet: s.adet,
                        ozel: s.ozel
                    })),
                    customer
                })
            });

            const data = await res.json();

            if (res.ok && data.url) {
                window.location.href = data.url;
                return;
            }

            if (data.configured === false) {
                demoBilgiGoster(data.error || 'Ödeme anahtarları henüz tanımlanmamış.', saglayici);
            } else {
                toastGoster(data.error || 'Ödeme başlatılamadı.', true);
            }
        } catch (err) {
            demoBilgiGoster('Ödeme sunucusuna erişilemedi (henüz Vercel üzerinde yayınlanmamış olabilir).', saglayici);
        } finally {
            gonderBtn.disabled = false;
            gonderBtn.textContent = eskiYazi;
        }
    });

    window.demoSiparisOlustur = function () {
        const siparisNo = 'FH-' + Math.floor(100000 + Math.random() * 900000);
        const ad = (sonSiparisVerisi && sonSiparisVerisi.customer.adSoyad) || 'Değerli Müşterimiz';
        const toplam = sonSiparisVerisi ? tlFormat(sonSiparisVerisi.ozet.genelToplam) : '';

        sepet = [];
        guvenliYaz(KEYS.CART, sepet);
        sepetiCiz();
        odemeModalKapat();

        document.getElementById('basari-mesaji').textContent =
            `Teşekkürler ${ad}! ${toplam} tutarındaki test siparişiniz oluşturuldu. Çiçekleriniz özenle hazırlanıyor.`;
        document.getElementById('basari-siparis-no').textContent = 'Sipariş No: #' + siparisNo;
        document.getElementById('basari-modal').classList.remove('hidden');
    };

    window.basariModalKapat = function () {
        document.getElementById('basari-modal').classList.add('hidden');
    };

    window.odemeBandiniKapat = function () {
        document.getElementById('payment-banner').classList.add('hidden');
    };

    // Ödeme dönüşü URL kontrolü (?odeme=basarili / ?odeme=iptal)
    function odemeDonusKontrol() {
        const params = new URLSearchParams(window.location.search);
        const durum = params.get('odeme');
        if (!durum) return;

        const banner = document.getElementById('payment-banner');
        const text = document.getElementById('payment-banner-text');

        if (durum === 'basarili') {
            sepet = [];
            guvenliYaz(KEYS.CART, sepet);
            sepetiCiz();
            const siparisNo = params.get('siparis') || ('FH-' + Date.now().toString().slice(-6));
            document.getElementById('basari-mesaji').textContent =
                'Online kart ödemeniz başarıyla onaylandı! Çiçekleriniz seçtiğiniz tarih ve saatte teslim edilecek.';
            document.getElementById('basari-siparis-no').textContent = 'Sipariş No: #' + siparisNo;
            document.getElementById('basari-modal').classList.remove('hidden');
        } else {
            banner.classList.remove('hidden');
            banner.classList.add('error');
            text.textContent = durum === 'iptal'
                ? 'Ödeme işlemi iptal edildi. Sepetiniz korundu, istediğiniz zaman tekrar deneyebilirsiniz.'
                : 'Ödeme doğrulaması tamamlanamadı. Lütfen kart bilgilerinizi kontrol edip tekrar deneyin.';
        }

        window.history.replaceState({}, document.title, window.location.pathname);
    }

    // Arama & Sıralama dinleyicileri
    document.getElementById('arama-input').addEventListener('input', (e) => {
        aramaMetni = e.target.value;
        katalogCiz();
    });

    document.getElementById('siralama-select').addEventListener('change', (e) => {
        siralama = e.target.value;
        katalogCiz();
    });

    // Yasal Sözleşme Modalları (iyzico Onayı İçin)
    const YASAL_METINLER = {
        mesafeli: {
            baslik: 'Mesafeli Satış Sözleşmesi',
            icerik: `
                <p><strong>Satıcı:</strong> Flower Hours — İletişim: 0506 111 47 21 • E-posta: cicekevi86@gmail.com</p>
                <p><strong>Konu:</strong> İşbu sözleşme, alıcının Flower Hours internet sitesinden elektronik ortamda siparişini verdiği canlı saksı çiçekleri ve bitkilerin satışı ve teslimine ilişkin tarafların hak ve yükümlülüklerini düzenler.</p>
                <p><strong>Teslimat:</strong> Siparişler, alıcının seçtiği tarih ve saat aralığında özel çiçek kuryesi ile teslim edilir. Teslimat ücreti çiçeğin boyutuna göre (Küçük Boy: 150 TL, Orta Boy: 250 TL, Büyük Boy: 400 TL) belirlenir; sepette birden fazla ürün bulunması halinde en büyük ürünün teslimat ücreti tek sefer tahsil edilir.</p>
                <p><strong>Ödeme:</strong> Ödemeler 256-bit SSL ve 3D Secure korumalı iyzico / Stripe altyapısı üzerinden güvenli şekilde gerçekleştirilir.</p>
            `
        },
        iade: {
            baslik: 'Teslimat, İptal ve İade Koşulları',
            icerik: `
                <p><strong>İptal Koşulları:</strong> Siparişiniz teslimat aracına verilmeden önce <strong>0506 111 47 21</strong> numarasından veya <strong>cicekevi86@gmail.com</strong> adresinden bizimle iletişime geçerek ücretsiz iptal veya teslimat saati değişikliği yapabilirsiniz.</p>
                <p><strong>Canlı Çiçek İade Koşulları:</strong> 6502 sayılı Tüketicinin Korunması Hakkında Kanun gereği çabuk bozulabilen canlı çiçek ve bitkilerde cayma hakkı teslimat sonrası sınırlıdır. Ancak ürün teslimat sırasında hasarlı, kırık veya siparişten farklı ulaştıysa, teslimat anında fotoğraf paylaşarak <strong>ücretsiz değişim veya tam ücret iadesi</strong> talep edebilirsiniz.</p>
                <p><strong>İade Süresi:</strong> Onaylanan iadeler ödeme yapılan karta 3–7 iş günü içinde yansıtılır.</p>
            `
        },
        kvkk: {
            baslik: 'KVKK Aydınlatma ve Gizlilik Politikası',
            icerik: `
                <p><strong>Veri Sorumlusu:</strong> Flower Hours (cicekevi86@gmail.com • 0506 111 47 21)</p>
                <p><strong>İşlenen Veriler:</strong> Sipariş ve teslimat süreçlerinin yürütülmesi amacıyla ad-soyad, telefon, e-posta, teslimat adresi ve isteğe bağlı çiçek notu bilgileriniz 6698 sayılı KVKK kapsamında işlenmektedir.</p>
                <p><strong>Ödeme Güvenliği:</strong> Kredi ve banka kartı bilgileriniz Flower Hours sunucularında kesinlikle kaydedilmez; doğrudan PCI-DSS Level 1 sertifikalı iyzico / Stripe ödeme sayfaları üzerinden işlenir.</p>
                <p><strong>Haklarınız:</strong> KVKK m.11 kapsamındaki taleplerinizi cicekevi86@gmail.com adresine iletebilirsiniz.</p>
            `
        }
    };

    window.yasalModalAc = function (tip) {
        const veri = YASAL_METINLER[tip];
        if (!veri) return;
        document.getElementById('yasal-baslik').textContent = veri.baslik;
        document.getElementById('yasal-icerik').innerHTML = veri.icerik;
        document.getElementById('yasal-modal').classList.remove('hidden');
    };

    window.yasalModalKapat = function () {
        document.getElementById('yasal-modal').classList.add('hidden');
    };

    // ESC ile açık modalları kapat
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            sepetKapat();
            urunModalKapat();
            ozelUrunModalKapat();
            odemeModalKapat();
            basariModalKapat();
            yasalModalKapat();
        }
    });

    // Başlat
    document.getElementById('favori-sayisi').textContent = favoriler.length;
    kategorileriCiz();
    filtreleriCiz();
    katalogCiz();
    sepetiCiz();
    odemeDonusKontrol();
})();
