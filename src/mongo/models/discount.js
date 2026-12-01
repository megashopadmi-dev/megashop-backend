const mongoose = require("mongoose");
const { Schema } = mongoose;

const discountCodeSchema = new Schema(
  {
    code: { type: String, required: true, unique: true, max: 20, min: 5 },
    isPercent: { type: Boolean, require: true, default: true },
    amount: { type: Number, require: true }, // if is percent, then number must be ≤ 100, else it’s amount of discount
    expireDate: { type: Date, require: true },
    isActive: { type: Boolean, default: true},
    useLimit: { type: Number, require: true },
  },
  {
    timestamps: true,
  }
);
discountCodeSchema.pre("save", function (next) {
  var currentDate = new Date();
  this.updated_at = currentDate;
  if (!this.created_at) {
    this.created_at = currentDate;
  }
  next();
});

const model = mongoose.model('DiscountCodes', discountCodeSchema);

module.exports = model;

