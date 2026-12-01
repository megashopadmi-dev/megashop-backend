const express = require("express");
const { check, body } = require("express-validator");
const promotionController = require("../../controllers/v1/promotion/promotion_controller");
const {
  checkIfAuthenticated,
  checkIfAdmin,
} = require("../../middlewares/auth");

const router = express.Router();

router.post(
  "/create",
  [checkIfAuthenticated, checkIfAdmin],
  [
    body("product").not().isEmpty().withMessage("product field is required"),
    body("name").not().isEmpty().withMessage("name field is required"),
    body("description").not().isEmpty().withMessage("description field is required"),
    body("image").not().isEmpty().withMessage("image field is required"),
    body("timeStart").not().isEmpty().withMessage("timeFinish field is required"),
    body("timeFinish").not().isEmpty().withMessage("timeFinish field is required"),
    body("value").not().isEmpty().withMessage("value field is required"),
    body("typePromotion").not().isEmpty().withMessage("typePromotion field is required"),
  ],
  promotionController.createPromotion
);
router.get("/getAll", promotionController.getAll);
router.get("/getAllAdmin", promotionController.getAllAdmin);
router.get("/getOne/:id", promotionController.getOne);
router.get("/getOneAdmin/:id", promotionController.getOneAdmin);
router.put(
  "/update/:id",
  [checkIfAuthenticated, checkIfAdmin],
  [

    body("name").not().isEmpty().withMessage("name field is required"),
    body("description").not().isEmpty().withMessage("description field is required"),
    body("image").not().isEmpty().withMessage("image field is required"),
    body("timeStart").not().isEmpty().withMessage("timeFinish field is required"),
    body("timeFinish").not().isEmpty().withMessage("timeFinish field is required"),
    body("value").not().isEmpty().withMessage("value field is required"),
    body("typePromotion").not().isEmpty().withMessage("typePromotion field is required"),
  ],
  promotionController.updatePromotion
);
router.delete(
  "/delete/:id",
  [checkIfAuthenticated, checkIfAdmin],
  promotionController.deletePromotion
);

module.exports = router;

/**
 * @swagger
 * tags:
 *  name: Promotion
 *  description: main operations for promotion
 * /promotion/create:
 *  post:
 *       tags: [Promotion]
 *       summary: Create a new promotion
 * /promotion/getAll:
 *  get:
 *       tags: [Promotion]
 *       summary: Returns all promotion
 * /promotion/getAllAdmin:
 *  get:
 *       tags: [Promotion]
 *       summary: Returns all active and inactive promotion for admin
 * /promotion/getOne/{id}:
 *  get:
 *       tags: [Promotion]
 *       summary: Returns one promotion by ID
 * /promotion/getOneAdmin/{id}:
 *  get:
 *       tags: [Promotion]
 *       summary: Returs one promotion by ID active and inactive for Admin
 * /promotion/update/{id}:
 *  put:
 *       tags: [Promotion]
 *       summary: Update one promotion by ID
 * /promotion/delete/{id}:
 *  delete:
 *       tags: [Promotion]
 *       summary: Delete one promotion by ID
 */
