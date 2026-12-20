const Order = require("../../../mongo/models/order");
const Product = require("../../../mongo/models/product");
const User = require("../../../mongo/models/user");
const { validationResult } = require("express-validator");
const PayphoneTransaction = require("../../../mongo/models/payphone_transactions");
const axios = require("axios");

const payphonePay = async (req, res) => {
  try {
    const { id, clientTransactionId } = req.query;
    const IDuser = parseInt(id);
    const response = await axios.post(
      "https://pay.payphonetodoesposible.com/api/button/V2/Confirm",
      {
        ID: IDuser,
        clientTxId: clientTransactionId,
      },
      {
        headers: {
          Authorization:
            "Bearer " +
            "yB7tv7GUifA7CBq_Ds1PNrB8umwca3Z5TYzY81IZ1jAcsh1xP2gRK-vmaHoyj8x3Pu-r60lEXUoFYyLSMCkkV0iN-nsjPSqBbYxM2G02_mOn3gXrir6WVOyefhKSDD0gEfIDOOL6GDU6DwLqGe-0vakzZP1HGzoS5IxsaZbLR5KA3YY-I4jAwWcqDWXp_CwIu4WCPul089wIdqFegy0kbNxOuHm1fIXfbupaHMFXme9NA88yp1xIs5GevBj-WS0gTrJfc7cY62wmxuSTiqS-ihVAhNxOiu4w9duq_SQ3hA5w4AOW2CUvrKxC4HgwEA6bRSzgAozM9OI5vBFHXSmnzjE7PQA",
          "Content-Type": "application/json",
        },
      }
    );
    const payphoneTransaction = await PayphoneTransaction.create({
      email: response.data.email,
      cardType: response.data.cardType,
      bin: response.data.bin,
      lastDigits: response.data.lastDigits,
      deferredCode: response.data.deferredCode,
      deferred: response.data.deferred,
      cardBrand: response.data.cardBrand,
      amount: response.data.amount,
      clientTransactionId: response.data.clientTransactionId,
      phoneNumber: response.data.phoneNumber,
      statusCode: response.data.statusCode,
      transactionStatus: response.data.transactionStatus,
      authorizationCode: response.data.authorizationCode,
      messageCode: response.data.messageCode,
      transactionId: response.data.transactionId,
      document: response.data.document,
      currency: response.data.currency,
      storeName: response.data.storeName,
      date: response.data.date,
      regionIso: response.data.regionIso,
      transactionType: response.data.transactionType,
    });
    return response.data;
  } catch (error) {
    console.log("error", error);
    return res.status(400).send({ data: error });
  }
};

const checkStock = async (req, res) => {
  try {
    const { products } = req.body;
    const listProductsStock = [];
    const listProductsNoStock = [];
    console.log(products);
    for (const product of products) {
      const productFind = await Product.findOne({ _id: product._id });
      const productStock = {};
      if (!productFind) {
        console.log("No se encontraron productos");
      } else {
        console.log("Producto si existe");
        if (productFind.cant >= product.quantity) {
          productStock.idProduct = productFind._id;
          productStock.name = productFind.name;
          productStock.cant = product.quantity;
          listProductsStock.push(productStock);
        } else {
          productStock.idProduct = productFind._id;
          productStock.name = productFind.name;
          productStock.cant = product.quantity;
          listProductsNoStock.push(productStock);
        }
      }
    }
    return res.send({
      status: "OK",
      productsStock: listProductsStock,
      productsNoStock: listProductsNoStock,
    });
  } catch (error) {
    console.log(error);
    return res.send({ status: "Error", message: "Error check Stock" });
  }
};

const createOrder = async (req, res) => {
  try {
    const {
      user,
      products,
      date,
      paymentType,
      observation,
      state,
      direction,
      shipment,
      paid,
    } = req.body;
    const userOrder = await User.findOne({
      _id: user,
    });
    if (userOrder !== null) {
      if (userOrder.role == "networking") {
        const listProducts = [];
        for (const product of products) {
          const productFind = await Product.findOne({ _id: product._id });
          const prodStock = {};
          if (!productFind) {
            console.log("No se encontraron productos");
          } else {
            console.log("Producto Existe");
            let stock = productFind.cant - product.quantity;
            const newCant = await Product.findOneAndUpdate(
              {
                _id: productFind._id,
              },
              {
                cant: stock,
              }
            );
            prodStock.idProduct = productFind._id;
            prodStock.name = productFind.name;
            prodStock.price = productFind.pricePartnetValue;
            prodStock.cant = product.quantity;
            prodStock.total = prodStock.cant * productFind.pricePartnetValue;
            listProducts.push(prodStock);
          }
        }
        var total = 0;
        listProducts.map((product) => {
          total = total + product.total;
        });

        const diferencia = total / 1.15;
        const iva = (total - diferencia).toFixed(2);
        const subTotal = (total - iva).toFixed(2);
        const idOrder = "#MG-" + new Date().getTime(); // #MG-56771272772
        // Order Creating DB
        const order = await Order.create({
          user,
          products: listProducts,
          idOrder,
          date,
          paymentType,
          observation,
          state,
          direction,
          subtotal: subTotal,
          iva,
          shipment,
          totalOrder: total,
          paid,
        });
        res.send({
          status: "OK",
          message: "Order saccessfull created ",
          data: order,
        });
      } else if (userOrder.role == "vip") {
        const listProducts = [];
        for (const product of products) {
          const productFind = await Product.findOne({ _id: product._id });
          const prodStock = {};
          if (!productFind) {
            console.log("No se encontraron productos");
          } else {
            console.log("Producto si existe");
            let stock = productFind.cant - product.quantity;
            const newCant = await Product.findOneAndUpdate(
              {
                _id: productFind._id,
              },
              {
                cant: stock,
              }
            );
            prodStock.idProduct = productFind._id;
            prodStock.name = productFind.name;
            prodStock.price = productFind.priceVipValue;
            prodStock.cant = product.quantity;
            prodStock.total = prodStock.cant * productFind.priceVipValue;
            listProducts.push(prodStock);
          }
        }
        var total = 0;
        listProducts.map((product) => {
          total = total + product.total;
        });

        const diferencia = total / 1.15;
        const iva = (total - diferencia).toFixed(2);
        const subTotal = (total - iva).toFixed(2);
        const idOrder = "#MG-" + new Date().getTime(); // #MG-56771272772

        // Order Creating DB
        const order = await Order.create({
          user,
          products: listProducts,
          idOrder,
          date,
          paymentType,
          observation,
          state,
          direction,
          subtotal: subTotal,
          paid,
          iva,
          shipment,
          totalOrder: total,
        });
        res.send({
          status: "OK",
          message: "Order saccessfull created ",
          data: order,
        });
      } else if (
        // Precio PVP: el mismo que cobra el carrito a estos roles
        ["cliente", "distribuidor", "admin", "administrador"].includes(
          userOrder.role
        )
      ) {
        const listProducts = [];
        for (const product of products) {
          const productFind = await Product.findOne({ _id: product._id });
          const prodStock = {};
          if (!productFind) {
            console.log("No se encontraron productos");
          } else {
            console.log("Producto si existe");
            let stock = productFind.cant - product.quantity;
            const newCant = await Product.findOneAndUpdate(
              {
                _id: productFind._id,
              },
              {
                cant: stock,
              }
            );
            prodStock.idProduct = productFind._id;
            prodStock.name = productFind.name;
            prodStock.price = productFind.pricePvp;
            prodStock.cant = product.quantity;
            prodStock.total = prodStock.cant * productFind.pricePvp;
            listProducts.push(prodStock);
          }
        }
        var total = 0;
        listProducts.map((product) => {
          total = total + product.total;
        });
        const diferencia = total / 1.15;
        const iva = (total - diferencia).toFixed(2);
        const subTotal = (total - iva).toFixed(2);
        const idOrder = "#MG-" + new Date().getTime(); // #MG-56771272772
        // Order creating DB
        const order = await Order.create({
          user,
          products: listProducts,
          idOrder,
          date,
          paymentType,
          observation,
          state,
          direction,
          subtotal: subTotal,
          iva,
          shipment,
          totalOrder: total,
          paid,
        });
        res.send({
          status: "OK",
          message: "Order saccessfull created ",
          data: order,
        });
      } else {
        res.send({ status: "ERROR", message: "Invalid user role" });
      }
    } else {
      res.status(400).send({ status: "OK", message: "User not found" });
    }
  } catch (error) {
    console.log("error: ", error);
    res.status(500).send({ status: "ERROR", message: "Error creating order" });
  }
};

const getAllAdmin = async (req, res) => {
  try {
    const orders = await Order.find(
      {},
      {
        createdAt: 0,
        updatedAt: 0,
      }
    ).populate("user", { createdAt: 0, updatedAt: 0 });
    res.send({ status: "OK", data: orders });
  } catch (error) {
    console.log("error: ", error);
    res.status(500).send({ status: "ERROR", message: "Error getting orders" });
  }
};

const getOneAdmin = async (req, res) => {
  try {
    const { idOrder } = req.params;
    const orders = await Order.findOne(
      {
        _id: idOrder,
      },
      {
        createdAt: 0,
        updatedAt: 0,
      }
    ).populate("user", { createdAt: 0, updatedAt: 0 });
    res.send({
      status: "OK",
      data: orders,
      message: "Order saccessfull found",
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({ status: "ERROR", message: "Error getting orders" });
  }
};

const getAll = async (req, res) => {
  try {
    const { idUser } = req.params;
    const orders = await Order.find(
      {
        user: idUser,
      },
      {
        createdAt: 0,
        updatedAt: 0,
      }
    ).populate("user", { createdAt: 0, updatedAt: 0 });
    res.send({
      status: "OK",
      data: orders,
      message: "Orders saccessfull found",
    });
  } catch (error) {
    console.log("error: ", error);
    res.status(500).send({ status: "ERROR", message: "Error getting orders" });
  }
};

const getOne = async (req, res) => {
  try {
    const { idOrder } = req.params;
    const orders = await Order.findOne(
      {
        _id: idOrder,
      },
      {
        createdAt: 0,
        updatedAt: 0,
      }
    ).populate("user", { createdAt: 0, updatedAt: 0 });
    res.send({
      status: "OK",
      data: orders,
      message: "Order saccessfull found",
    });
  } catch (error) {
    console.log("error: ", error);
    res.status(500).send({ status: "ERROR", message: "Error getting order" });
  }
};

const updateOrderAdmin = async (req, res) => {
  try {
    const { idOrder } = req.params;
    const { state } = req.body;
    console.log(state);
    const order = await Order.updateOne(
      {
        _id: idOrder,
      },
      {
        state: state,
      }
    );
    res.send({ status: "OK", message: "Order saccessfull updated" });
  } catch (error) {
    console.log("error: ", error);
    res.status(500).send({ status: "ERROR", message: "Error update order" });
  }
};

const updateOrder = async (req, res) => {
  try {
    const { idOrder } = req.params;
    const { photo } = req.body;
    console.log("Photo: ", photo);
    const order = await Order.updateOne(
      {
        _id: idOrder,
      },
      {
        $set: { "paymentType.photo": photo },
        state: "pending",
      }
    );
    res.send({ status: "OK", message: "Order saccessfull updated" });
  } catch (error) {
    console.log("error: ", error);
    res.status(500).send({ status: "ERROR", message: "Error upddating order" });
  }
};

const deleteOrder = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const order = await Order.findByIdAndDelete(req.params.id);
    if (!order) {
      return res
        .status(404)
        .send({ status: "ERROR", message: "Pedido no encontrado" });
    }
    res.send({ status: "OK", message: "Pedido eliminado" });
  } catch (error) {
    console.log("error: ", error);
    res
      .status(500)
      .send({ status: "ERROR", message: "Error al eliminar el pedido" });
  }
};

module.exports = {
  payphonePay,
  checkStock,
  createOrder,
  getAllAdmin,
  getOneAdmin,
  getAll,
  getOne,
  updateOrderAdmin,
  updateOrder,
  deleteOrder,
};
