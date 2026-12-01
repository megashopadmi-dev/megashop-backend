const Promotion = require("../../../mongo/models/promotion");
const Product = require("../../../mongo/models/product");

const dayjs = require("dayjs");
const utc = require("dayjs/plugin/utc");
const timezone = require("dayjs/plugin/timezone");
const advanced = require("dayjs/plugin/advancedFormat");

const { validationResult } = require("express-validator");

const createPromotion = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const {
      product,
      name,
      description,
      image,
      timeStart,
      timeFinish,
      state,
      value,
      typePromotion,
    } = req.body;
    const promo = await Promotion.create({
      product,
      name,
      description,
      image,
      timeStart,
      timeFinish,
      state,
      value,
      typePromotion,
    });
    await Product.findOneAndUpdate(
      {
        _id: product,
      },
      {
        promotion: promo._id,
      }
    );

    res.send({ status: "OK", message: "Promotion created sucessfull" });
  } catch (error) {
    console.log("error: ", error);
    res
      .status(500)
      .send({ status: "ERROR", message: "Error created promotion" });
  }
};

const getAll = async (req, res) => {
  try {
    dayjs.extend(timezone);
    dayjs.extend(utc);
    dayjs.extend(advanced);
    const dateNow = new dayjs().tz("America/Guayaquil");

    const promotions = await Promotion.find(
      {
        state: true,
        timeFinish: { $gte: dateNow.format("YYYY-MM-DD") },
        timeStart: { $lte: dateNow.format("YYYY-MM-DD") },
      },
      {
        createdAt: 0,
        updatedAt: 0,
      }
    ).populate("product", {
      createdAt: 0,
      updatedAt: 0,
    });
    res.send({ status: "OK", data: promotions, message: "Products found"});
  } catch (error) {
    res.status(500).send({ status: "ERROR", message: "Error getting products"});
  }
};

const getAllAdmin = async (req, res) => {
  try {
    const promotions = await Promotion.find().populate("product", {
      createdAt: 0,
      updatedAt: 0,
    });
    res.send({ status: "OK", data: promotions, message: "Products found"});
  } catch (error) {
    res.status(500).send({status: "ERROR", message: "Error getting product"});
  }
};

const getOne = async (req, res) => {
  try {
    const { id } = req.params;
    const promotion = await Promotion.findOne({
      _id: id,
      state: true,
    }).populate("product", {
      createdAt: 0,
      updatedAt: 0,
    });
    if (promotion != null) {
      res.send({ status: "OK", data: promotion, message: "Product found"});
    } else {
      res.send({ status: "OK", data: {} });
    }
  } catch (error) {
    console.log(error);
    res.status(500).send({ status: "ERROR", message: "Error getting product"});
  }
};

const getOneAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const promotion = await Promotion.findOne({
      _id: id,
    }).populate("product", {
      createdAt: 0,
      updatedAt: 0,
    });
    res.send({ status: "OK", data: promotion, message: "Product found"});
  } catch (error) {
    console.log(error);
    res.status(500).send({ status: "ERROR", message: "Error getting product for Admin"});
  }
};

const updatePromotion = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      idProduct,
      name,
      description,
      image,
      timeStart,
      timeFinish,
      state,
      value,
      typePromotion,
    } = req.body;
    const promotion = await Promotion.findOneAndUpdate(
      {
        _id: id,
      },
      {
        product: idProduct,
        name,
        description,
        image,
        timeStart,
        timeFinish,
        state,
        value,
        typePromotion,
      }
    );
    res.send({ status: "OK", data: promotion, message: "Promotion saccessfull updated"});
  } catch (error) {
    console.log(error);
    res.status(500).send({ status: "ERROR", message: "Error updating promotion"});
  }
};

const deletePromotion = async (req, res) => {
  try {
    const { id } = req.params;
    const promotion = await Promotion.deleteOne({
      _id: id,
    });
    res.send({ status: "OK", message: "Promotion saccessfull deleted"});
  } catch (error) {
    console.log("error: ", error);
    res.status(500).send({ status: "ERROR", message: "Error deleting product"});
  }
};

module.exports = {
  createPromotion,
  getAll,
  getAllAdmin,
  getOne,
  getOneAdmin,
  updatePromotion,
  deletePromotion,
};
