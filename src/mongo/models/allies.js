const mongoose = require("mongoose");
const { Schema } = mongoose;

const alliesSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    category: {
      type: Schema.Types.ObjectId,
      ref: "CategoryAllies",
      required: true,
    },
    location: [
      {
        type: Schema.Types.ObjectId,
        ref: "Location",
      },
    ],
    name: { type: String, required: true },
    imageProfile: { type: String, required: true },
    imageCover: { type: String, required: true },
    direction: { type: String, required: true },
    facebook: { type: String, required: true },
    instagram: { type: String, required: true },
    whatsapp: { type: String, required: true },
    state: { type: Boolean, default: true },
  },
  {
    timestamps: true,
  }
);

const model = mongoose.model("Allies", alliesSchema);
module.exports = model;
