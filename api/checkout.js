// Vercel Serverless Function: Stripe Checkout Oturumu Oluşturma (Ek paket gerektirmez)
const { hesaplaSepet } = require('./_catalog');

module.exports = async (req, res) => {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');

    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Sadece POST isteği kabul edilir.' });
    }

    const stripeKey = process.env.STRIPE_SECRET_KEY;
    if (!stripeKey) {
        return res.status(503).json({
            configured: false,
            provider: 'stripe',
            error: 'STRIPE_SECRET_KEY henüz Vercel ortam değişkenlerine tanımlanmamış.'
        });
    }

    try {
        const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
        const { items, customer } = body;
        const ozet = hesaplaSepet(items);

        if (ozet.hata) {
            return res.status(400).json({ error: ozet.hata });
        }

        const proto = req.headers['x-forwarded-proto'] || 'https';
        const host = req.headers['x-forwarded-host'] || req.headers.host;
        const baseUrl = (process.env.SITE_URL || `${proto}://${host}`).replace(/\/$/, '');

        const params = new URLSearchParams();
        params.append('mode', 'payment');
        params.append('success_url', `${baseUrl}/?odeme=basarili&saglayici=stripe&session_id={CHECKOUT_SESSION_ID}`);
        params.append('cancel_url', `${baseUrl}/?odeme=iptal&saglayici=stripe`);
        params.append('locale', 'tr');

        if (customer && customer.email) {
            params.append('customer_email', customer.email);
        }

        // Sipariş detaylarını Stripe metadata alanına kaydet
        if (customer) {
            params.append('metadata[alici_ad]', String(customer.adSoyad || '').slice(0, 100));
            params.append('metadata[telefon]', String(customer.telefon || '').slice(0, 40));
            params.append('metadata[adres]', String(customer.adres || '').slice(0, 200));
            params.append('metadata[teslimat_tarihi]', String(customer.teslimatTarihi || '').slice(0, 40));
            params.append('metadata[teslimat_saati]', String(customer.teslimatSaati || '').slice(0, 40));
            params.append('metadata[cicek_notu]', String(customer.not || '').slice(0, 250));
        }

        let lineIndex = 0;
        for (const urun of ozet.urunler) {
            params.append(`line_items[${lineIndex}][price_data][currency]`, 'try');
            params.append(`line_items[${lineIndex}][price_data][product_data][name]`, urun.ad);
            params.append(`line_items[${lineIndex}][price_data][unit_amount]`, String(urun.fiyat * 100));
            params.append(`line_items[${lineIndex}][quantity]`, String(urun.adet));
            lineIndex++;
        }

        if (ozet.kargo > 0) {
            params.append(`line_items[${lineIndex}][price_data][currency]`, 'try');
            params.append(`line_items[${lineIndex}][price_data][product_data][name]`, `Özel Çiçek Teslimatı (${ozet.kargoEtiket || 'Standart'})`);
            params.append(`line_items[${lineIndex}][price_data][unit_amount]`, String(ozet.kargo * 100));
            params.append(`line_items[${lineIndex}][quantity]`, '1');
        }

        const stripeRes = await fetch('https://api.stripe.com/v1/checkout/sessions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${stripeKey}`,
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: params.toString()
        });

        const stripeData = await stripeRes.json();

        if (!stripeRes.ok || !stripeData.url) {
            return res.status(400).json({
                error: (stripeData.error && stripeData.error.message) || 'Stripe ödeme oturumu başlatılamadı.'
            });
        }

        return res.status(200).json({
            configured: true,
            provider: 'stripe',
            url: stripeData.url,
            sessionId: stripeData.id
        });
    } catch (err) {
        return res.status(500).json({ error: 'Ödeme başlatılırken sunucu hatası oluştu: ' + err.message });
    }
};
