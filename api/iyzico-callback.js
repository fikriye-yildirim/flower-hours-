// Vercel Serverless Function: iyzico Ödeme Dönüş (Callback) Doğrulaması
const crypto = require('crypto');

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
    const apiKey = process.env.IYZICO_API_KEY;
    const secretKey = process.env.IYZICO_SECRET_KEY;
    const iyzicoBaseUrl = (process.env.IYZICO_BASE_URL || 'https://sandbox-api.iyzipay.com').replace(/\/$/, '');

    try {
        let token = '';
        if (req.body && typeof req.body === 'object' && req.body.token) {
            token = req.body.token;
        } else if (typeof req.body === 'string') {
            const parsed = new URLSearchParams(req.body);
            token = parsed.get('token') || '';
        }

        if (!token || !apiKey || !secretKey) {
            res.writeHead(302, { Location: '/?odeme=iptal&saglayici=iyzico' });
            return res.end();
        }

        const uriPath = '/payment/iyzipos/checkoutform/auth/ecom/detail';
        const bodyString = JSON.stringify({ locale: 'tr', token });
        const auth = iyzicoAuthHeader(apiKey, secretKey, uriPath, bodyString);

        const verifyRes = await fetch(iyzicoBaseUrl + uriPath, {
            method: 'POST',
            headers: {
                'Authorization': auth,
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: bodyString
        });

        const data = await verifyRes.json();

        if (data.status === 'success' && data.paymentStatus === 'SUCCESS') {
            const siparisNo = encodeURIComponent(data.basketId || ('FH-' + Date.now()));
            res.writeHead(302, { Location: `/?odeme=basarili&saglayici=iyzico&siparis=${siparisNo}` });
            return res.end();
        }

        res.writeHead(302, { Location: '/?odeme=hata&saglayici=iyzico' });
        return res.end();
    } catch (e) {
        res.writeHead(302, { Location: '/?odeme=hata&saglayici=iyzico' });
        return res.end();
    }
};
