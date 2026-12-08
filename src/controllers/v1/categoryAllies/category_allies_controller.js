const CategoryAllies = require("../../../mongo/models/categoryAllies");
const Allies = require("../../../mongo/models/allies");
const { validationResult } = require("express-validator");

const createCategoryAllies = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { name, description, available, image } = req.body;
    await CategoryAllies.create({
      name,
      description,
      available,
      image,
    });
    res.send({
      status: "OK",
      message: "Category Aliado created successfully ",
    });
  } catch (error) {
    console.log("error: ", error);
    res
      .status(500)
      .send({ status: "ERROR", message: "Error creating category aliado" });
  }
};

const getAll = async (req, res) => {
  try {
    const categories = await CategoryAllies.find({
      available: true,
    }).sort("name");
    res.send({
      status: "OK",
      data: categories,
      message: "Category saccessfull found",
    });
  } catch (error) {
    console.log("error: ", error);
    res
      .status(500)
      .send({ status: "ERROR", message: "Error getting categories" });
  }
};

const getAllAdmin = async (req, res) => {
  try {
    const category = await CategoryAllies.find();
    res.send({
      status: "OK",
      data: category,
      message: "Category saccessfull found for Admin",
    });
  } catch (error) {
    console.log("error: ", error);
    res
      .status(500)
      .send({ status: "ERROR", message: "Error getting categories for Admin" });
  }
};

const getOne = async (req, res) => {
  try {
    const { id } = req.params;
    const category = await CategoryAllies.findOne({
      _id: id,
      available: true,
    });
    if (category !== null) {
      res.send({
        status: "OK",
        data: category,
        message: "Category saccessfull found",
      });
    } else {
      res.send({ status: "OK", data: {} });
    }
  } catch (error) {
    console.log("error: ", error);
    res
      .status(500)
      .send({ status: "ERROR", message: "Error getting category" });
  }
};

const getOneAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const category = await CategoryAllies.findOne({
      _id: id,
    });
    res.send({
      status: "OK",
      data: category,
      message: "Category saccessfull found for Admin",
    });
  } catch (error) {
    console.log("error: ", error);
    res
      .status(500)
      .send({ status: "ERROR", message: "Error getting category for Admin" });
  }
};

const updateCategory = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { id } = req.params;
    const { name, description, image, available } = req.body;
    const category = await CategoryAllies.findOneAndUpdate(
      {
        _id: id,
      },
      {
        name,
        description,
        image,
        available,
      }
    );
    res.send({ status: "OK", message: "category saccessfully updated" });
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .send({ status: "ERROR", message: "error updating category" });
  }
};

const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    // No dejar aliados huérfanos: primero hay que moverlos de categoría
    const alliesCount = await Allies.countDocuments({ category: id });
    if (alliesCount > 0) {
      return res.status(409).send({
        status: "ERROR",
        message: `La categoría tiene ${alliesCount} aliado(s). Muévalos a otra categoría antes de eliminarla.`,
      });
    }
    const category = await CategoryAllies.deleteOne({
      _id: id,
    });
    res.send({ status: "OK", message: "category saccessfully deleted" });
  } catch (error) {
    console.log(Error);
    res
      .status(500)
      .send({ status: "ERROR", message: "Error deleting category" });
  }
};

module.exports = {
  createCategoryAllies,
  getAll,
  getAllAdmin,
  getOne,
  getOneAdmin,
  updateCategory,
  deleteCategory,
};
