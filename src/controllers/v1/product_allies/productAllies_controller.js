const Product = require("../../../mongo/models/product_allies");
const User = require("../../../mongo/models/user");

const { validationResult } = require("express-validator");

const createProduct = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const {
      allies,
      name,
      image,
      description
    } = req.body;
    await Product.create({
      allies: allies,
      name,
      image,
      description
    });
    res.send({ status: "OK", message: "Product created sucessfull" });
  } catch (error) {
    console.log("error: ", error);
    res.status(500).send({ status: "ERROR", message: "Error creating product" });
  }
};

const getAll = async (req, res) => {
  try {
    const { id } = req.params;
    const products = await Product.find(
      {
        allies: id,
        available: true,
      },
      {
        createdAt: 0,
        updatedAt: 0,
      }
    )
    res.send({ status: "OK", data: products });
  } catch (error) {
    console.log("error: ", error);
    res.status(500).send({ status: "ERROR", message: "Error getting products" });
  }
};

const getOne = async (req, res) => {
  try {
    const { id } = req.params;
    const products = await Product.findOne(
      {
        _id: id,
      },
      {
        createdAt: 0,
        updatedAt: 0,
      }
    )
    if (products !== null) {
      res.send({ status: "OK", data: products, message: "Product found"});
    } else {
      res.send({ status: "OK", data: {} });
    }
  } catch (error) {
    console.log(error);
    res.status(500).send({ status: "ERROR", message: "Error getting product"});
  }
};

const getAllAllies = async (req, res) => {
  try {
    const { id } = req.params;
    console.log("idallie", id);
    const products = await Product.find(
      {
        allies: id,
      },
      {
        createdAt: 0,
        updatedAt: 0,
      }
    )
    res.send({ status: "OK", data: products, message: "Products found"});
  } catch (error) {
    console.log("error: ", error);
    res.status(500).send({ status: "ERROR", message: "Error getting products" });
  }
};

const getOneAllies = async (req, res) => {
  try {
    const { id } = req.params;
    const products = await Product.findOne(
      {
        _id: id,
      },
      {
        createdAt: 0,
        updatedAt: 0,
      }
    )
    if (products !== null) {
      res.send({ status: "OK", data: products, message: "Product found"});
    } else {
      res.send({ status: "OK", data: {} });
    }
  } catch (error) {
    console.log(error);
    res.status(500).send({ status: "Error getting products" });
  }
};

const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      name,
      description,
      available,
      image,
    } = req.body;
    const product = await Product.findOneAndUpdate(
      {
        _id: id,
      },
      {
        name,
        description,
        available,
        $set: { image: image },
      }
    );
    res.send({ status: "OK", message: "Product saccessfull updated"});
  } catch (error) {
    console.log("error: ", error);
    res.status(500).send({ status: "ERROR", message: "Error updating product"});
  }
};

const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.deleteOne({
      _id: id,
    });
    res.send({ status: "OK", message: "Product saccesfull deleted"});
  } catch (error) {
    console.log(error);
    res.status(500).send({ status: "ERROR", message: "Error deleting product"});
  }
};

module.exports = {
  createProduct,
  getAll,
  getAllAllies,
  getOne,
  getOneAllies,
  updateProduct,
  deleteProduct,
};
