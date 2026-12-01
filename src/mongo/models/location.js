const mongoose = require("mongoose");
const { Schema } = mongoose;

const locationSchema = new Schema(
  {
    allies: {
      type: Schema.Types.ObjectId,
      ref: "Allies",
      required: true,
    },
    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true },
    mainStreet: { type: String, required: true },
  },
  {
    timestamps: true,
  }
);

const model = mongoose.model("Location", locationSchema);
module.exports = model;
