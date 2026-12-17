# Flower Hours — Online Çiçek Butiği

Canlı saksı çiçekleri, orkide, zambak, ev ve bahçe bitkileri için tasarlanmış **Flower Hours** web sitesi.

## Özellikler
- 4 kategori (**Orkide**, **Zambak**, **Ev Çiçekleri**, **Bahçe Çiçekleri**) ve **42 canlı saksı çiçeği**
- Blurlu canlı çiçek açılış ekranı, canlı arama, fiyat sıralaması, favoriler ve sepet
- Tüm siparişlerde ücretsiz teslimat
- Telefon (`0506 111 47 21`), WhatsApp ve e-posta (`cicekevi86@gmail.com`) iletişim butonları
- Vercel üzerinde canlıya alındığında **iyzico** ve **Stripe** ile gerçek 3D Secure online kart ödemesi (`api/`)

## Yayınlama
- **GitHub Pages:** Depo ayarlarından **Settings → Pages → Branch: main / root** seçerek siteyi ücretsiz yayınlayabilirsiniz (statik vitrin + telefon/WhatsApp/e-posta).
- **GitHub + Vercel (Online Kart Ödeme İçin Önerilen):** Bu GitHub deposunu Vercel'e bağlayıp `IYZICO_API_KEY` / `IYZICO_SECRET_KEY` veya `STRIPE_SECRET_KEY` eklediğinizde canlı kart ödemesi de aktif olur. Detaylar için [YAYINLAMA-REHBERI.md](YAYINLAMA-REHBERI.md) dosyasına bakın.
