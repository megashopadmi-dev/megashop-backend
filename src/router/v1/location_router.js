const express = require("express");
const locationController = require("../../controllers/v1/location/location_controller");
const { check, body } = require("express-validator");
const {
  checkIfAuthenticated,
  checkIfAliado,
} = require("../../middlewares/auth");

const router = express.Router();

router.post(
  "/create/:id",
  [checkIfAuthenticated, checkIfAliado],
  [
    body("latitude").not().isEmpty().withMessage("latitude field is required"),
    body("longitude")
      .not()
      .isEmpty()
      .withMessage("longitude field is required"),
    body("mainStreet")
      .not()
      .isEmpty()
      .withMessage("mainStreet field is required"),
  ],
  locationController.createLocation
);

router.put(
  "/update/:id",
  [checkIfAuthenticated, checkIfAliado],
  [
    body("latitude").not().isEmpty().withMessage("latitude field is required"),
    body("longitude")
      .not()
      .isEmpty()
      .withMessage("longitude field is required"),
    body("mainStreet")
      .not()
      .isEmpty()
      .withMessage("mainStreet field is required"),
  ],
  locationController.updateLocation
);

router.put(
  "/delete",
  [checkIfAuthenticated, checkIfAliado],
  locationController.deleteLocation
);

module.exports = router;

/**
 * @swagger
 * tags:
 *  name: Location
 *  description: main operations for locations
 * /location/create:
 *  post:
 *       tags: [Location]
 *       summary: Create a new location
 * /location/update/{id}:
 *  put:
 *       tags: [Location]
 *       summary: Update the location
 * /location/delete/{id}:
 *  delete:
 *       tags: [Location]
 *       summary: Delete the location
 */
