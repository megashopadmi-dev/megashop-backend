const mongoose = require("mongoose");
const { Schema } = mongoose;
const slugify = require("slugify");

const productAlliesSchema = new Schema(
  {
    allies: {
      type: Schema.Types.ObjectId,
      ref: "Allies",
      required: true,
    },
    
    name: { type: String, required: true },
    description: { type: String, required: true },
    available: { type: Boolean, default: true },
    image: [{ type: String, required: true }],
    slug: { type: String },
    pricePvp: { type: Number},
    include: { type: String},
    specifications: { type: String},
  },
  {
    timestamps: true,
  }
);

productAlliesSchema.pre("save", async function (next) {
  const product = this;
  this.slug = slugify(product.name);
  next();
});

const model = mongoose.model("ProductAllies", productAlliesSchema);
module.exports = model;
