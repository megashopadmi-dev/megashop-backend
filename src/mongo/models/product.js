const mongoose = require("mongoose");
const { Schema } = mongoose;
const slugify = require("slugify");

const mongoosePaginate = require('mongoose-paginate-v2');

const productSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },

    category: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    
    promotion: {
      type: Schema.Types.ObjectId,
      ref: "Promotion",
    },

    name: { type: String, required: true },
    description: { type: String, required: true },
    available: { type: Boolean, default: true },
    image: [{ type: String, required: true }],
    cant: {type: Number, required: true},
    brand: {type: String, required: true},
    pricePvp: { type: Number, required: true },
    pricePartnetPercentage: { type: Number, required: true },
    pricePartnetValue: { type: Number, required: true },
    priceVipPercentage: { type: Number, required: true },
    priceVipValue: { type: Number, required: true },
    slug: { type: String },
    include: { type: String, required: true },
    specifications: { type: String, required: true },
  },
  {
    timestamps: true,
  }
);

productSchema.pre("save", async function (next) {
  const product = this;
  this.slug = slugify(product.name);
  next();
});

productSchema.plugin(mongoosePaginate);

const model = mongoose.model("Product", productSchema);
module.exports = model;