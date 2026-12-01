const express = require("express");
const orderController = require("../../controllers/v1/order/order_controller");
const {
  checkIfAuthenticated,
  checkIfAdmin,
} = require("../../middlewares/auth");

const router = express.Router();

router.get("/payPayphone", orderController.payphonePay);

module.exports = router;