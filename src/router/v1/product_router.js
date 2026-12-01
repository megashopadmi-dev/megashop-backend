const express = require("express");
const { check, body } = require("express-validator");
const productController = require("../../controllers/v1/product/product_controller");
const {
  checkIfAuthenticated,
  checkIfAdmin,
  checkIfDealer,
} = require("../../middlewares/auth");

const router = express.Router();

router.post(
  "/create",
  [checkIfAuthenticated, checkIfAdmin],
  [
    body("category").not().isEmpty().withMessage("category field is required"),
    body("name").not().isEmpty().withMessage("name field is required"),
    body("description")
      .not()
      .isEmpty()
      .withMessage("description field is required"),
    body("pricePvp").not().isEmpty().withMessage("pricePvp field is required"),
    body("pricePartnetPercentage")
      .not()
      .isEmpty()
      .withMessage("pricePartnetPercentage field is required"),
    body("pricePartnetValue")
      .not()
      .isEmpty()
      .withMessage("pricePartnetValue field is required"),
    body("priceVipPercentage")
      .not()
      .isEmpty()
      .withMessage("priceVipPercentage field is required"),
    body("priceVipValue")
      .not()
      .isEmpty()
      .withMessage("priceVipValue field is required"),
    body("priceVipPercentage")
      .not()
      .isEmpty()
      .withMessage("priceVipPercentage field is required"),
    body("include").not().isEmpty().withMessage("include field is required"),
    body("specifications")
      .not()
      .isEmpty()
      .withMessage("specifications field is required"),
  ],
  productController.createProduct
);

router.get(
  "/getOneAdmin/:id",
  [checkIfAuthenticated, checkIfAdmin],
  productController.getOneAdmin
);
router.get(
  "/getAllAdmin",
  [checkIfAuthenticated, checkIfAdmin],
  productController.getAllAdmin
);

router.get("/getAllRol", productController.getAllProductsRol);
router.get("/getAll", productController.getAll);
router.get("/getOne/:id", productController.getOne);
router.get("/getById/:id", productController.getProductsByIdCategory);
router.get(
  "/getByIdCategoryPagination/:id",
  productController.getByIdCategoryPagination
);
router.post("/getByPrice", productController.getProductsByPrice);
router.get("/getByIdCategory/:id", productController.getProductsByIdCategory);
router.get("/getByIdBrand/:name", productController.getProductsByIdBrand);
router.get("/searchProduct/:query", productController.searchProductByQuery);
router.get(
  "/searchProductAdmin/:query",
  [checkIfAuthenticated, checkIfAdmin],
  productController.searchProductByQueryAdmin
);

router.put(
  "/update/:id",
  [checkIfAuthenticated, checkIfAdmin],
  [
    body("category").not().isEmpty().withMessage("category field is required"),
    //body("promotion").not().isEmpty().withMessage("promotion field is required"),
    body("name").not().isEmpty().withMessage("name field is required"),
    body("description")
      .not()
      .isEmpty()
      .withMessage("description field is required"),
    body("pricePvp").not().isEmpty().withMessage("pricePvp field is required"),
    body("pricePartnetPercentage")
      .not()
      .isEmpty()
      .withMessage("pricePartnetPercentage field is required"),
    body("pricePartnetValue")
      .not()
      .isEmpty()
      .withMessage("pricePartnetValue field is required"),
    body("priceVipPercentage")
      .not()
      .isEmpty()
      .withMessage("priceVipPercentage field is required"),
    body("priceVipValue")
      .not()
      .isEmpty()
      .withMessage("priceVipValue field is required"),
    body("priceVipPercentage")
      .not()
      .isEmpty()
      .withMessage("priceVipPercentage field is required"),
    body("include").not().isEmpty().withMessage("include field is required"),
    body("specifications")
      .not()
      .isEmpty()
      .withMessage("specifications field is required"),
  ],
  productController.updateProduct
);

router.put("/updateProducts", productController.updateManyProduct);

router.delete(
  "/delete/:id",
  [checkIfAuthenticated, checkIfAdmin],
  productController.deleteProduct
);

// ROUTES FOR DEALER
router.post(
  "/createProdDealer",
  [checkIfAuthenticated, checkIfDealer],
  [
    body("category").not().isEmpty().withMessage("category field is required"),
    body("name").not().isEmpty().withMessage("name field is required"),
    body("description")
      .not()
      .isEmpty()
      .withMessage("description field is required"),
    body("pricePvp").not().isEmpty().withMessage("pricePvp field is required"),

    body("cant").not().isEmpty().withMessage("cant field is required"),
    body("brand").not().isEmpty().withMessage("brand field is required"),

    body("pricePartnetPercentage")
      .not()
      .isEmpty()
      .withMessage("pricePartnetPercentage field is required"),
    body("pricePartnetValue")
      .not()
      .isEmpty()
      .withMessage("pricePartnetValue field is required"),
    body("priceVipPercentage")
      .not()
      .isEmpty()
      .withMessage("priceVipPercentage field is required"),
    body("priceVipValue")
      .not()
      .isEmpty()
      .withMessage("priceVipValue field is required"),
    body("priceVipPercentage")
      .not()
      .isEmpty()
      .withMessage("priceVipPercentage field is required"),
    body("include").not().isEmpty().withMessage("include field is required"),
    body("specifications")
      .not()
      .isEmpty()
      .withMessage("specifications field is required"),
  ],
  productController.createProduct
);
router.get(
  "/getAllDealer/:idDealer",
  [checkIfAuthenticated, checkIfDealer],
  productController.getAllDealer
);
router.get(
  "/getOneDealer/:id",
  [checkIfAuthenticated, checkIfDealer],
  productController.getOneDealer
);
router.put(
  "/updateProdDealer/:id",
  [checkIfAuthenticated],
  [
    body("category").not().isEmpty().withMessage("category field is required"),
    //body("promotion").not().isEmpty().withMessage("promotion field is required"),
    body("name").not().isEmpty().withMessage("name field is required"),
    body("description")
      .not()
      .isEmpty()
      .withMessage("description field is required"),
    body("pricePvp").not().isEmpty().withMessage("pricePvp field is required"),
    body("cant").not().isEmpty().withMessage("cant field is required"),
    body("brand").not().isEmpty().withMessage("brand field is required"),
    body("pricePartnetPercentage")
      .not()
      .isEmpty()
      .withMessage("pricePartnetPercentage field is required"),
    body("pricePartnetValue")
      .not()
      .isEmpty()
      .withMessage("pricePartnetValue field is required"),
    body("priceVipPercentage")
      .not()
      .isEmpty()
      .withMessage("priceVipPercentage field is required"),
    body("priceVipValue")
      .not()
      .isEmpty()
      .withMessage("priceVipValue field is required"),
    body("priceVipPercentage")
      .not()
      .isEmpty()
      .withMessage("priceVipPercentage field is required"),
    body("include").not().isEmpty().withMessage("include field is required"),
    body("specifications")
      .not()
      .isEmpty()
      .withMessage("specifications field is required"),
  ],
  productController.updateProduct
);
router.delete(
  "/deleteProdDealer/:id",
  [checkIfAuthenticated, checkIfDealer],
  productController.deleteProduct
);

module.exports = router;

/**
 * @swagger
 * tags:
 *  name: Product
 *  description: main operations for products
 * /product/create:
 *  post:
 *       tags: [Product]
 *       summary: Create a new User
 * /product/getAll:
 *  get:
 *       tags: [Product]
 *       summary: Returns all banners
 * /product/getAllAdmin:
 *  get:
 *       tags: [Product]
 *       summary: Returns all products active and inactive for Admin
 * /product/getOne/{id}:
 *  get:
 *       tags: [Product]
 *       summary: Returns one product by ID
 * /product/getOneAdmin/{id}:
 *  get:
 *       tags: [Product]
 *       summary: Returns one product active and inactive for Admin
 * /product/getByIdCategory:
 *  get:
 *       tags: [Product]
 *       summary: Returns products by ID Category
 * /product/getByPrice:
 *  get:
 *       tags: [Product]
 *       summary: Returns products filtered by price
 * /product/getAllRol:
 *  get:
 *       tags: [Product]
 *       summary: Returns products filtered by Rol
 * /product/searchProduct/{query}:
 *  get:
 *       tags: [Product]
 *       summary: seeks products for normal users
 * /product/searchProductAdmin/{query}:
 *  get:
 *       tags: [Product]
 *       summary: seeks products for administrators users
 * /product/update/{id}:
 *  put:
 *       tags: [Product]
 *       summary: Update the user by ID
 * /product/delete/{id}:
 *  delete:
 *       tags: [Product]
 *       summary: Delete the user by ID
 */
