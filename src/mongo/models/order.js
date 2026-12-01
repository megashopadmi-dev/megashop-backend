const mongoose = require("mongoose");
const { Schema } = mongoose;

const orderSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    products: [
      {
        idProduct: {
          type: Schema.Types.ObjectId,
          ref: "Product",
          required: true,
        },
        name: { type: String },
        price: { type: Number },
        cant: { type: Number },
        total: { type: Number },
      },
    ],
    idOrder: { type: String, required: true, default: "#MG-56771272772" },
    date: { type: String, required: true },
    paymentType: {
      type: { type: String, enum: ["payphone", "transfer"] },
      titular: { type: String },
      monto: { type: Number },
      photo: {
        type: String,
        default: "",
      },
    },
    observation: { type: String, required: true },
    state: {
      type: String,
      enum: ["paid", "review", "pending", "canceled", "rejected"],
      default: "review",
    },
    shipment: {
      type: {
        type: String,
        enum: ["physical", "site", "province", "national"],
        default: "physical",
      },
      amount: { type: Number },
    },
    direction: {
      provincie: { type: String },
      city: { type: String },
      main_street: { type: String },
      secondary_street: { type: String },
      sector_or_barrio: { type: String },
      house_number_or_reference: { type: String },
    },
    subtotal: { type: Number, requeried: true },
    iva: { type: Number, required: true },
    totalOrder: { type: Number, required: true },
  },
  {
    timestamps: true,
  }
);

const model = mongoose.model("Order", orderSchema);
module.exports = model;
