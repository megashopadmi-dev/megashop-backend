const express = require("express");
const { check, body } = require("express-validator");
const categoryAlliesController = require("../../controllers/v1/categoryAllies/category_allies_controller");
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
    body("description")
      .not()
      .isEmpty()
      .withMessage("description is field required"),
    body("image").not().isEmpty().withMessage("image is field required"),
  ],
  categoryAlliesController.createCategoryAllies
);

router.get("/getAll", categoryAlliesController.getAll);
router.get(
  "/getAllAdmin",
  [checkIfAuthenticated, checkIfAdmin],
  categoryAlliesController.getAllAdmin
);
router.get("/getOne/:id", categoryAlliesController.getOne);
router.get(
  "/getOneAdmin/:id",
  [checkIfAuthenticated, checkIfAdmin],
  categoryAlliesController.getOneAdmin
);
router.put(
  "/update/:id",
  [checkIfAuthenticated, checkIfAdmin],
  [
    body("name").not().isEmpty().withMessage("name is field required"),
    body("description")
      .not()
      .isEmpty()
      .withMessage("description is field required"),
    body("image").not().isEmpty().withMessage("image is field required"),
    body("available")
      .not()
      .isEmpty()
      .withMessage("available is field required"),
  ],
  categoryAlliesController.updateCategory
);
router.delete(
  "/delete/:id",
  [checkIfAuthenticated, checkIfAdmin],
  categoryAlliesController.deleteCategory
);

module.exports = router;
