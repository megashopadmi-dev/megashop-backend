const express = require("express");
const { check, body } = require("express-validator");
const productController = require("../../controllers/v1/product_allies/productAllies_controller");
const {
  checkIfAuthenticated,
  checkIfAdmin,
} = require("../../middlewares/auth");

const router = express.Router();

router.post(
  "/create",
  [checkIfAuthenticated],
  [
    body("name").not().isEmpty().withMessage("name field is required"),
    body("description").not().isEmpty().withMessage("description field is required"),
  ],
  productController.createProduct
);

router.get("/getAll/:id", productController.getAll);
router.get("/getAllAllies/:id", productController.getAllAllies);
router.get("/getOne/:id", productController.getOne);
router.get("/getOneAllies/:id", productController.getOneAllies);
router.put(
  "/update/:id",
  [checkIfAuthenticated],
  [
    body("category").not().isEmpty().withMessage("category field is required"),
    body("name").not().isEmpty().withMessage("name field is required"),
    body("description").not().isEmpty().withMessage("description field is required"),
    body("pricePvp").not().isEmpty().withMessage("pricePvp field is required"),
    body("include").not().isEmpty().withMessage("include field is required"),
    body("specifications").not().isEmpty().withMessage("specifications field is required"),
  ],
  productController.updateProduct
);

router.delete(
  "/delete/:id",
  [checkIfAuthenticated],
  productController.deleteProduct
);

module.exports = router;

/**
 * @swagger
 * tags:
 *  name: ProductAllies
 *  description: main operations for locations
 * /productAllies/create:
 *  post:
 *       tags: [ProductAllies]
 *       summary: Create a new product for Aliado
 * /productAllies/getAll:
 *  get: 
 *       tags: [ProductAllies]
 *       summary: Get all products Allies
 * /productAllies/getAllAllies/{id}:
 *  get: 
 *       tags: [ProductAllies]
 *       summary: gets all products from the ally by ID
 * /productAllies/getOne/{id}:
 *  get:
 *       tags: [ProductAllies]
 *       summary: get one product from the ally by ID
 * /productAllies/getOneAllies/{id}:
 *  get:
 *       tags: [ProductAllies]
 *       summary: Get user by ID
 * /productAllies/update/{id}:
 *  put:  
 *       tags: [ProductAllies]
 *       summary: Update products the Aliado
 * /productAllies/delete/{id}:
 *  delete:
 *       tags: [ProductAllies]
 *       summary: Delete products the Aliado
 */