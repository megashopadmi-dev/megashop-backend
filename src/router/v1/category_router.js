const express = require("express");
const { check, body } = require("express-validator");
const categoryController = require("../../controllers/v1/category/category_controller");
const {
  checkIfAuthenticated,
  checkIfAdmin,
} = require("../../middlewares/auth");

const router = express.Router();

router.post(
  "/create",
  [checkIfAuthenticated, checkIfAdmin],
  [
    body("name").not().isEmpty().withMessage("name is field required"),
    body("description").not().isEmpty().withMessage("description is field required"),
    body("image").not().isEmpty().withMessage("image is field required"),
  ],
  categoryController.createCategory
);
router.get("/getAll", categoryController.getAll);
router.get(
  "/getAllAdmin",
  [checkIfAuthenticated, checkIfAdmin],
  categoryController.getAllAdmin
);
router.get("/getOne/:id", categoryController.getOne);
router.get(
  "/getOneAdmin/:id",
  [checkIfAuthenticated, checkIfAdmin],
  categoryController.getOneAdmin
);
router.put(
  "/update/:id",
  [checkIfAuthenticated, checkIfAdmin],
  [
    body("name").not().isEmpty().withMessage("name is field required"),
    body("description").not().isEmpty().withMessage("description is field required"),
    body("image").not().isEmpty().withMessage("image is field required"),
    body("available").not().isEmpty().withMessage("available is field required"),
  ],
  categoryController.updateCategory
);
router.delete(
  "/delete/:id",
  [checkIfAuthenticated, checkIfAdmin],
  categoryController.deleteCategory
);

module.exports = router;

/**
 * @swagger
 * tags:
 *  name: Category
 *  description: main operations for promotion
 * /category/create:
 *  post:
 *       tags: [Category]
 *       summary: Create a new category
 * /category/getAll:
 *  get:
 *       tags: [Category]
 *       summary: Returns all category
 * /category/getAllAdmin:
 *  get:
 *       tags: [Category]
 *       summary: Returns all active and inactive category for admin
 * /category/getOne/{id}:
 *  get:
 *       tags: [Category]
 *       summary: Returns one category by ID
 * /category/getOneAdmin/{id}:
 *  get:
 *       tags: [Category]
 *       summary: Returs one category by ID active and inactive for Admin
 * /category/update/{id}:
 *  put:
 *       tags: [Category]
 *       summary: Update one category by ID
 * /category/delete/{id}:
 *  delete:
 *       tags: [Category]
 *       summary: Delete one category by ID
 */