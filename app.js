// Flower Hours — Canlı Mağaza & Online Ödeme Mantığı
(function () {
    const CONFIG = window.FLOWER_HOURS_CONFIG;
    const CATEGORIES = window.FLOWER_HOURS_CATEGORIES;
    const PRODUCTS = window.FLOWER_HOURS_PRODUCTS;

    const KEYS = {
        CART: 'fh_cart_v2',
        FAVS: 'fh_favs_v2'
    };

    let aktifFiltre = 'tumu';
    let aramaMetni = '';
    let siralama = 'onerilen';
    let sepet = guvenliOku(KEYS.CART, []);
    let favoriler = guvenliOku(KEYS.FAVS, []);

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

    // Eski/kaldırılmış ürünleri sepetten temizle ve fiyatları katalogla eşitle
    function sepetiSenkronizeEt() {
        sepet = sepet
            .map((item) => {
                const guncel = PRODUCTS.find((p) => p.id === item.id);
                if (!guncel) return null;
                return {
                    id: guncel.id,
                    ad: guncel.ad,
                    fiyat: guncel.fiyat,
                    boyut: guncel.boyut || 'orta',
                    resim: guncel.resim,
                    adet: Math.max(1, parseInt(item.adet, 10) || 1)
                };
            })
            .filter(Boolean);
        guvenliYaz(KEYS.CART, sepet);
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
        grid.innerHTML = CATEGORIES.map((kat) => {
            const katUrunleri = PRODUCTS.filter((u) => u.kategori === kat.id);
            const kapak = katUrunleri[0] ? katUrunleri[0].resim : kat.kapakResim;
            return `
                <article class="category-card ${kat.tema}" onclick="kategoriFiltrele('${kat.id}')">
                    <div class="category-img-wrap">
                        <img src="${kapak}" alt="${htmlKacir(kat.ad)}" loading="lazy" decoding="async">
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
        let liste = [...PRODUCTS];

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
                        <img src="${u.resim}" alt="${htmlKacir(u.ad)}" loading="lazy" decoding="async">
                        ${u.rozet ? `<span class="product-badge">${htmlKacir(u.rozet)}</span>` : ''}
                        <button type="button" class="fav-btn ${favMi ? 'active' : ''}" onclick="event.stopPropagation(); favoriDegistir('${u.id}')" aria-label="Favorilere ekle">
                            ${favMi ? '♥' : '♡'}
                        </button>
                    </div>
                    <div class="product-info">
                        <div class="product-meta-row">
                            <span class="product-cat-label">${htmlKacir(kategoriAdiBul(u.kategori))}</span>
                            <span class="size-pill size-${u.boyut || 'orta'}">Teslimat: +${tlFormat(boyut.ucret)}</span>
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
        const urun = PRODUCTS.find((u) => u.id === urunId);
        if (!urun) return;

        const boyut = boyutBilgisiBul(urun.boyut);
        document.getElementById('qv-img').src = urun.resim;
        document.getElementById('qv-img').alt = urun.ad;
        document.getElementById('qv-cat').textContent = kategoriAdiBul(urun.kategori);
        document.getElementById('qv-title').textContent = urun.ad;
        document.getElementById('qv-price').textContent = tlFormat(urun.fiyat);
        document.getElementById('qv-old-price').textContent = urun.eskiFiyat ? tlFormat(urun.eskiFiyat) : '';
        document.getElementById('qv-desc').textContent = urun.aciklama;
        const qvDelivery = document.getElementById('qv-delivery');
        if (qvDelivery) {
            qvDelivery.textContent = `🚚 Özel araçlı çiçek teslimatı: ${tlFormat(boyut.ucret)}`;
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

    // Sepet İşlemleri (Boyuta Göre Teslimat Ücreti)
    function sepetOzetHesapla() {
        let araToplam = 0;
        let toplamAdet = 0;
        let enYuksekKargo = 0;
        let kargoEtiket = '';

        sepet.forEach((item) => {
            const katalogUrunu = PRODUCTS.find((u) => u.id === item.id);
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
        const urun = PRODUCTS.find((u) => u.id === urunId);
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

        const kargoSatiri = document.getElementById('sepet-kargo-satiri');
        if (sepet.length === 0) {
            kargoSatiri.classList.add('hidden');
            document.getElementById('sepet-kargo').textContent = '0 TL';
        } else {
            kargoSatiri.classList.remove('hidden');
            document.getElementById('sepet-kargo').textContent = tlFormat(ozet.kargo);
        }

        document.getElementById('sepet-toplam').textContent = tlFormat(ozet.genelToplam);

        const kargoMetni = document.getElementById('kargo-durum-metni');
        kargoMetni.textContent = '🚚 Tüm siparişlerde özel araçlı teslimat ücreti: 1.000 TL';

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

    // Yerel tarih formatı (UTC kayması olmadan YYYY-AA-GG)
    function yerelTarihStr(tarihObj) {
        const y = tarihObj.getFullYear();
        const m = String(tarihObj.getMonth() + 1).padStart(2, '0');
        const d = String(tarihObj.getDate()).padStart(2, '0');
        return `${y}-${m}-${d}`;
    }

    function teslimatTarihVeSaatGuncelle() {
        const simdi = new Date();
        const saat = simdi.getHours();
        const bugunStr = yerelTarihStr(simdi);

        const yarin = new Date(simdi);
        yarin.setDate(yarin.getDate() + 1);
        const yarinStr = yerelTarihStr(yarin);

        // Saat 21:00 ve sonrasında ertesi gün en erken teslimat tarihi olur
        const enErkenTarih = saat >= 21 ? yarinStr : bugunStr;
        const tarihInput = document.getElementById('teslimat-tarih');
        const saatSelect = document.getElementById('teslimat-saat');
        const notEl = document.getElementById('teslimat-tarih-notu');

        tarihInput.min = enErkenTarih;
        if (!tarihInput.value || tarihInput.value < enErkenTarih) {
            tarihInput.value = enErkenTarih;
        }

        const bugunSeciliMi = tarihInput.value === bugunStr;
        let ilkUygunDeger = null;

        Array.from(saatSelect.options).forEach((opt) => {
            const bitisSaat = parseInt(opt.dataset.end, 10) || 21;
            const gecmisMi = bugunSeciliMi && saat >= bitisSaat;
            opt.disabled = gecmisMi;
            if (!gecmisMi && !ilkUygunDeger) {
                ilkUygunDeger = opt.value;
            }
        });

        // Seçili saat geçmişte kaldıysa otomatik olarak en yakın uygun saate geç
        if (saatSelect.selectedOptions[0] && saatSelect.selectedOptions[0].disabled && ilkUygunDeger) {
            saatSelect.value = ilkUygunDeger;
        }

        if (notEl) {
            if (saat >= 21) {
                notEl.textContent = 'Saat 21:00 sonrası siparişlerde teslimat ertesi günden itibaren seçilebilir.';
            } else if (bugunSeciliMi) {
                notEl.textContent = 'Bugün için yalnızca yaklaşan uygun teslimat saatleri seçilebilir.';
            } else {
                notEl.textContent = 'Seçtiğiniz tarih için tüm teslimat saatleri uygundur.';
            }
        }
    }

    document.getElementById('teslimat-tarih').addEventListener('change', teslimatTarihVeSaatGuncelle);

    // Online Ödeme Modalı (iyzico)
    window.odemeModalAc = function () {
        if (sepet.length === 0) {
            toastGoster('Ödeme için sepetinize çiçek eklemelisiniz.', true);
            return;
        }

        sepetKapat();
        const ozet = sepetOzetHesapla();
        teslimatTarihVeSaatGuncelle();

        document.getElementById('odeme-ozet').innerHTML = `
            <strong>Sipariş Özeti (${ozet.toplamAdet} ürün)</strong>
            <div style="margin-top:6px; display:flex; justify-content:space-between; flex-wrap:wrap; gap:6px;">
                <span>Ara Toplam: ${tlFormat(ozet.araToplam)} • Teslimat: ${tlFormat(ozet.kargo)}</span>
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

    function whatsappSiparisLinki(customer, ozet) {
        const urunSatirlari = sepet.map((s) => `• ${s.ad} (${s.adet} adet) - ${tlFormat(s.fiyat * s.adet)}`).join('\n');
        const mesaj = [
            'Merhaba Flower Hours, yeni çiçek siparişi oluşturmak istiyorum:',
            '',
            urunSatirlari,
            `Teslimat: ${tlFormat(ozet.kargo)}`,
            `Toplam: ${tlFormat(ozet.genelToplam)}`,
            '',
            `Alıcı: ${customer.adSoyad}`,
            `Telefon: ${customer.telefon}`,
            `Adres: ${customer.adres}, ${customer.sehir}`,
            `Teslimat: ${customer.teslimatTarihi} (${customer.teslimatSaati})`,
            customer.not ? `Çiçek Notu: ${customer.not}` : ''
        ].filter(Boolean).join('\n');

        return 'https://wa.me/905061114721?text=' + encodeURIComponent(mesaj);
    }

    function odemeBeklemeBilgisiGoster(customer, saglayici) {
        const bilgiKutusu = document.getElementById('odeme-bilgi-kutusu');
        const saglayiciAd = saglayici === 'stripe' ? 'Stripe' : 'iyzico';
        const ozet = sepetOzetHesapla();
        const waUrl = whatsappSiparisLinki(customer, ozet);

        bilgiKutusu.innerHTML = `
            <strong>Online ${saglayiciAd} Sanal POS Aktivasyonu Bekleniyor</strong><br>
            Kartla online ödeme altyapımız şu an ${saglayiciAd} onay sürecindedir; bu nedenle şu an kartınızdan herhangi bir çekim yapılmaz. Siparişinizi hemen oluşturmak için aşağıdaki butonla sepetinizi doğrudan WhatsApp hattımıza iletebilirsiniz:
            <div style="margin-top:10px; display:flex; flex-wrap:wrap; gap:10px;">
                <a href="${waUrl}" target="_blank" rel="noopener" class="demo-btn" style="text-decoration:none; display:inline-block;">💬 WhatsApp ile Siparişi Gönder</a>
                <a href="tel:+905061114721" class="demo-btn" style="text-decoration:none; display:inline-block; background:var(--grad-primary);">📞 0506 111 47 21</a>
            </div>
        `;
        bilgiKutusu.classList.remove('hidden');
    }

    document.getElementById('odeme-form').addEventListener('submit', async (e) => {
        e.preventDefault();

        const sozlesmeOnay = document.getElementById('sozlesme-onay');
        if (!sozlesmeOnay || !sozlesmeOnay.checked) {
            toastGoster('Devam etmek için yasal sözleşmeleri onaylamalısınız.', true);
            return;
        }

        const tarihInput = document.getElementById('teslimat-tarih');
        teslimatTarihVeSaatGuncelle();
        if (tarihInput.value < tarihInput.min) {
            toastGoster('Geçmiş bir teslimat tarihi seçilemez.', true);
            return;
        }

        const saglayici = 'iyzico';
        const gonderBtn = document.getElementById('odeme-gonder-btn');
        const customer = {
            adSoyad: document.getElementById('musteri-ad').value.trim(),
            telefon: document.getElementById('musteri-telefon').value.trim(),
            email: document.getElementById('musteri-email').value.trim(),
            sehir: document.getElementById('musteri-sehir').value.trim(),
            adres: document.getElementById('musteri-adres').value.trim(),
            teslimatTarihi: tarihInput.value,
            teslimatSaati: document.getElementById('teslimat-saat').value,
            not: document.getElementById('cicek-notu').value.trim()
        };

        if (window.location.protocol === 'file:') {
            odemeBeklemeBilgisiGoster(customer, saglayici);
            return;
        }

        const endpoint = '/api/iyzico';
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
                        adet: s.adet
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
                odemeBeklemeBilgisiGoster(customer, saglayici);
            } else {
                toastGoster(data.error || 'Ödeme başlatılamadı. Lütfen bilgilerinizi kontrol edin.', true);
            }
        } catch (err) {
            odemeBeklemeBilgisiGoster(customer, saglayici);
        } finally {
            gonderBtn.disabled = false;
            gonderBtn.textContent = eskiYazi;
        }
    });

    window.basariModalKapat = function () {
        document.getElementById('basari-modal').classList.add('hidden');
    };

    window.odemeBandiniKapat = function () {
        document.getElementById('payment-banner').classList.add('hidden');
    };

    // Doğrulanmış ödeme dönüşü URL kontrolü (?odeme=basarili / ?odeme=iptal)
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

    // ESC ile açık modalları kapat
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            sepetKapat();
            urunModalKapat();
            odemeModalKapat();
            basariModalKapat();
        }
    });

    // Başlat
    sepetiSenkronizeEt();
    document.getElementById('favori-sayisi').textContent = favoriler.length;
    kategorileriCiz();
    filtreleriCiz();
    katalogCiz();
    sepetiCiz();
    odemeDonusKontrol();
})();
