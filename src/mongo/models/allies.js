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
    imageProfile: { type: String, default: "" },
    imageCover: { type: String, default: "" },
    direction: { type: String, default: "" },
    facebook: { type: String, default: "" },
    instagram: { type: String, default: "" },
    whatsapp: { type: String, default: "" },
    tiktok: { type: String, default: "" },
    website: { type: String, default: "" },
    description: { type: String, default: "", maxlength: 600 },
    schedule: { type: String, default: "", maxlength: 200 },
    state: { type: Boolean, default: true },
  },
  {
    timestamps: true,
  }
);

const model = mongoose.model("Allies", alliesSchema);
module.exports = model;
