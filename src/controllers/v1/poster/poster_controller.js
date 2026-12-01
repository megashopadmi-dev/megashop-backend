const Poster = require("../../../mongo/models/poster");
const { validationResult } = require("express-validator");

const createPoster = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { name, image } = req.body;
    console.log(name, image);
    await Poster.create({
      name,
      image,
    });
    res.status(200).send({ status: "OK", message: "Poster successfully created" });
  } catch (error) {
    console.log("error: ", error);
    res.status(500).send({ status: "ERROR", message: "Error creating poster" });
  }
};

const getAll = async (req, res) => {
  try {
    const poster = await Poster.find({
      available: true,
    });
    console.log(poster);
    res.send({ status: "OK", data: poster });
  } catch (error) {
    console.log("error: ", error);
    res.status(500).send({ status: "ERROR", message: "Error getting poster" });
  }
};

const getAllAdmin = async (req, res) => {
  try {
    const poster = await Poster.find();
    console.log(poster);
    res.send({ status: "OK", data: poster });
  } catch (error) {
    console.log("error: ", error);
    res.status(500).send({ status: "ERROR", message: "Error getting poster" });
  }
};

const getOne = async (req, res) => {
  try {
    const { id } = req.params;
    const poster = await Poster.findOne({
      _id: id,
      available: true,
    });
    if (poster !== null) {
      res.send({ status: "OK", data: poster });
    } else {
      res.send({ status: "OK", data: {} });
    }
  } catch (error) {
    console.log("error: ", error);
    res.status(500).send({ status: "ERROR", message: "Error getting poster" });
  }
};

const getOneAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const poster = await Poster.findOne({
      _id: id,
    });
    res.send({ status: "OK", data: poster });
  } catch (error) {
    cconsole.log("error: ", error);
    res.status(500).send({ status: "ERROR", message: "Error getting poster" });
  }
};

const updatePoster = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { id } = req.params;
    const { name, image, available} = req.body;
    const poster = await Poster.findOneAndUpdate(
      {
        _id: id,
      },
      {
        name,
        image,
        available
      }
    );
    res.status(200).send({ status: "OK", message: "Poster updated successfully"});
  } catch (error) {
    console.log("error: ", error);
    res.status(500).send({ status: "ERROR", message: "Error updating poster"});
  }
};

const deletePoster = async (req, res) => {
  try {
    const { id } = req.params;
    const poster = await Poster.deleteOne({
      _id: id,
    });
    res.status(200).send({ status: "OK", message: "Poster saccessfully deleted" });
  } catch (error) {
    console.log("error: ", error);
    res.status(500).send({ status: "ERROR", message: "Error deleting poster"});
  }
};

module.exports = {
  createPoster,
  getAll,
  getAllAdmin,
  getOne,
  getOneAdmin,
  updatePoster,
  deletePoster,
};
