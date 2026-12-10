const BurnedRequest = require("../../../mongo/models/burnedRequest");
const User = require("../../../mongo/models/user");
const Burned = require("../../../mongo/models/burned");
const Category = require("../../../mongo/models/category");
const mailer = require("../../../libs/mailer");

const TYPES = ["tecnologia", "vehiculo"];
const STATES = ["pending", "approved", "rejected"];
const MAX_PHOTOS = 6;
const MAX_DOCUMENTS = 3;

const text = (v, max = 200) => String(v == null ? "" : v).trim().slice(0, max);

// Solo se aceptan archivos subidos a la cuenta de Cloudinary de Megashop
const cloudinaryUrls = (list, max) =>
  (Array.isArray(list) ? list : [])
    .map((u) => text(u, 500))
    .filter((u) => /^https:\/\/res\.cloudinary\.com\//.test(u))
    .slice(0, max);

const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// POST /burned/request (usuario con sesión)
const createRequest = async (req, res) => {
  try {
    const b = req.body || {};
    const type = text(b.type, 20);
    const price = Number(b.price);
    const photos = cloudinaryUrls(b.photos, MAX_PHOTOS);
    const documents = cloudinaryUrls(b.documents, MAX_DOCUMENTS);
    const sellerFunctional = Math.round(Number(b.stateFunctional));
    const sellerFisico = Math.round(Number(b.stateFisico));

    const errors = [];
    if (!TYPES.includes(type)) errors.push("Elige si es tecnología o vehículo");
    if (!text(b.title)) errors.push("Escribe qué producto vendes");
    if (!text(b.usageTime)) errors.push("Indica el tiempo de uso");
    if (!Number.isFinite(price) || price <= 0) errors.push("Indica un precio válido");
    if (!text(b.description, 2000)) errors.push("Describe el producto");
    if (!(sellerFunctional >= 1 && sellerFunctional <= 10)) errors.push("Califica el estado funcional del 1 al 10");
    if (!(sellerFisico >= 1 && sellerFisico <= 10)) errors.push("Califica el estado físico del 1 al 10");
    if (!text(b.sellerName)) errors.push("Escribe tu nombre");
    if (!/^\+?\d{7,15}$/.test(text(b.whatsapp, 20).replace(/[\s-]/g, ""))) errors.push("Escribe un WhatsApp válido");
    if (!photos.length) errors.push("Sube al menos una foto del producto");
    if (!text(b.documentType, 80)) errors.push("Indica qué documento de propiedad adjuntas");
    if (!documents.length) errors.push("Adjunta la factura o los documentos de propiedad");
    if (b.declaration !== true) errors.push("Debes declarar que el producto es tuyo y es legal");
    if (errors.length) {
      return res.status(400).send({ status: "ERROR", message: errors[0], errors });
    }

    const pending = await BurnedRequest.countDocuments({ uid: req.user.uid, state: "pending" });
    if (pending >= 5) {
      return res.status(429).send({
        status: "ERROR",
        message: "Ya tienes 5 solicitudes en revisión. Espera a que las revisemos.",
      });
    }

    const request = await BurnedRequest.create({
      uid: req.user.uid,
      email: req.user.email,
      sellerName: text(b.sellerName, 120),
      whatsapp: text(b.whatsapp, 20).replace(/[\s-]/g, ""),
      type,
      title: text(b.title, 120),
      brand: text(b.brand, 80),
      model: text(b.model, 80),
      year: text(b.year, 10),
      usageTime: text(b.usageTime, 80),
      price: Math.round(price * 100) / 100,
      description: text(b.description, 2000),
      stateFunctional: sellerFunctional,
      stateFisico: sellerFisico,
      photos,
      documentType: text(b.documentType, 80),
      documents,
      declaration: true,
    });

    // Aviso a Megashop; si el correo falla, la solicitud ya quedó guardada
    mailer
      .sendMail({
        to: process.env.MAIL_FROM_EMAIL || "megashopecuador@gmail.com",
        subject: `Nueva solicitud Burned: ${request.title}`,
        html: `<p><b>${escapeHtml(request.sellerName)}</b> (${escapeHtml(request.email)}, WhatsApp ${escapeHtml(request.whatsapp)})
          quiere vender <b>${escapeHtml(request.title)}</b> (${request.type === "vehiculo" ? "vehículo" : "tecnología"})
          por $${request.price}.</p>
          <p>Documento: ${escapeHtml(request.documentType)} · ${request.documents.length} archivo(s).</p>
          <p>Revísala en el panel: Administración → Burned → Solicitudes.</p>`,
      })
      .catch((e) => console.log("Burned request mail:", e.message));

    return res.send({ status: "OK", message: "Solicitud enviada", data: { _id: request._id } });
  } catch (error) {
    console.log("createRequest:", error);
    return res.status(500).send({ status: "ERROR", message: "No se pudo guardar la solicitud" });
  }
};

// GET /burned/requests/mine (usuario con sesión)
const getMyRequests = async (req, res) => {
  try {
    const data = await BurnedRequest.find({ uid: req.user.uid })
      .select("title type price state adminNote createdAt photos stateFunctional stateFisico")
      .sort({ createdAt: -1 })
      .limit(20);
    return res.send({ status: "OK", data });
  } catch (error) {
    return res.status(500).send({ status: "ERROR", message: "Error al obtener tus solicitudes" });
  }
};

// GET /burned/requests (administrador)
const getAllRequests = async (req, res) => {
  try {
    const data = await BurnedRequest.find().sort({ createdAt: -1 }).limit(500);
    return res.send({ status: "OK", data });
  } catch (error) {
    return res.status(500).send({ status: "ERROR", message: "Error al obtener las solicitudes" });
  }
};

// PUT /burned/requests/:id/state (administrador)
const updateRequestState = async (req, res) => {
  try {
    const state = text(req.body && req.body.state, 20);
    if (!STATES.includes(state)) {
      return res.status(400).send({ status: "ERROR", message: "Estado no válido" });
    }
    const request = await BurnedRequest.findByIdAndUpdate(
      req.params.id,
      { state, adminNote: text(req.body.adminNote, 500) },
      { new: true }
    );
    if (!request) return res.status(404).send({ status: "ERROR", message: "Solicitud no encontrada" });

    if (state !== "pending") {
      const user = await User.findOne({ uid: request.uid }).select("name").catch(() => null);
      const hello = user && user.name ? `Hola ${escapeHtml(user.name)},` : "Hola,";
      const body =
        state === "approved"
          ? `<p>${hello}</p><p>Revisamos tu solicitud para vender <b>${escapeHtml(request.title)}</b> y fue <b>aprobada</b>. Te contactaremos por WhatsApp para coordinar la publicación en Burned.</p>`
          : `<p>${hello}</p><p>Revisamos tu solicitud para vender <b>${escapeHtml(request.title)}</b> y no pudimos aprobarla.</p>${
              request.adminNote ? `<p>Motivo: ${escapeHtml(request.adminNote)}</p>` : ""
            }`;
      mailer
        .sendMail({ to: request.email, subject: "Tu solicitud en Megashop Burned", html: body })
        .catch((e) => console.log("Burned state mail:", e.message));
    }
    return res.send({ status: "OK", data: request });
  } catch (error) {
    return res.status(500).send({ status: "ERROR", message: "No se pudo actualizar la solicitud" });
  }
};

// POST /burned/requests/:id/publish (administrador)
// Aprueba la solicitud y crea el producto en Burned con la calificación del
// administrador. Si ya se publicó, no se duplica.
const publishRequest = async (req, res) => {
  try {
    const request = await BurnedRequest.findById(req.params.id);
    if (!request) return res.status(404).send({ status: "ERROR", message: "Solicitud no encontrada" });
    if (request.burned) {
      return res.status(409).send({ status: "ERROR", message: "Esta solicitud ya fue publicada en Burned" });
    }

    const b = req.body || {};
    const score = (v) => Math.round(Number(v));
    // Si el administrador no ajusta la calificación, se usa la del vendedor
    const stateFisico = score(b.stateFisico != null ? b.stateFisico : request.stateFisico);
    const stateFunctional = score(b.stateFunctional != null ? b.stateFunctional : request.stateFunctional);
    const price = Number(b.price != null ? b.price : request.price);
    const image = text(b.image, 500) || request.photos[0];
    const whatsapp = text(b.whatsapp || request.whatsapp, 20).replace(/\D/g, "").replace(/^593/, "").replace(/^0/, "");

    const errors = [];
    if (!b.category || !(await Category.exists({ _id: b.category }).catch(() => null))) errors.push("Elige una categoría válida");
    if (!(stateFisico >= 1 && stateFisico <= 10)) errors.push("Califica el estado físico del 1 al 10");
    if (!(stateFunctional >= 1 && stateFunctional <= 10)) errors.push("Califica el estado funcional del 1 al 10");
    if (!Number.isFinite(price) || price <= 0) errors.push("Indica un precio válido");
    if (!image) errors.push("La solicitud no tiene fotos");
    if (!/^\d{7,12}$/.test(whatsapp)) errors.push("WhatsApp no válido");
    if (errors.length) return res.status(400).send({ status: "ERROR", message: errors[0], errors });

    const burned = await Burned.create({
      category: b.category,
      name: text(b.name, 120) || request.title,
      description: text(b.description, 2000) || request.description,
      available: true,
      image,
      price: Math.round(price * 100) / 100,
      include: text(b.include, 300) || "No especificado",
      whatsapp,
      stateFunctional,
      stateFisico,
      usageTime: text(b.usageTime, 80) || request.usageTime,
      type: request.type,
      documentType: request.documentType,
      documents: request.documents,
    });

    request.state = "approved";
    request.burned = burned._id;
    request.adminNote = "";
    await request.save();

    mailer
      .sendMail({
        to: request.email,
        subject: "Tu producto ya está publicado en Megashop Burned",
        html: `<p>Hola ${escapeHtml(request.sellerName)},</p>
          <p>Aprobamos tu solicitud y <b>${escapeHtml(burned.name)}</b> ya está publicado en Burned
          por ${burned.price}.</p>
          <p>Los interesados te contactarán por WhatsApp.</p>`,
      })
      .catch((e) => console.log("Burned publish mail:", e.message));

    return res.send({ status: "OK", message: "Producto publicado en Burned", data: request });
  } catch (error) {
    console.log("publishRequest:", error);
    return res.status(500).send({ status: "ERROR", message: "No se pudo publicar el producto" });
  }
};

module.exports = { createRequest, getMyRequests, getAllRequests, updateRequestState, publishRequest };
