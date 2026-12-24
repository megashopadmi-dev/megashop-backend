const QRCode = require("qrcode");

// Dominio público de la tienda: es a donde lleva el QR al escanearlo
const SITE_URL = (process.env.SITE_URL || "https://megashop.it.com").replace(
  /\/+$/,
  ""
);

const profileUrl = (uid) => `${SITE_URL}/profile/${uid}`;

// Página pública del establecimiento de un aliado
const establishmentUrl = (id) => `${SITE_URL}/affiliates/product/${id}`;

// PNG en data URL
const toQr = (url) =>
  QRCode.toDataURL(url, { errorCorrectionLevel: "M", margin: 2, width: 600 });

const profileQr = (uid) => toQr(profileUrl(uid));
const establishmentQr = (id) => toQr(establishmentUrl(id));

module.exports = { profileQr, establishmentQr };
