const express = require("express");
const { check, body } = require("express-validator");
const brandController = require("../../controllers/v1/brandProducts/brandsProducts_controller");
const {
  checkIfAuthenticated,
  checkIfAdmin,
} = require("../../middlewares/auth");

const router = express.Router();

router.post("/create", brandController.createBrand);
router.get("/getAll", brandController.getAll);
router.get("/getOne/:idBrand", brandController.getOne);
router.put("/update/:idBrand", brandController.updateBrand);
router.delete("/delete/:idBrand", brandController.deleteBrand);

module.exports = router;

/**
 * @swagger
 * tags:
 *  name: Brand
 *  description: main operations for brand products
 * /brand/create:
 *  post:
 *       tags: [Brand]
 *       summary: Create a new brand
 * /brand/getAll:
 *  get:
 *       tags: [Brand]
 *       summary: Returns all brands
 * /brand/getOne/{idBrand}:
 *  get:
 *       tags: [Brand]
 *       summary: Returns one brand by ID
 * /brand/update/{idBrand}:
 *  put:
 *       tags: [Brand]
 *       summary: Update the brand by ID
 * /brand/delete/{idBrand}:
 *  delete:
 *       tags: [Brand]
 *       summary: delete the brand by ID
 */
