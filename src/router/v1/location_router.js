const express = require("express");
const locationController = require("../../controllers/v1/location/location_controller");
const { param, body } = require("express-validator");
const {
  checkIfAuthenticated,
  checkIfAdmin,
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

const validId = param("id").isMongoId().withMessage("Identificador no válido");
const validLocation = [
  body("latitude")
    .isFloat({ min: -90, max: 90 })
    .withMessage("La latitud no es válida")
    .toFloat(),
  body("longitude")
    .isFloat({ min: -180, max: 180 })
    .withMessage("La longitud no es válida")
    .toFloat(),
  body("mainStreet")
    .isString()
    .trim()
    .isLength({ min: 1, max: 200 })
    .withMessage("Ingrese la dirección o referencia"),
];

router.post(
  "/createAdmin/:id",
  [checkIfAuthenticated, checkIfAdmin],
  [validId, ...validLocation],
  locationController.createLocationAdmin
);

router.put(
  "/updateAdmin/:id",
  [checkIfAuthenticated, checkIfAdmin],
  [validId, ...validLocation],
  locationController.updateLocationAdmin
);

router.delete(
  "/deleteAdmin/:id",
  [checkIfAuthenticated, checkIfAdmin],
  [validId],
  locationController.deleteLocationAdmin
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
