const express = require("express");
const { check, body } = require("express-validator");
const allies_controller = require("../../controllers/v1/allies/allies_controller");
const {
  checkIfAuthenticated,
  checkIfAdmin,
  checkIfAliado,
} = require("../../middlewares/auth");

const router = express.Router();

router.post(
  "/create",
  [checkIfAuthenticated, checkIfAliado],
  [
    body("user").not().isEmpty().withMessage("user field is required"),
    body("category").not().isEmpty().withMessage("category field is required"),
    body("name").not().isEmpty().withMessage("name field is required"),
    body("imageProfile")
      .not()
      .isEmpty()
      .withMessage("imageProfile field is required"),
    body("imageCover")
      .not()
      .isEmpty()
      .withMessage("imageCover field is required"),
    body("facebook").not().isEmpty().withMessage("facebook field is required"),
    body("instagram")
      .not()
      .isEmpty()
      .withMessage("instagram field is required"),
    body("whatsapp").not().isEmpty().withMessage("twitter field is required"),
    body("direction")
      .not()
      .isEmpty()
      .withMessage("direction field is required"),
  ],
  allies_controller.createAllies
);

router.get("/getAll", allies_controller.getAll);

router.get(
  "/getAllAdmin",
  [checkIfAuthenticated, checkIfAdmin],
  allies_controller.getAllAdmin
);

router.get("/getByIdCategory/:id", allies_controller.getAllByIdCategory);

router.get("/getOne/:id", allies_controller.getOne);

router.get(
  "/getOneAdmin/:id",
  [checkIfAuthenticated, checkIfAdmin],
  allies_controller.getOneAdmin
);

router.get(
  "/getOneByUser/:id",
  [checkIfAuthenticated, checkIfAliado],
  allies_controller.getOneByUser
);

router.put(
  "/update/:id",
  [checkIfAuthenticated, checkIfAliado],
  [
    body("name").not().isEmpty().withMessage("El nombre es requerido"),
    body("category")
      .isMongoId()
      .withMessage("Seleccione una categoría válida"),
    body("description")
      .optional()
      .isLength({ max: 600 })
      .withMessage("La descripción admite máximo 600 caracteres"),
  ],
  allies_controller.updateAllies
);

router.put(
  "/updateAdmin/:id",
  [checkIfAuthenticated, checkIfAdmin],
  [
    body("name").optional().not().isEmpty().withMessage("El nombre es requerido"),
    body("category")
      .optional()
      .isMongoId()
      .withMessage("Seleccione una categoría válida"),
    body("description")
      .optional()
      .isLength({ max: 600 })
      .withMessage("La descripción admite máximo 600 caracteres"),
  ],
  allies_controller.updateAlliesAdmin
);

router.put(
  "/updateState/:id",
  [checkIfAuthenticated],
  [checkIfAdmin],
  [body("state").not().isEmpty().withMessage("state field is required")],
  allies_controller.updateState
);

router.delete(
  "/delete/:id",
  [checkIfAuthenticated, checkIfAliado],
  allies_controller.deleteAllies
);

router.delete(
  "/deleteAdmin/:id",
  [checkIfAuthenticated, checkIfAdmin],
  allies_controller.deleteAllies
);

module.exports = router;

/**
 * @swagger
 * tags:
 *  name: Allies
 *  description: main operations for allies
 * /allies/create:
 *  post:
 *       tags: [Allies]
 *       summary: Create a new allies
 *       requestBody:
 *         description: allies object that needs to be added to the store
 *         $ref: '#/components/requestBodies/AlliesBody'
 *       responses:
 *         '200':
 *           description: allies created successfully
 * /allies/getAll:
 *  get:
 *       tags: [Allies]
 *       summary: Returns all allies
 * /allies/getAllAdmin:
 *  get:
 *       tags: [Allies]
 *       summary: Returns all active and inactive allies for admin
 * /allies/getOne/{id}:
 *  get:
 *       tags: [Allies]
 *       summary: Returns one allies by ID
 *       parameters:
 *         - in: path
 *           name: alliesID
 *           schema:
 *             type: string
 *           required: true
 *           description: Alphanumeric ID of the user to get
 * /allies/getOneAdmin/{id}:
 *  get:
 *       tags: [Allies]
 *       summary: Returns one allies by ID active or inactive for admin
 *       parameters:
 *         - in: path
 *           name: alliesID
 *           schema:
 *             type: string
 *           required: true
 *           description: Alphanumeric ID of the affiliate to get
 * /allies/update/{id}:
 *  put:
 *       tags: [Allies]
 *       summary: Update one allies by ID
 *       requestBody:
 *         description: Allies object that needs to be update to the store
 *         $ref: '#/components/requestBodies/AlliesBody'
 * /allies/delete/{id}:
 *  delete:
 *       tags: [Allies]
 *       summary: Delete one allies by ID
 * components:
 *   requestBodies:
 *     AlliesBody:
 *       description: A JSON object containing affiliate information
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Allies'
 *   schemas:
 *     Allies:
 *       type: object
 *       properties:
 *         name:
 *             type: string
 *         image:
 *             type: string
 *         facebook:
 *             type: string
 *         instagram:
 *             type: string
 *         twitter:
 *             type: string
 *         state:
 *             type: boolean
 *             default: true
 *
 */
