const Product = require("../../../mongo/models/product");
const User = require("../../../mongo/models/user");

const { validationResult } = require("express-validator");

const createProduct = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const {
      user,
      category,
      promotion,
      name,
      description,
      available,
      image,
      cant,
      brand,
      pricePvp,
      pricePartnetPercentage,
      pricePartnetValue,
      priceVipPercentage,
      priceVipValue,
      include,
      specifications,
    } = req.body;
    const product = await Product.create({
      user,
      category,
      promotion,
      name,
      description,
      available,
      image,
      cant,
      brand,
      pricePvp,
      pricePartnetPercentage,
      pricePartnetValue,
      priceVipPercentage,
      priceVipValue,
      include,
      specifications,
    });
    res.status(200).send({
      status: "OK",
      message: "Product saccessfully created",
      data: product,
    });
  } catch (error) {
    console.log("error: ", error);
    res
      .status(500)
      .send({ status: "ERROR", message: "Error creating product" });
  }
};

const getAll = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit, 10) || 10;
    const page = parseInt(req.query.page, 10) || 1;

    const myCustomLabels = {
      docs: "products",
    };
    // const sort = { sort: 'name' }

    const options = {
      populate: [
        { path: "category", select: "-createdAt -updatedAt" },
        {
          path: "promotion",
          select: "-timeStart -timeFinish -createdAt -updatedAt",
        },
      ],
      limit,
      page,
      customLabels: myCustomLabels,
      sort: { name: 1 },
    };
    const products = await Product.paginate(
      {
        available: true,
      },
      options
    );
    res.send({ status: "OK", data: products });
  } catch (error) {
    console.log("error: ", error);
    res.status(500).send({ status: "ERROR", message: "Error getting product" });
  }
};

const getOne = async (req, res) => {
  try {
    const { id } = req.params;
    const products = await Product.findOne({
      _id: id,
      available: true,
    })
      .populate("category", { createdAt: 0, updatedAt: 0 })
      .populate("promotion", {
        timeStart: 0,
        timeFinish: 0,
        createdAt: 0,
        updatedAt: 0,
      });
    if (products !== null) {
      res.send({ status: "OK", data: products });
    } else {
      res.send({ status: "OK", data: {} });
    }
  } catch (error) {
    console.log(error);
    res.status(500).send({ status: "ERROR", message: "Error getting product" });
  }
};

const getProductsByPrice = async (req, res) => {
  try {
    const { pricePvpMin, pricePvpMax, id } = req.body;
    const product = await Product.find(
      {
        category: id,
        pricePvp: { $gte: pricePvpMin, $lte: pricePvpMax },
      },
      {
        pricePartnetPercentage: 0,
        pricePartnetValue: 0,
        priceVipPercentage: 0,
        priceVipValue: 0,
      }
    )
      .populate("category", { createdAt: 0, updatedAt: 0 })
      .populate("promotion", {
        timeStart: 0,
        timeFinish: 0,
        createdAt: 0,
        updatedAt: 0,
      });
    res.send({ status: "OK", message: "filtered by price", data: product });
  } catch (error) {
    console.log("error: ", error);
    res
      .status(500)
      .send({ status: "ERROR", message: "Error getting product by price" });
  }
};

const getByIdCategoryPagination = async (req, res) => {
  try {
    const { id } = req.params;

    const limit = parseInt(req.query.limit, 10) || 10;
    const page = parseInt(req.query.page, 10) || 1;

    const myCustomLabels = {
      docs: "products",
    };
    // const sort = { sort: 'name' }
    const options = {
      populate: [
        { path: "category", select: "-createdAt -updatedAt" },
        {
          path: "promotion",
          select: "-timeStart -timeFinish -createdAt -updatedAt",
        },
      ],
      limit,
      page,
      customLabels: myCustomLabels,
      query: { category: id },
      sort: { name: 1 },
    };
    const products = await Product.paginate({ category: id }, options, {
      available: true,
    });
    res.send({ status: "OK", data: products });
  } catch (error) {
    console.log("error: ", error);
    res.status(500).send({ status: "ERROR", message: "Error getting product" });
  }
};

const getProductsByIdCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const products = await Product.find({
      category: id,
    })
      .populate("category", { createdAt: 0, updatedAt: 0 })
      .populate("promotion", {
        timeStart: 0,
        timeFinish: 0,
        createdAt: 0,
        updatedAt: 0,
      });
    res.send({ status: "OK", message: "filtered by category", data: products });
  } catch (error) {
    console.log("error: ", error);
    res
      .status(500)
      .send({ status: "ERROR", message: "Error getting product by category" });
  }
};

const getProductsByIdBrand = async (req, res) => {
  try {
    const { name } = req.params;
    const products = await Product.find({
      brand: name,
    })
      .populate("category", { createdAt: 0, updatedAt: 0 })
      .populate("promotion", {
        timeStart: 0,
        timeFinish: 0,
        createdAt: 0,
        updatedAt: 0,
      });
    res.send({ status: "OK", message: "filtered by category", data: products });
  } catch (error) {
    console.log("error: ", error);
    res
      .status(500)
      .send({ status: "ERROR", message: "Error getting product by category" });
  }
};

const getAllProductsRol = async (req, res) => {
  const { email } = req.body;
  try {
    if (!email) {
      try {
        const products = await Product.find(
          {},
          {
            pricePartnetPercentage: 0,
            pricePartnetValue: 0,
            priceVipPercentage: 0,
            priceVipValue: 0,
            createdAt: 0,
            updatedAt: 0,
          }
        )
          .populate("category", { createdAt: 0, updatedAt: 0 })
          .populate("promotion", {
            timeStart: 0,
            timeFinish: 0,
            createdAt: 0,
            updatedAt: 0,
          });
        res.send({ status: "OK", data: products });
      } catch (error) {
        console.log("error: ", error);
        res
          .status(500)
          .send({ status: "ERROR", message: "Error getting product by rol" });
      }
    } else {
      const user = await User.findOne({
        email: email,
      });

      if (user.role === "vip") {
        const products = await Product.find(
          {},
          {
            pricePartnetPercentage: 0,
            pricePartnetValue: 0,
            createdAt: 0,
            updatedAt: 0,
          }
        )
          .populate("category", { createdAt: 0, updatedAt: 0 })
          .populate("promotion", {
            timeStart: 0,
            timeFinish: 0,
            createdAt: 0,
            updatedAt: 0,
          });
        res.send({
          status: "OK",
          message: "filtered by user vip",
          data: products,
        });
      } else if (user.role === "partner") {
        const products = await Product.find(
          {},
          {
            priceVipPercentage: 0,
            priceVipValue: 0,
            createdAt: 0,
            updatedAt: 0,
          }
        )
          .populate("category", { createdAt: 0, updatedAt: 0 })
          .populate("promotion", {
            timeStart: 0,
            timeFinish: 0,
            createdAt: 0,
            updatedAt: 0,
          });
        res.send({
          status: "OK",
          message: "filtered by user networking",
          data: products,
        });
      }
    }
  } catch (error) {
    console.log("error: ", error);
    res
      .status(500)
      .send({ status: "ERROR", message: "Error getting product by rol" });
  }
};

const searchProductByQuery = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit, 10) || 10;
    const page = parseInt(req.query.page, 10) || 1;

    const myCustomLabels = {
      docs: "products",
    };

    const options = {
      populate: [
        { path: "category", select: "-createdAt -updatedAt" },
        {
          path: "promotion",
          select: "-timeStart -timeFinish -createdAt -updatedAt",
        },
      ],
      sort: { name: "ascending" },
      select: "-available -createdAt -updatedAt",
      limit,
      page,
      customLabels: myCustomLabels,
    };

    // Texto literal (sin caracteres especiales de regex) y limitado
    const queryProduct = String(req.params.query || "").trim().slice(0, 60);
    const pattern = new RegExp(
      queryProduct.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
      "i"
    );
    const product = await Product.paginate(
      {
        $or: [{ name: pattern }, { brand: pattern }],
        state: true,
        available: { $ne: false },
      },
      options
    );
    res.send({ status: "OK", data: product });
  } catch (error) {
    console.log("ERROR", error);
    res
      .status(500)
      .send({ status: "ERROR", message: "Error getting product by query" });
  }
};

const searchProductByQueryAdmin = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit, 10) || 10;
    const page = parseInt(req.query.page, 10) || 1;

    const myCustomLabels = {
      docs: "products",
    };

    const options = {
      populate: [
        { path: "category", select: "name description" },
        {
          path: "promotion",
          select: "name description",
        },
      ],
      sort: { name: "ascending" },
      select: "-createdAt -updatedAt",
      limit,
      page,
      customLabels: myCustomLabels,
    };
    const queryProduct = req.params.query;
    const product = await Product.paginate(
      {
        name: { $regex: ".*" + queryProduct + ".*", $options: "i" },
      },
      options
    );
    res.send({ status: "OK", data: product });
  } catch (error) {
    console.log("ERROR", error);
    res
      .status(500)
      .send({ status: "ERROR", message: "Error getting product by query" });
  }
};

const getAllAdmin = async (req, res) => {
  try {
    const products = await Product.find()
      .populate("category", { createdAt: 0, updatedAt: 0 })
      .populate("promotion", {
        timeStart: 0,
        timeFinish: 0,
        createdAt: 0,
        updatedAt: 0,
      });
    res.send({ status: "OK", data: products });
  } catch (error) {
    console.log("error: ", error);
    res
      .status(500)
      .send({ status: "ERROR", message: "Error getting product for admin" });
  }
};

const getOneAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const products = await Product.findOne({
      _id: id,
    })
      .populate("category", { createdAt: 0, updatedAt: 0 })
      .populate("promotion", {
        timeStart: 0,
        timeFinish: 0,
        createdAt: 0,
        updatedAt: 0,
      });
    res.send({ status: "OK", data: products });
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .send({ status: "ERROR", message: "Error getting product for admin" });
  }
};

const getAllDealer = async (req, res) => {
  try {
    const { idDealer } = req.params;
    const products = await Product.find({
      user: idDealer,
    })
      .populate("user", { createdAt: 0, updatedAt: 0 })
      .populate("category", { createdAt: 0, updatedAt: 0 })
      .populate("promotion", {
        timeStart: 0,
        timeFinish: 0,
        createdAt: 0,
        updatedAt: 0,
      });
    res.send({ status: "OK", data: products });
  } catch (error) {
    console.log("error: ", error);
    res
      .status(500)
      .send({ status: "ERROR", message: "Error getting product for dealer" });
  }
};

const getOneDealer = async (req, res) => {
  try {
    const { id } = req.params;
    const products = await Product.findOne({
      _id: id,
    })
      .populate("user", { createdAt: 0, updatedAt: 0 })
      .populate("category", { createdAt: 0, updatedAt: 0 })
      .populate("promotion", {
        timeStart: 0,
        timeFinish: 0,
        createdAt: 0,
        updatedAt: 0,
      });
    res.send({ status: "OK", data: products });
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .send({ status: "ERROR", message: "Error getting product for dealer" });
  }
};

const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      idUser,
      idCategory,
      idPromotion,
      name,
      description,
      available,
      image,
      cant,
      brand,
      pricePvp,
      pricePartnetValue,
      pricePartnetPercentage,
      priceVipPercentage,
      priceVipValue,
      slug,
      include,
      specifications,
    } = req.body;
    const product = await Product.findOneAndUpdate(
      {
        _id: id,
      },
      {
        user: idUser,
        category: idCategory,
        promotion: idPromotion,
        name,
        description,
        available,
        $set: { image: image },
        cant,
        brand,
        pricePvp,
        pricePartnetValue,
        pricePartnetPercentage,
        priceVipPercentage,
        priceVipValue,
        slug,
        include,
        specifications,
      }
    );
    res.send({ status: "OK", message: "Product saccessfully updated" });
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .send({ status: "ERROR", message: "Error updating product" });
  }
};

const updateManyProduct = async (req, res) => {
  try {
    const { cant } = req.body;
    const product = await Product.updateMany(
      {},
      {
        cant,
      }
    );
    res.send({ status: "OK", message: "Product saccessfully updated" });
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .send({ status: "ERROR", message: "Error updating product" });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.deleteOne({
      _id: id,
    });
    res.send({ status: "OK", message: "Product saccessfully deleted" });
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .send({ status: "ERROR", message: "Error deleting product" });
  }
};

module.exports = {
  createProduct,
  getAllAdmin,
  getOneAdmin,
  getAllDealer,
  getOneDealer,
  getAllProductsRol,
  getAll,
  getOne,
  getProductsByIdCategory,
  getByIdCategoryPagination,
  getProductsByIdBrand,
  getProductsByPrice,
  searchProductByQuery,
  searchProductByQueryAdmin,
  updateProduct,
  updateManyProduct,
  deleteProduct,
};

/*
const searchProductByQuery = async (req, res) => {
  try {
    console.log(req.params.query);
    const queryProduct = req.params.query;
    const product = await Product.find({
      name: { $regex: ".*" + queryProduct + ".*", $options: "i" },
      state: true,
    })
      .sort({ name: "ascending" })
      .select("-available -createdAt -updatedAt")
      .populate({ path: "category", select: "name description" })
      .populate({ path: "promotion", select: "name description" });

    res.send({ status: "OK", data: product });
  } catch (error) {
    console.log("ERROR", error);
    res
      .status(500)
      .send({ status: "ERROR", message: "Error getting product by query" });
  }
};

const searchProductByQueryAdmin = async (req, res) => {
  try {
    console.log(req.params.query);
    const queryProduct = req.params.query;
    const product = await Product.find({
      name: { $regex: ".*" + queryProduct + ".*", $options: "i" },
    })
      .sort({ name: "ascending" })
      .select("-available -createdAt -updatedAt")
      .populate({ path: "category", select: "name description" })
      .populate({ path: "promotion", select: "name description" });

    res.send({ status: "OK", data: product });
  } catch (error) {
    console.log("ERROR", error);
    res
      .status(500)
      .send({ status: "ERROR", message: "Error getting product by query" });
  }
};
*/
