/* Owner-maintained settings. Never insert a private token, bank password, or unverified payment QR. */
window.SUPPORT_CONFIG = {
  methods: [
    { id: 'taiwan-pay-bot', name: '臺灣 Pay', detail: '臺灣銀行', image: 'assets/qr/taiwan-pay-bot.png', enabled: false, recipient: '' },
    { id: 'taiwan-pay-post', name: '臺灣 Pay', detail: '中華郵政', image: 'assets/qr/taiwan-pay-post.png', enabled: false, recipient: '' },
    { id: 'jkopay', name: '街口支付', detail: 'JKOPAY', image: 'assets/qr/jkopay.png', enabled: false, recipient: '' }
  ]
};
