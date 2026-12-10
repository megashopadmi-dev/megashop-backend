const mongoose = require("mongoose");
const { Schema } = mongoose;

// Solicitud de una persona para vender su tecnología o vehículo seminuevo en
// Burned. Megashop la revisa (incluida la factura o los documentos de
// propiedad) antes de publicar el producto.
const burnedRequestSchema = new Schema(
  {
    uid: { type: String, required: true, index: true },
    email: { type: String, required: true },
    sellerName: { type: String, required: true },
    whatsapp: { type: String, required: true },
    type: { type: String, enum: ["tecnologia", "vehiculo"], required: true },
    title: { type: String, required: true },
    brand: { type: String, default: "" },
    model: { type: String, default: "" },
    year: { type: String, default: "" },
    usageTime: { type: String, required: true },
    price: { type: Number, required: true },
    description: { type: String, required: true },
    // Autocalificación del vendedor (1 a 10); el administrador la verifica
    stateFunctional: { type: Number, min: 1, max: 10, default: null },
    stateFisico: { type: Number, min: 1, max: 10, default: null },
    photos: { type: [String], default: [] },
    documentType: { type: String, required: true },
    documents: { type: [String], default: [] },
    declaration: { type: Boolean, required: true },
    state: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    adminNote: { type: String, default: "" },
    // Producto creado en Burned al aprobar la solicitud
    burned: { type: Schema.Types.ObjectId, ref: "Burner", default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.model("BurnedRequest", burnedRequestSchema);
