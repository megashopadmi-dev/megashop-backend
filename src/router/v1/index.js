const categoryRoutes = require("./category_router");
const categoryAlliesRoutes = require("./category_allies_router");
const productRoutes = require("./product_router");
const productAlliesRoutes = require("./productAllies_router");
const promotionRoutes = require("./promotion_router");
const posterRoutes = require("./poster_router");
const alliesRoutes = require("./allies_router");
const bannerRoutes = require("./banner_router");
const brandRoutes = require("./brandProduct_router");
const cuponCodeRoutes = require("./cupon_codes_router");
const authRoutes = require("./auth_router");
const userRoutes = require("./user_router");
const burnedRoutes = require("./burned_router");
const companyRoutes = require("./company_router");
const orderRoutes = require("./order_router");
const locationRoutes = require("./location_router");
const dashboardRoutes = require("./dashborad_router");
const payphoneRoutes = require("./payphone_router");

module.exports = (app) => {
  // Brand products
  app.use("/api/v1/brand", brandRoutes);

  // Burned
  app.use("/api/v1/burned", burnedRoutes);

  // Category
  app.use("/api/v1/category", categoryRoutes);

  //Category Aliados
  app.use("/api/v1/categoryAllies", categoryAlliesRoutes);

  // Company
  app.use("/api/v1/company", companyRoutes);

  // Product
  app.use("/api/v1/product", productRoutes);

  // Product Allies
  app.use("/api/v1/productAllies", productAlliesRoutes);

  // Promotion
  app.use("/api/v1/promotion", promotionRoutes);

  // Poster
  app.use("/api/v1/poster", posterRoutes);

  // Allies
  app.use("/api/v1/allies", alliesRoutes);

  // Banner
  app.use("/api/v1/banner", bannerRoutes);

  // Cupon
  app.use("/api/v1/coupon", cuponCodeRoutes);

  // Auth
  app.use("/api/v1/auth", authRoutes);

  // User
  app.use("/api/v1/user", userRoutes);

  // Order
  app.use("/api/v1/order", orderRoutes);

  // Location
  app.use("/api/v1/location", locationRoutes);

  // Dashboard
  app.use("/api/v1/dashboard", dashboardRoutes);

  // Payphone
  app.use("/api/v1/payphone", payphoneRoutes);
};
