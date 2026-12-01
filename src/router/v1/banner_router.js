const express = require("express");
const { check, body } = require("express-validator");
const bannerController = require("../../controllers/v1/banner/banner_controller");
const {
  checkIfAuthenticated,
  checkIfAdmin,
} = require("../../middlewares/auth");

const router = express.Router();

router.post(
  "/create",
  [checkIfAuthenticated, checkIfAdmin],
  [
    body("name").not().isEmpty().withMessage("name field is required"),
    body("description").not().isEmpty().withMessage("description field is required"),
    body("image").not().isEmpty().withMessage("image field is required"),
  ],
  bannerController.createBanner
);
router.get("/getAll", bannerController.getAll);
router.get(
  "/getAllAdmin",
  [checkIfAuthenticated, checkIfAdmin],
  bannerController.getAllAdmin
);
router.get("/getOne/:id", bannerController.getOne);
router.get(
  "/getOneAdmin/:id",
  [checkIfAuthenticated, checkIfAdmin],
  bannerController.getOneAdmin
);
router.put(
  "/update/:id",
  [checkIfAuthenticated, checkIfAdmin],
  [
    body("name").not().isEmpty().withMessage("name field is required"),
    body("description").not().isEmpty().withMessage("description field is required"),
    body("image").not().isEmpty().withMessage("image field is required"),
  ],
  bannerController.updateBanner
);
router.delete(
  "/delete/:id",
  [checkIfAuthenticated, checkIfAdmin],
  [checkIfAdmin],
  bannerController.deleteBanner
);

/**
 * @swagger
 * tags:
 *  name: Banner
 *  description: main operations for banners
 * /banner/create:
 *  post:
 *       tags: [Banner]
 *       summary: Create a new banner
 * /banner/getAll:
 *  get:
 *       tags: [Banner]
 *       summary: Returns all banners
 * /banner/getAllAdmin:
 *  get:
 *       tags: [Banner]
 *       summary: Returns all active and inactive banners for admin
 * /banner/getOne/{id}:
 *  get:
 *       tags: [Banner]
 *       summary: Returns one banner by ID
 * /banner/getOneAdmin/{id}:
 *  get:
 *       tags: [Banner]
 *       summary: Returns one banner by ID active and inactive for admin
 * /banner/update/{id}:
 *  put:
 *       tags: [Banner]
 *       summary: Update one banner by ID
 * /banner/delete/{id}:
 *  delete:
 *       tags: [Banner]
 *       summary: Delete one banner by ID
 */

module.exports = router;
