const Brand = require("../../../mongo/models/brandProducts");
const { validationResult } = require("express-validator");

const createBrand = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { name } = req.body;
    const brand = await Brand.create({
      name,
    });
    res.status(200).send({
      status: "OK",
      message: "Poster successfully created",
      data: brand,
    });
  } catch (error) {
    console.log("error: ", error);
    res.status(500).send({ status: "ERROR", message: "Error creating poster" });
  }
};

const getAll = async (req, res) => {
  try {
    const brand = await Brand.find();
    res.send({ status: "OK", data: brand });
  } catch (error) {
    console.log("error: ", error);
    res.status(500).send({ status: "ERROR", message: "Error getting brand" });
  }
};

const getOne = async (req, res) => {
  try {
    const { idBrand } = req.params;
    const brand = await Brand.findOne({
      _id: id,
    });
    res.send({ status: "OK", data: poster });
  } catch (error) {
    console.log("error: ", error);
    res.status(500).send({ status: "ERROR", message: "Error getting poster" });
  }
};

const updateBrand = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { idBrand } = req.params;
    const { name } = req.body;
    const poster = await Brand.findOneAndUpdate(
      {
        _id: idBrand,
      },
      {
        name,
      }
    );
    res.send({ status: "OK", message: "Brand product updated successfully" });
  } catch (error) {
    console.log("error: ", error);
    res.status(500).send({ status: "ERROR", message: "Error updating poster" });
  }
};

const deleteBrand = async (req, res) => {
  try {
    const { idBrand } = req.params;
    const poster = await Brand.deleteOne({
      _id: idBrand,
    });
    res.send({ status: "OK", message: "Brand product saccessfully deleted" });
  } catch (error) {
    console.log("error: ", error);
    res.status(500).send({ status: "ERROR", message: "Error deleting poster" });
  }
};

module.exports = {
  createBrand,
  getAll,
  getOne,
  updateBrand,
  deleteBrand,
};
