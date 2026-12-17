# Flower Hours — Yayınlama ve Ödeme Kurulum Rehberi

Bu proje **ek paket kurulumu gerektirmeden** doğrudan **Vercel** üzerinde ücretsiz yayınlanmaya ve **iyzico / Stripe** ile gerçek kart ödemesi almaya hazır şekilde tasarlandı.

---

## 1. Kendi Çiçek Fotoğraflarınızı Nasıl Değiştirirsiniz?

1. Kendi fotoğraflarınızı `resimler/` klasörünün içine kopyalayın.
2. İki kolay yolunuz var:
   - **En kolay yol:** Fotoğraflarınıza aynı dosya adını verip eskilerinin üzerine yazın:
     - `resimler/hero-cicek.jpg` (Ana ekran blurlu arka plan)
     - `resimler/orkide-mor.jpg`, `resimler/orkide-fusya.jpg`
     - `resimler/zambak-mercan.jpg`, `resimler/zambak-pembe.jpg`
     - `resimler/ev-antoryum.jpg`, `resimler/ev-monstera.jpg`
     - `resimler/bahce-ortanca.jpg`, `resimler/bahce-aycicegi.jpg`
   - **Yeni ürün eklemek için:** `products.js` dosyasını açıp yeni ürün ekleyin ve sunucu tarafı ödeme fiyat doğrulaması için `api/_catalog.js` dosyasına da aynı ürünün `id` ve `fiyat` bilgisini yazın.

---

## 2. Siteyi İnternette Yayınlama (Vercel — Ücretsiz)

Siteyi herkese açık bir linke (`https://flower-hours.vercel.app` gibi) taşımak için:

1. [vercel.com](https://vercel.com) adresinden ücretsiz hesap açın (veya sohbetin altındaki **Vercel** eklentisini ekleyin).
2. Bu klasörü (`çiçek evi`) bir GitHub deposuna yükleyip Vercel'de **Add New → Project** seçerek bağlayın.
3. Framework Preset olarak **Other** seçili kalsın ve **Deploy** butonuna basın.
4. Yaklaşık 20 saniye içinde siteniz canlıya çıkar!

---

## 3. Gerçek Online Kartla Ödeme Açma (iyzico veya Stripe)

Vercel panelinde projenize girin → **Settings → Environment Variables** sekmesinden kullanmak istediğiniz ödeme sisteminin anahtarlarını ekleyin ve **Redeploy** yapın:

### Seçenek A: iyzico (Türkiye Kartları & Taksit)
[iyzico.com](https://www.iyzico.com) mağaza panelinizden (veya test için [sandbox-merchant.iyzipay.com](https://sandbox-merchant.iyzipay.com)) anahtarları alın:
- `IYZICO_API_KEY` = iyzico API anahtarınız
- `IYZICO_SECRET_KEY` = iyzico güvenlik anahtarınız
- `IYZICO_BASE_URL` = Test için `https://sandbox-api.iyzipay.com`, gerçek satış için `https://api.iyzipay.com`

### Seçenek B: Stripe (Visa / Mastercard / Apple Pay)
[dashboard.stripe.com/apikeys](https://dashboard.stripe.com/apikeys) adresinden gizli anahtarınızı alın:
- `STRIPE_SECRET_KEY` = `sk_test_...` (test için) veya `sk_live_...` (gerçek satış için)

> **Not:** Bu anahtarları asla `index.html` veya `app.js` içine yazmayın; sadece Vercel Environment Variables bölümüne ekleyin. `api/checkout.js` ve `api/iyzico.js` dosyaları anahtarları sunucu tarafında güvenle kullanır.
