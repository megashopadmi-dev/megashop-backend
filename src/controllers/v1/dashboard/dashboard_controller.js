const Category = require("../../../mongo/models/category");
const Product = require("../../../mongo/models/product");
const Allies = require("../../../mongo/models/allies");
const Burned = require("../../../mongo/models/burned");
const Promotion = require("../../../mongo/models/promotion");
const Coupon = require("../../../mongo/models/discount");
const Order = require("../../../mongo/models/order");

const getAllServiceMegashop = async (req, res) => {
  try {
    const category = await Category.countDocuments();
    const product = await Product.countDocuments();
    const allies = await Allies.countDocuments();
    const burned = await Burned.countDocuments();
    const promotion = await Promotion.countDocuments();
    const coupon = await Coupon.countDocuments({
      isActive: { $eq: true },
    });
    const order = await Order.countDocuments({
      state: { $eq: "paid" },
    });

    res.send({
      status: "OK",
      category: category,
      product: product,
      allies: allies,
      burned: burned,
      promotion: promotion,
      coupon: coupon,
      order: order,
    });
  } catch (error) {
    console.log("error: ", error);
    res
      .status(500)
      .send({ status: "ERROR", message: "Error getting services megashop" });
  }
};

module.exports = {
  getAllServiceMegashop,
};
