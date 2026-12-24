const QRCode = require("qrcode");

// Dominio público de la tienda: es a donde lleva el QR al escanearlo
const SITE_URL = (process.env.SITE_URL || "https://megashop.it.com").replace(
  /\/+$/,
  ""
);

const profileUrl = (uid) => `${SITE_URL}/profile/${uid}`;

// QR (PNG en data URL) del perfil público de un usuario
const profileQr = (uid) =>
  QRCode.toDataURL(profileUrl(uid), {
    errorCorrectionLevel: "M",
    margin: 2,
    width: 600,
  });

module.exports = { profileUrl, profileQr };
