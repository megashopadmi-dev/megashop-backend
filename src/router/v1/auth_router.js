const express = require("express");
const authController = require("../../controllers/v1/auth/auth_controller");
const { check, body } = require("express-validator");
const { checkIfAuthenticated } = require("../../middlewares/auth");

const router = express.Router();

router.post("/register", authController.registerUser);
router.post("/login", authController.loginUser);
router.post("/refresh", authController.refreshToken);
router.post("/restartPassword", authController.restartPassword);
router.post(
  "/updatePassword",
  [checkIfAuthenticated],
  authController.updatePassword
);
router.post("/emailverified", authController.emailVerified);

module.exports = router;

/**
 * @swagger
 * tags:
 *  name: Auth
 *  description: main operations for Auth
 * /auth/register:
 *  post:
 *       tags: [Auth]
 *       summary: Create a new user client
 * /auth/login:
 *  post:
 *       tags: [Auth]
 *       summary: Login user
 * /auth/restartPassword:
 *  post:
 *       tags: [Auth]
 *       summary: restart password by email
 * /user/updatePassword:
 *  post:  
 *       tags: [User]
 *       summary: Update the User DB and Firebase
*/