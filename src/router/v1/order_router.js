const express = require("express");
const { check, body } = require("express-validator");
const orderController = require("../../controllers/v1/order/order_controller");
const {
  checkIfAuthenticated,
  checkIfAdmin,
} = require("../../middlewares/auth");

const router = express.Router();

router.post("/checkStock", orderController.checkStock);
router.post("/create", orderController.createOrder);
router.get("/getAllAdmin", orderController.getAllAdmin);
router.get("/getOneAdmin/:idOrder", orderController.getOneAdmin);
router.get("/getAll/:idUser", orderController.getAll);
router.get("/getOne/:idOrder", orderController.getOne);
router.put("/update/:idOrder", orderController.updateOrder);
router.put("/updateState/:idOrder", orderController.updateOrderAdmin);
router.delete("/delete/:id", orderController.deleteOrder);

module.exports = router;
