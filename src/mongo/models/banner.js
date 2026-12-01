const mongoose = require("mongoose");
const { Schema } = mongoose;

const bannerSchema = new Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    image: { type: String, required: true},
    state: {type: Boolean, default: true}
  },
  {
    timestamps: true,
  }
);

const model = mongoose.model("Banner", bannerSchema);
module.exports = model;