const express = require("express");
const { check, body } = require("express-validator");
const companyController = require("../../controllers/v1/company/company_controller");
const {
  checkIfAuthenticated,
  checkIfAdmin,
} = require("../../middlewares/auth");

const router = express.Router();

router.post(
  "/create",
  [checkIfAuthenticated, checkIfAdmin],
  [
    body("logo").not().isEmpty().withMessage("logo is field required"),
    body("phone").not().isEmpty().withMessage("phone is field required"),
    body("email").not().isEmpty().withMessage("email is field required"),
    body("facebook").not().isEmpty().withMessage("facebook is field required"),
    body("whatsapp").not().isEmpty().withMessage("whatsapp is field required"),
    body("instagram").not().isEmpty().withMessage("instagram is field required"),
    body("twitter").not().isEmpty().withMessage("twitter is field required"),
    body("termsAndConditions").not().isEmpty().withMessage("termsAndConditions is field required"),
  ],
  companyController.createCompany
);
router.get("/getAll", companyController.getAll);
router.get("/getTermAndConditions", companyController.getTermAndConditions);
router.get("/getPoliciesPrivacy", companyController.getPoliciesPrivacy);
router.put(
  "/update/:id",
  [checkIfAuthenticated],
  [
    body("logo").not().isEmpty().withMessage("logo is field required"),
    body("phone").not().isEmpty().withMessage("phone is field required"),
    body("email").not().isEmpty().withMessage("email is field required"),
    body("facebook").not().isEmpty().withMessage("facebook is field required"),
    body("whatsapp").not().isEmpty().withMessage("whatsapp is field required"),
    body("instagram")
      .not()
      .isEmpty()
      .withMessage("instagram is field required"),
    body("twitter").not().isEmpty().withMessage("twitter is field required"),
    body("termsAndConditions")
      .not()
      .isEmpty()
      .withMessage("termsAndConditions is field required"),
  ],
  companyController.updateCompany
);

router.put(
  "/updateTermAndConditions",
  [checkIfAuthenticated, checkIfAdmin],
  companyController.updateTermAndConditions
);
router.put(
  "/updatePoliciesPrivacy",
  [checkIfAuthenticated, checkIfAdmin],
  companyController.updatePoliciesPrivacy
);

router.delete(
  "/delete/:id",
  [checkIfAuthenticated, checkIfAdmin],
  companyController.deleteCompany
);

module.exports = router;

/**
 * @swagger
 * tags:
 *  name: Company
 *  description: main operations for Company
 * /company/getTermAndConditions:
 *  get:
 *       tags: [Company]
 *       summary: Obtained Terms and conditions 
 * /company/getPoliciesPrivacy:
 *  get:
 *       tags: [Company]
 *       summary: Obtained Policies Privacy
 * /company/updateTermAndConditions:
 *  put:
 *       tags: [Company]
 *       summary: Updated Terms and conditions 
 * /company/updatePoliciesPrivacy:
 *  put:  
 *       tags: [Company]
 *       summary: Update Policies Privacy
*/