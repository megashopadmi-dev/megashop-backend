const mongoose = require("mongoose");
const { Schema } = mongoose;

const brandProductsSchema = new Schema(
  {
    name: { type: String, required: true },
  },
  {
    timestamps: true,
  }
);

const model = mongoose.model("BrandProducts", brandProductsSchema);
module.exports = model;
