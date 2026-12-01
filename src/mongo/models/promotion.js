const mongoose = require("mongoose");
const { Schema } = mongoose;

const promotionSchema = new Schema(
  {
    product: {
      type: Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    name: { type: String, required: true },
    description: { type: String, required: true },
    image: { type: String, required: true },
    timeStart: { type: String, required: true },
    timeFinish: { type: String, required: true },
    state: { type: Boolean, default: true },
    value: { type: Number, required: true },
    typePromotion: {
      type: String,
      enum: ["value", "percentage"],
      default: "value",
    },
  },
  {
    timestamps: true,
  }
);

const model = mongoose.model("Promotion", promotionSchema);
module.exports = model;
