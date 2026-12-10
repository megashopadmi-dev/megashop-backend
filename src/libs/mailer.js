// Envío de correos.
//
// Render (plan gratis) bloquea los puertos SMTP 25, 465 y 587, así que en
// producción los correos salen por la API HTTP de Brevo (puerto 443).
//
// Variables de entorno:
//   BREVO_API_KEY       clave de API de Brevo (https://app.brevo.com → SMTP & API → API Keys)
//   MAIL_FROM_EMAIL     remitente verificado en Brevo (por defecto megashopecuador@gmail.com)
//   MAIL_FROM_NAME      nombre del remitente (por defecto MEGASHOP)
// Alternativa por SMTP de Gmail (útil en local o en un plan de pago de Render):
//   GMAIL_USER, GMAIL_APP_PASSWORD
//
// Expone sendMail(opciones, callback?) con la misma forma que nodemailer,
// para que el código que ya usaba `transporter.sendMail` siga igual.
const axios = require("axios");
const nodemailer = require("nodemailer");

const DEFAULT_FROM_EMAIL = "megashopecuador@gmail.com";
const DEFAULT_FROM_NAME = "MEGASHOP";

const fromEmail = () => process.env.MAIL_FROM_EMAIL || DEFAULT_FROM_EMAIL;
const fromName = () => process.env.MAIL_FROM_NAME || DEFAULT_FROM_NAME;

// "a@x.com, b@y.com" | ["a@x.com"] | {address} -> [{ email }]
const toList = (value) => {
  if (!value) return [];
  const items = Array.isArray(value) ? value : String(value).split(",");
  return items
    .map((v) => (typeof v === "object" && v ? v.address || v.email : v))
    .map((v) => String(v || "").trim())
    .map((v) => (v.match(/<([^>]+)>/) || [null, v])[1].trim())
    .filter(Boolean)
    .map((email) => ({ email }));
};

const sendWithBrevo = async (options) => {
  const to = toList(options.to);
  if (!to.length) throw new Error("Falta el destinatario del correo");
  const toEmails = new Set(to.map((t) => t.email.toLowerCase()));
  // Brevo rechaza un correo que esté a la vez en "to" y en "cc"
  const cc = toList(options.cc).filter((c) => !toEmails.has(c.email.toLowerCase()));

  const body = {
    sender: { name: fromName(), email: fromEmail() },
    to,
    subject: options.subject || "",
    htmlContent: options.html || undefined,
    textContent: options.html ? undefined : options.text || " ",
  };
  if (cc.length) body.cc = cc;

  try {
    const { data } = await axios.post("https://api.brevo.com/v3/smtp/email", body, {
      headers: {
        "api-key": process.env.BREVO_API_KEY,
        "content-type": "application/json",
        accept: "application/json",
      },
      timeout: 20000,
    });
    return { messageId: data && data.messageId, provider: "brevo" };
  } catch (error) {
    const detail = error.response && error.response.data;
    const message = (detail && (detail.message || detail.code)) || error.message;
    const err = new Error(`Brevo no pudo enviar el correo: ${message}`);
    err.response = detail;
    throw err;
  }
};

let smtpTransport = null;
const sendWithGmail = (options) => {
  if (!smtpTransport) {
    smtpTransport = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD },
      connectionTimeout: 20000,
    });
  }
  return smtpTransport.sendMail({
    ...options,
    from: `"${fromName()}" <${process.env.GMAIL_USER}>`,
  });
};

const send = (options) => {
  if (process.env.BREVO_API_KEY) return sendWithBrevo(options);
  if (process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD) return sendWithGmail(options);
  return Promise.reject(
    new Error("El envío de correos no está configurado (falta BREVO_API_KEY)")
  );
};

const sendMail = (options, callback) => {
  const promise = send(options);
  if (typeof callback === "function") {
    promise.then((info) => callback(null, info)).catch((error) => callback(error));
    return undefined;
  }
  return promise;
};

module.exports = { sendMail };
