const express = require("express");
const dashboardController = require("../../controllers/v1/dashboard/dashboard_controller");
const {
  checkIfAuthenticated,
  checkIfAdmin,
} = require("../../middlewares/auth");

const router = express.Router();

router.get(
  "/getAllService",
  [checkIfAuthenticated],
  dashboardController.getAllServiceMegashop
);

module.exports = router;
/**
 * @swagger
 * tags:
 *  name: Dashboard
 *  description: main operations for dashboard
 * /dashboard/getAllService:
 *  get:
 *       tags: [Dashboard]
 *       summary: Get all services megashop
 */