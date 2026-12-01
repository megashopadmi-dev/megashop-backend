const mongoose = require("mongoose");
const { Schema } = mongoose;

const companySchema = new Schema(
  {
    logo: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true },
    facebook: { type: String, required: true },
    whatsapp: { type: String, required: true },
    instagram: { type: String, required: true },
    twitter: { type: String, required: true },
    policiesPrivacy: { type: String, required: true },
    termsAndConditions: { type: String, required: true },
  },
  {
    timestamps: true,
  }
);

const model = mongoose.model("Company", companySchema);
module.exports = model;
