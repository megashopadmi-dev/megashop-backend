const express = require("express");
const { param } = require("express-validator");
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
router.delete(
  "/deleteAdmin/:id",
  [checkIfAuthenticated, checkIfAdmin],
  [param("id").isMongoId().withMessage("id is not valid")],
  orderController.deleteOrder
);

module.exports = router;
