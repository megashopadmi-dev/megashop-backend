const mongoose = require("mongoose");
const { Schema } = mongoose;

const payphoneTransactionSchema = new Schema(
  {
    email: {
      type: String,
      required: true,
    },
    cardType: {
      type: String,
      required: true,
    },
    bin: {
      type: String,
      required: true,
    },
    lastDigits: {
      type: String,
      required: true,
    },
    deferredCode: {
      type: String,
      required: true,
    },
    deferred: { type: Boolean, required: true },
    cardBrand: { type: String, required: true },
    amount: { type: Number, required: true },
    clientTransactionId: { type: String, required: true },
    phoneNumber: { type: String, required: true },
    statusCode: { type: Number, required: true },
    transactionStatus: { type: String, required: true },
    authorizationCode: { type: String, required: true },
    messageCode: { type: Number, required: true },
    transactionId: { type: Number, required: true },
    document: { type: String, required: true },
    currency: { type: String, required: true },
    storeName: { type: String, required: true },
    date: { type: String, required: true },
    regionIso: { type: String, required: true },
    transactionType: { type: String, required: true },
  },
  {
    timestamps: true,
  }
);

const model = mongoose.model("PayphoneTransaction", payphoneTransactionSchema);
module.exports = model;
