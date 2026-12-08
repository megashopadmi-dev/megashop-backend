const express = require("express");
const userController = require("../../controllers/v1/user/user_controller");
const {
  checkIfAuthenticated,
  checkIfAdmin,
} = require("../../middlewares/auth");
const { check, body } = require("express-validator");

const router = express.Router();

router.get("/me", checkIfAuthenticated, userController.user);

// Cambia la foto de perfil del usuario que tiene la sesión iniciada
router.put(
  "/me/photo",
  checkIfAuthenticated,
  [
    body("imageProfile")
      .isURL({ protocols: ["https"], require_protocol: true })
      .withMessage("imageProfile debe ser una URL https"),
  ],
  userController.updateMyPhoto
);

router.post(
  "/createAdmin",
  [
    body("email").not().isEmpty().withMessage("name is field required"),
    body("password").not().isEmpty().withMessage("password is field required"),
    body("phone").not().isEmpty().withMessage("phone is field required"),
    body("name").not().isEmpty().withMessage("name is field required"),
    body("lastName").not().isEmpty().withMessage("lastName is field required"),
    body("cedula").not().isEmpty().withMessage("cedula is field required"),
    body("city").not().isEmpty().withMessage("city is field required"),
    body("role").not().isEmpty().withMessage("role is field required"),
  ],
  userController.createAdmin
);

router.post(
  "/createUser",
  [checkIfAuthenticated, checkIfAdmin],
  [
    body("email").not().isEmpty().withMessage("name is field required"),
    //body("password").not().isEmpty().withMessage("password is field required"),
    body("phone").not().isEmpty().withMessage("phone is field required"),
    body("name").not().isEmpty().withMessage("name is field required"),
    body("lastName").not().isEmpty().withMessage("lastName is field required"),
    body("cedula").not().isEmpty().withMessage("cedula is field required"),
    body("province").not().isEmpty().withMessage("province is field required"),
    body("city").not().isEmpty().withMessage("city is field required"),
    //body("role").not().isEmpty().withMessage("role is field required"),
  ],
  userController.createUser
);

router.get("/getUsers", userController.getUsers);

router.get("/getOneUser/:id", userController.getOneUser);

router.get("/getUserProfile/:uid", userController.getUserProfile);

router.put(
  "/update/:idUser",
  [
    body("name").not().isEmpty().withMessage("name is field required"),
    body("imageProfile")
      .not()
      .isEmpty()
      .withMessage("imageProfile is field required"),
    body("lastName").not().isEmpty().withMessage("lastName is field required"),
    body("cedula").not().isEmpty().withMessage("cedula is field required"),
  ],
  userController.updateUser
);

router.delete(
  "/delete/:idUser",
  [checkIfAuthenticated, checkIfAdmin],
  userController.deleteUser
);

router.delete(
  "/deleteUserAlly/:idUser",
  [checkIfAuthenticated, checkIfAdmin],
  userController.deleteUserAlly
);

module.exports = router;

/**
 * @swagger
 * tags:
 *  name: User
 *  description: main operations for locations
 * /user/createAdmin:
 *  post:
 *       tags: [User]
 *       summary: Create a new user administrator
 * /user/createUser:
 *  post:
 *       tags: [User]
 *       summary: Create a new User Normal
 * /user/getUsers:
 *  get:
 *       tags: [User]
 *       summary: Get all users
 * /user/getOneUser/{id}:
 *  get:
 *       tags: [User]
 *       summary: Get user by ID
 * /user/getUserProfile/{uid}:
 *  get:
 *       tags: [User]
 *       summary: Get user profile by uid
 * /user/update/{id}:
 *  put:
 *       tags: [User]
 *       summary: Update the User DB and Firebase
 * /user/delete/{idUser}:
 *  delete:
 *       tags: [User]
 *       summary: Delete the User DB and Firebase
 * /user/deleteUserAlly/{idUser}:
 *  delete:
 *       tags: [User]
 *       summary: Eliminates the allied user and its related allied establishment, products and locations
 */
