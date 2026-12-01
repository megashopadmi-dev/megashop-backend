const express = require("express");
const { check, body } = require("express-validator");
const posterController = require("../../controllers/v1/poster/poster_controller");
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
    body("image").not().isEmpty().withMessage("image field is required"),
  ],
  posterController.createPoster
);
router.get("/getAll", posterController.getAll);
router.get("/getAllAdmin", posterController.getAllAdmin);
router.get("/getOne/:id", posterController.getOne);
router.get("/getOneAdmin/:id", posterController.getOneAdmin);
router.put(
  "/update/:id",
  [checkIfAuthenticated, checkIfAdmin],
  [
    body("name").not().isEmpty().withMessage("name field is required"),
    body("image").not().isEmpty().withMessage("image field is required"),
    body("available").not().isEmpty().withMessage("available field is required"),
  ],
  posterController.updatePoster
);
router.delete(
  "/delete/:id",
  [checkIfAuthenticated, checkIfAdmin],
  posterController.deletePoster
);

/**
 * @swagger
 * tags:
 *  name: Poster
 *  description: main operations for posters
 * /poster/create:
 *  post:
 *       tags: [Poster]
 *       summary: Create a new poster
 * /poster/getAll:
 *  get:
 *       tags: [Poster]
 *       summary: Returns all posters
 * /poster/getAllAdmin:
 *  get:
 *       tags: [Poster]
 *       summary: Returns all active and inactive poster for admin
 * /poster/getOne/{id}:
 *  get:
 *       tags: [Poster]
 *       summary: Returns one poster by ID
 * /poster/getOneAdmin/{id}:
 *  get:
 *       tags: [Poster]
 *       summary: Returs one poster by ID active and inactive for Admin
 * /poster/update/{id}:
 *  put:
 *       tags: [Poster]
 *       summary: Update one poster by ID
 * /poster/delete/{id}:
 *  delete:
 *       tags: [Poster]
 *       summary: Delete one poster by ID
 */
module.exports = router;
