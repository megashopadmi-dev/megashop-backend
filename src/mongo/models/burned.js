const mongoose = require("mongoose");
const { Schema } = mongoose;
const slugify = require("slugify");

const burnerSchema = new Schema(
  {
    category: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    name: { type: String, required: true },
    description: { type: String, required: true },
    available: { type: Boolean, default: true },
    image: { type: String, required: true },
    price: { type: Number, required: true },
    slug: { type: String },
    include: { type: String, required: true },
    whatsapp: { type: String, required: true },
    stateFunctional: { type: Number, required: true },
    stateFisico: { type: Number, required: true },
    usageTime: {type: String, require: true},
    // Factura o documentos de propiedad. Solo los ve el administrador:
    // select:false los deja fuera de todas las consultas salvo que se pidan.
    type: { type: String, enum: ["tecnologia", "vehiculo"], default: "tecnologia" },
    documentType: { type: String, default: "" },
    documents: { type: [String], default: [], select: false },
  },
  {
    timestamps: true,
  }
);

burnerSchema.pre("save", async function (next) {
  const product = this;
  this.slug = slugify(product.name);
  next();
});

const model = mongoose.model("Burner", burnerSchema);
module.exports = model;
