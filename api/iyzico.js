// Vercel Serverless Function: iyzico Checkout Form Başlatma (IYZWSv2 HMAC-SHA256, ek paket gerektirmez)
const crypto = require('crypto');
const { hesaplaSepet } = require('./_catalog');

function iyzicoAuthHeader(apiKey, secretKey, uriPath, requestBodyString) {
    const randomKey = Date.now().toString() + Math.floor(Math.random() * 100000);
    const payload = randomKey + uriPath + requestBodyString;
    const signature = crypto
        .createHmac('sha256', secretKey)
        .update(payload)
        .digest('hex');

    const authString = `apiKey:${apiKey}&randomKey:${randomKey}&signature:${signature}`;
    return 'IYZWSv2 ' + Buffer.from(authString, 'utf8').toString('base64');
}

module.exports = async (req, res) => {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');

    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Sadece POST isteği kabul edilir.' });
    }

    const apiKey = process.env.IYZICO_API_KEY;
    const secretKey = process.env.IYZICO_SECRET_KEY;
    const iyzicoBaseUrl = (process.env.IYZICO_BASE_URL || 'https://sandbox-api.iyzipay.com').replace(/\/$/, '');

    if (!apiKey || !secretKey) {
        return res.status(503).json({
            configured: false,
            provider: 'iyzico',
            error: 'IYZICO_API_KEY ve IYZICO_SECRET_KEY henüz Vercel ortam değişkenlerine tanımlanmamış.'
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

        const adParcalari = String((customer && customer.adSoyad) || 'Flower Hours Musteri').trim().split(/\s+/);
        const ad = adParcalari[0] || 'Musteri';
        const soyad = adParcalari.slice(1).join(' ') || 'Musteri';
        const sehir = (customer && customer.sehir) || 'Istanbul';
        const adres = (customer && customer.adres) || 'Teslimat Adresi';
        const telefon = (customer && customer.telefon) || '+905000000000';
        const email = (customer && customer.email) || 'musteri@flowerhours.com';
        const ip = (req.headers['x-forwarded-for'] || '127.0.0.1').split(',')[0].trim();

        const basketItems = ozet.urunler.map((u, i) => ({
            id: `${u.id}-${i + 1}`,
            name: u.ad,
            category1: u.kategori || 'Cicek',
            itemType: 'PHYSICAL',
            price: (u.fiyat * u.adet).toFixed(2)
        }));

        if (ozet.kargo > 0) {
            basketItems.push({
                id: 'kargo-teslimat',
                name: `Özel Çiçek Teslimatı (${ozet.kargoEtiket || 'Standart'})`,
                category1: 'Teslimat',
                itemType: 'PHYSICAL',
                price: ozet.kargo.toFixed(2)
            });
        }

        const teslimatDetay = [
            adres,
            customer && customer.teslimatTarihi ? `Teslimat: ${customer.teslimatTarihi} ${customer.teslimatSaati || ''}`.trim() : '',
            customer && customer.not ? `Çiçek Notu: ${customer.not}` : ''
        ].filter(Boolean).join(' | ').slice(0, 400);

        const siparisNo = 'FH-' + Date.now();
        const requestPayload = {
            locale: 'tr',
            conversationId: siparisNo,
            price: ozet.genelToplam.toFixed(2),
            paidPrice: ozet.genelToplam.toFixed(2),
            currency: 'TRY',
            basketId: siparisNo,
            paymentGroup: 'PRODUCT',
            callbackUrl: `${baseUrl}/api/iyzico-callback`,
            enabledInstallments: [1, 2, 3, 6],
            buyer: {
                id: 'BY-' + Date.now(),
                name: ad,
                surname: soyad,
                gsmNumber: telefon,
                email: email,
                identityNumber: '11111111111',
                registrationAddress: adres,
                ip: ip,
                city: sehir,
                country: 'Turkey'
            },
            shippingAddress: {
                contactName: `${ad} ${soyad}`,
                city: sehir,
                country: 'Turkey',
                address: teslimatDetay
            },
            billingAddress: {
                contactName: `${ad} ${soyad}`,
                city: sehir,
                country: 'Turkey',
                address: adres
            },
            basketItems
        };

        const uriPath = '/payment/iyzipos/checkoutform/initialize/auth/ecom';
        const bodyString = JSON.stringify(requestPayload);
        const auth = iyzicoAuthHeader(apiKey, secretKey, uriPath, bodyString);

        const iyziRes = await fetch(iyzicoBaseUrl + uriPath, {
            method: 'POST',
            headers: {
                'Authorization': auth,
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: bodyString
        });

        const iyziData = await iyziRes.json();

        if (iyziData.status !== 'success' || !iyziData.paymentPageUrl) {
            return res.status(400).json({
                error: iyziData.errorMessage || 'iyzico ödeme formu başlatılamadı.'
            });
        }

        return res.status(200).json({
            configured: true,
            provider: 'iyzico',
            url: iyziData.paymentPageUrl,
            token: iyziData.token
        });
    } catch (err) {
        return res.status(500).json({ error: 'iyzico bağlantısında hata oluştu: ' + err.message });
    }
};
