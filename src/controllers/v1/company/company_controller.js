const Company = require("../../../mongo/models/company");
const { validationResult } = require("express-validator");

const createCompany = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const {
      logo,
      phone,
      email,
      facebook,
      whatsapp,
      instagram,
      twitter,
      policiesPrivacy,
      termsAndConditions,
    } = req.body;
    await Company.create({
      logo,
      phone,
      email,
      facebook,
      whatsapp,
      instagram,
      twitter,
      policiesPrivacy,
      termsAndConditions,
    });
    res.send({ status: "OK", message: "Company successfully created" });
  } catch (error) {
    console.log("error: ", error);
    res
      .status(500)
      .send({ status: "ERROR", message: "Error creating company" });
  }
};

const getAll = async (req, res) => {
  try {
    const company = await Company.find();
    res.send({
      status: "OK",
      data: company,
      message: "Company saccessfull found",
    });
  } catch (error) {
    console.log("error: ", error);
    res.status(500).send({ status: "ERROR", message: "Error getting company" });
  }
};

const getTermAndConditions = async (req, res) => {
  try {
    const company = await Company.find({});
    res.send({
      status: "OK",
      data: company[0].termsAndConditions,
      message: "Company saccessfull found",
    });
  } catch (error) {
    console.log("error: ", error);
    res.status(500).send({ status: "ERROR", message: "Error getting company" });
  }
};

const getPoliciesPrivacy = async (req, res) => {
  try {
    const company = await Company.find({});
    res.send({
      status: "OK",
      data: company[0].policiesPrivacy,
      message: "Company saccessfull found",
    });
  } catch (error) {
    console.log("error: ", error);
    res.status(500).send({ status: "ERROR", message: "Error getting company" });
  }
};

const updateCompany = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { id } = req.params;
    const {
      logo,
      phone,
      email,
      facebook,
      whatsapp,
      instagram,
      twitter,
      termAndConditions,
    } = req.body;
    const company = await Company.findOneAndUpdate(
      {
        _id: id,
      },
      {
        logo,
        phone,
        email,
        facebook,
        whatsapp,
        instagram,
        twitter,
        termAndConditions,
      }
    );
    res.send({ status: "OK", message: "company updated saccessfully" });
  } catch (error) {
    console.log("error: ", error);
    res
      .status(500)
      .send({ status: "ERROR", message: "Error updating company" });
  }
};

const updateTermAndConditions = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { termsAndConditions } = req.body;
    const company = await Company.findOneAndUpdate(
      {},
      {
        termsAndConditions,
      }
    );
    res.send({
      status: "OK",
      message: "Terms and Conditions updated saccessfully",
    });
  } catch (error) {
    console.log("error: ", error);
    res
      .status(500)
      .send({ status: "ERROR", message: "Error updating company" });
  }
};

const updatePoliciesPrivacy = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { policiesPrivacy } = req.body;
    const company = await Company.findOneAndUpdate(
      {},
      {
        policiesPrivacy,
      }
    );
    res.send({
      status: "OK",
      message: "Policies privacy updated saccessfully",
    });
  } catch (error) {
    console.log("error: ", error);
    res
      .status(500)
      .send({ status: "ERROR", message: "Error updating company" });
  }
};

const deleteCompany = async (req, res) => {
  try {
    const { id } = req.params;
    const company = await Company.deleteOne({
      _id: id,
    });
    res.send({ status: "OK", message: "Company deleted saccessfully" });
  } catch (error) {
    console.log("error: ", error);
    res
      .status(500)
      .send({ status: "ERROR", message: "Error deleting company" });
  }
};

module.exports = {
  createCompany,
  getAll,
  getTermAndConditions,
  getPoliciesPrivacy,
  updateCompany,
  updateTermAndConditions,
  updatePoliciesPrivacy,
  deleteCompany,
};
