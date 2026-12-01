const mongoose = require("mongoose");
const { Schema } = mongoose;

const posterSchema = new Schema(
  {
    name: { type: String, required: true },
    image: { type: String, required: true },
    available: {type: Boolean, default: true},
  },
  {
    timestamps: true,
  }
);


const model = mongoose.model("Poster", posterSchema);
module.exports = model;