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
    usageTime: {type: String, require: true}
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
