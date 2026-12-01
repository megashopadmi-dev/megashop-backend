const mongoose = require("mongoose");
const { Schema } = mongoose;

const categoryAlliesSchema = new Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    available: { type: Boolean, default: true },
    image: { type: String, required: true },
  },
  {
    timestamps: true,
  }
);

const model = mongoose.model("CategoryAllies", categoryAlliesSchema);
module.exports = model;
