const express = require("express");
const { check, body } = require("express-validator");
const cuponCodesController = require("../../controllers/v1/discount/cupon_codes_controller");
const {checkIfAuthenticated, checkIfAdmin,} = require("../../middlewares/auth");

const router = express.Router();

router.post(
  "/create",
  [checkIfAuthenticated, checkIfAdmin],
  [
    body("code").not().isEmpty().withMessage("code field is required"),
    body("isPercent").not().isEmpty().withMessage("isPercent field is required"),
    body("amount").not().isEmpty().withMessage("amount field is required"),
    body("expireDate").not().isEmpty().withMessage("expireDate field is required"),
    body("isActive").not().isEmpty().withMessage("isActive field is required"),
    body("useLimit").not().isEmpty().withMessage("useLimit field is required"),
  ],
  cuponCodesController.createCupon
);

router.get(
  "/getAll",
  [checkIfAuthenticated, checkIfAdmin],
  cuponCodesController.getAllCoupons
);
router.get(
  "/getOne/:id",
  [checkIfAuthenticated, checkIfAdmin],
  cuponCodesController.getOneCoupons
);
router.post(
  "/validate",
  [body("coupon").not().isEmpty().withMessage("coupon field is required")],
  cuponCodesController.validateCoupon
);
router.delete(
  "/delete/:id",
  [checkIfAuthenticated, checkIfAdmin],
  cuponCodesController.deleteCoupon
);

/**
 * @swagger
 * tags:
 *  name: Coupon
 *  description: main operations for coupon
 * /coupon/create:
 *  post:
 *       tags: [Coupon]
 *       summary: Create a new coupon
 * /coupon/getAll:
 *  get:
 *       tags: [Coupon]
 *       summary: Returns all coupon
 * /coupon/getOne/{id}:
 *  get:
 *       tags: [Coupon]
 *       summary: Returns one coupon by ID
 * /coupon/validate/{id}:
 *  put:
 *       tags: [Coupon]
 *       summary: Validate one coupon by ID
 * /coupon/delete/{id}:
 *  delete:
 *       tags: [Coupon]
 *       summary: Delete one coupon by ID
 */
module.exports = router;
