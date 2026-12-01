const Banner = require("../../../mongo/models/banner");
const { validationResult } = require("express-validator");

const createBanner = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, description, image } = req.body;
    await Banner.create({
      name,
      description,
      image,
    });
    res
      .status(200)
      .send({ status: "OK", message: "Banner created successfully" });
  } catch (error) {
    console.log("error: ", error);
    res.status(500).send({ status: "ERROR", message: "Error creating banner" });
  }
};

const getAll = async (req, res) => {
  try {
    const banner = await Banner.find({
      state: true,
    });
    res.send({
      status: "OK",
      data: banner,
      message: "Banner saccessfull found",
    });
  } catch (error) {
    console.log("error: ", error);
    res.status(500).send({ status: "ERROR", message: "Error getting banner" });
  }
};

const getAllAdmin = async (req, res) => {
  try {
    const banner = await Banner.find();
    res.send({
      status: "OK",
      data: banner,
      message: "Banner saccessfull found",
    });
  } catch (error) {
    console.log("error: ", error);
    res.status(500).send({ status: "ERROR", message: "Error get banner" });
  }
};

const getOne = async (req, res) => {
  try {
    const { id } = req.params;
    const banner = await Banner.findOne({
      _id: id,
      state: true,
    });
    if (banner !== null) {
      res.send({
        status: "OK",
        data: banner,
        message: "Banner saccessfull found",
      });
    } else {
      res
        .status(400)
        .send({ status: "OK", data: {}, message: "banner not found" });
    }
  } catch (error) {
    console.log("error: ", error);
    res.status(500).send({ status: "ERROR", message: "Error getting banner" });
  }
};

const getOneAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const banner = await Banner.findOne({
      _id: id,
    });
    res.send({ status: "OK", data: banner });
  } catch (error) {
    console.log("error: ", error);
    res.status(500).send({ status: "ERROR", message: "Error getting banner" });
  }
};

const updateBanner = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { id } = req.params;
    const { name, description, image, state } = req.body;
    const banner = await Banner.findOneAndUpdate(
      {
        _id: id,
      },
      {
        name,
        description,
        image,
        state,
      }
    );
    res.send({ status: "OK", message: "Banner updated successfully" });
  } catch (error) {
    console.log("error: ", error);
    res.status(500).send({ status: "ERROR", message: "Error updating banner" });
  }
};

const deleteBanner = async (req, res) => {
  try {
    const { id } = req.params;
    const banner = await Banner.deleteOne({
      _id: id,
    });
    res.send({ status: "OK", message: "Banner removed successfully" });
  } catch (error) {
    console.log("error: ", error);
    res.status(500).send({ status: "ERROR", message: "Error deleting banner" });
  }
};
module.exports = {
  createBanner,
  getAll,
  getAllAdmin,
  getOne,
  getOneAdmin,
  updateBanner,
  deleteBanner,
};
