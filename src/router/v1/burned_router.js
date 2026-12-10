const express = require("express");
const { check, body } = require("express-validator");
const burnedController = require("../../controllers/v1/burned/burned_controller");
const burnedRequestController = require("../../controllers/v1/burned/burned_request_controller");
const {
  checkIfAuthenticated,
  checkIfAdmin,
} = require("../../middlewares/auth");

const router = express.Router();

router.post(
  "/create",
  //[checkIfAuthenticated, checkIfAdmin],
  [
    body("category").not().isEmpty().withMessage("category field is required"),
    body("name").not().isEmpty().withMessage("name field is required"),
    body("description").not().isEmpty().withMessage("description field is required"),
    body("image").not().isEmpty().withMessage("image field is required"),
    body("price").not().isEmpty().withMessage("pricePvp field is required"),
    body("include").not().isEmpty().withMessage("include field is required"),
    body("whatsapp").not().isEmpty().withMessage("whatsapp field is required"),
    body("stateFunctional").not().isEmpty().withMessage("stateFunctional field is required"),
    body("stateFisico").not().isEmpty().withMessage("stateFisico field is required"),
    body("usageTime").not().isEmpty().withMessage("usageTime field is required"),
  ],
  burnedController.createBurned
);
// Solicitudes de personas que quieren vender su seminuevo (revisión previa)
router.post("/request", [checkIfAuthenticated], burnedRequestController.createRequest);
router.get("/requests/mine", [checkIfAuthenticated], burnedRequestController.getMyRequests);
router.get("/requests", [checkIfAuthenticated, checkIfAdmin], burnedRequestController.getAllRequests);
router.put(
  "/requests/:id/state",
  [checkIfAuthenticated, checkIfAdmin],
  burnedRequestController.updateRequestState
);
router.post(
  "/requests/:id/publish",
  [checkIfAuthenticated, checkIfAdmin],
  burnedRequestController.publishRequest
);

router.get("/getAll", burnedController.getAll);
router.get(
  "/getAllAdmin",
  [checkIfAuthenticated, checkIfAdmin],
  burnedController.getAllAdmin
);
router.get("/getOne/:id", burnedController.getOne);
router.get(
  "/getOneAdmin/:id",
  [checkIfAuthenticated, checkIfAdmin],
  burnedController.getOneAdmin
);
router.put(
  "/update/:id",
  [checkIfAuthenticated],
  [checkIfAdmin],
  [
    body("idCategory").not().isEmpty().withMessage("idCategory field is required"),
    body("name").not().isEmpty().withMessage("name field is required"),
    body("description").not().isEmpty().withMessage("description field is required"),
    body("available").not().isEmpty().withMessage("available field is required"),
    body("image").not().isEmpty().withMessage("image field is required"),
    body("price").not().isEmpty().withMessage("pricePvp field is required"),
    body("include").not().isEmpty().withMessage("include field is required"),
    body("whatsapp").not().isEmpty().withMessage("whatsapp field is required"),
    body("stateFunctional").not().isEmpty().withMessage("stateFunctional field is required"),
    body("stateFisico").not().isEmpty().withMessage("stateFisico field is required"),
    body("usageTime").not().isEmpty().withMessage("usageTime field is required"),
  ],
  burnedController.updateBurned
);
router.delete(
  "/delete/:id",
  [checkIfAuthenticated],
  [checkIfAdmin],
  burnedController.deleteBurned
);
/**
 * @swagger
 * tags:
 *  name: Burned
 *  description: main operations for burned
 * /burned/create:
 *  post:
 *       tags: [Burned]
 *       summary: Create a new burned
 * /burned/getAll:
 *  get:
 *       tags: [Burned]
 *       summary: Returns all burned
 * /burned/getAllAdmin:
 *  get:
 *       tags: [Burned]
 *       summary: Returns all
 * /burned/getOne/{id}:
 *  get:
 *       tags: [Burned]
 *       summary: Returns one burned by ID
 * /burned/getOneAdmin/{id}:
 *  get:
 *       tags: [Burned]
 *       summary: Returns one burned by ID active and inactive for Admin
 * /burned/update/{id}:
 *  put:
 *       tags: [Burned]
 *       summary: Update one burned by ID
 * /burned/delete/{id}:
 *  delete:
 *       tags: [Burned]
 *       summary: Delete one burned by ID
 */
module.exports = router;
