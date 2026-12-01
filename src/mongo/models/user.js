const mongoose = require("mongoose");

//const Schema = moose.Schema
const { Schema } = mongoose;

const userSchema = new Schema(
  {
    uid: { type: String, required: true, unique: true },
    email: {
      type: String,
      trim: true,
      required: true,
      unique: true,
      lowercase: true,
    },
    name: { type: String, required: true },
    lastName: { type: String, default: "" },
    cedula: { type: String, required: true },
    phone: { type: String, required: true },
    province: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: Boolean, default: true },
    qr: { type: String },
    imageProfile: {
      type: String,
      default:
        "https://cdn.pixabay.com/photo/2020/07/01/12/58/icon-5359553_1280.png",
    },
    role: {
      type: String,
      enum: [
        "admin",
        "movil",
        "networking",
        "vip",
        "distribuidor",
        "aliado",
        "cliente",
      ],
      default: "cliente",
    },
    verified: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const model = mongoose.model("User", userSchema);
module.exports = model;
