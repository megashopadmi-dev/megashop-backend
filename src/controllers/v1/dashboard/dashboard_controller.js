const Category = require("../../../mongo/models/category");
const Product = require("../../../mongo/models/product");
const Allies = require("../../../mongo/models/allies");
const Burned = require("../../../mongo/models/burned");
const Promotion = require("../../../mongo/models/promotion");
const Coupon = require("../../../mongo/models/discount");
const Order = require("../../../mongo/models/order");

const TIMEZONE = "America/Guayaquil";
const CHART_MONTHS = 6;

// Productos registrados en cada uno de los últimos meses (hora de Ecuador).
// Incluye los meses sin registros con total 0: [{ month: "2026-12", total: 3 }]
const getProductsByMonth = async (now = new Date()) => {
  // Ecuador es UTC-5 todo el año (sin horario de verano)
  const local = new Date(now.getTime() - 5 * 60 * 60 * 1000);
  const months = [];
  for (let i = CHART_MONTHS - 1; i >= 0; i--) {
    const d = new Date(Date.UTC(local.getUTCFullYear(), local.getUTCMonth() - i, 1));
    months.push(d.toISOString().slice(0, 7));
  }

  const rows = await Product.aggregate([
    { $match: { createdAt: { $gte: new Date(`${months[0]}-01T00:00:00-05:00`) } } },
    {
      $group: {
        _id: {
          $dateToString: { format: "%Y-%m", date: "$createdAt", timezone: TIMEZONE },
        },
        total: { $sum: 1 },
      },
    },
  ]);
  const totals = new Map(rows.map((r) => [r._id, r.total]));
  return months.map((month) => ({ month, total: totals.get(month) || 0 }));
};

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
    const orders = await Order.countDocuments();
    const productsByMonth = await getProductsByMonth();

    res.send({
      status: "OK",
      category: category,
      product: product,
      allies: allies,
      burned: burned,
      promotion: promotion,
      coupon: coupon,
      order: order,
      orders: orders,
      productsByMonth: productsByMonth,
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
