const Burned = require("../../../mongo/models/burned");
const { validationResult } = require("express-validator");

const createBurned = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const {
      category,
      name,
      description,
      available,
      image,
      price,
      include,
      whatsapp,
      stateFunctional,
      stateFisico,
      usageTime,
      type,
      documentType,
    } = req.body;
    // Documentos de propiedad obligatorios (1 a 3 imágenes en Cloudinary)
    const documents = (Array.isArray(req.body.documents) ? req.body.documents : [])
      .map((u) => String(u || "").trim())
      .filter((u) => /^https:\/\/res\.cloudinary\.com\//.test(u))
      .slice(0, 3);
    if (!String(documentType || "").trim() || !documents.length) {
      return res.status(400).send({
        status: "ERROR",
        message: "Adjunta la factura o los documentos de propiedad",
      });
    }
    await Burned.create({
      type: type === "vehiculo" ? "vehiculo" : "tecnologia",
      documentType: String(documentType).trim().slice(0, 80),
      documents,
      category,
      name,
      description,
      available,
      image,
      price,
      include,
      whatsapp,
      stateFunctional,
      stateFisico,
      usageTime,
    });
    res.send({ status: "OK", message: "Burner created sucessfully" });
  } catch (error) {
    console.log("error: ", error);
    res.status(500).send({ status: "ERROR", message: "Error creating banner" });
  }
};

const getAll = async (req, res) => {
  try {
    const burned = await Burned.find({
      available: true,
    }).populate("category", { createdAt: 0, updatedAt: 0 });
    res.send({
      status: "OK",
      data: burned,
      message: "Burned saccessfull found",
    });
  } catch (error) {
    console.log("error: ", error);
    res.status(500).send({ status: "ERROR", message: "Error getting burned" });
  }
};

const getAllAdmin = async (req, res) => {
  try {
    const burned = await Burned.find().select("+documents").populate("category", {
      createdAt: 0,
      updatedAt: 0,
    });
    res.send({
      status: "OK",
      data: burned,
      message: "Burned saccessfull found",
    });
  } catch (error) {
    console.log("error: ", error);
    res.status(500).send({ status: "ERROR", message: "Error getting burned" });
  }
};

const getOne = async (req, res) => {
  try {
    const { id } = req.params;
    const burned = await Burned.findOne({
      _id: id,
      available: true,
    }).populate("category", { createdAt: 0, updatedAt: 0 });
    if (burned != null) {
      res.send({
        status: "OK",
        data: burned,
        message: "Burned saccessfull found",
      });
    } else {
      res
        .status(400)
        .send({ status: "OK", data: {}, message: "Burned not found" });
    }
  } catch (error) {
    console.log("error: ", error);
    res.status(500).send({ status: "Error getting burned" });
  }
};

const getOneAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const burned = await Burned.findOne({
      _id: id,
    })
      .select("+documents")
      .populate("category", { createdAt: 0, updatedAt: 0 });
    res.send({
      status: "OK",
      data: burned,
      message: "Burned saccessfull found",
    });
  } catch (error) {
    console.log("error: ", error);
    res.status(500).send({ status: "ERROR", message: "Error getting burned" });
  }
};

const updateBurned = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      idCategory,
      name,
      description,
      available,
      image,
      price,
      include,
      whatsapp,
      stateFunctional,
      stateFisico,
      usageTime,
    } = req.body;
    console.log(
      idCategory,
      name,
      description,
      available,
      image,
      price,
      include,
      whatsapp,
      stateFunctional,
      stateFisico,
      usageTime
    );
    const product = await Burned.findOneAndUpdate(
      {
        _id: id,
      },
      {
        category: idCategory,
        name,
        description,
        available,
        image,
        price,
        include,
        whatsapp,
        stateFunctional,
        stateFisico,
        usageTime,
      }
    );
    res.send({ status: "OK", message: "burned successfully updated" });
  } catch (error) {
    console.log("error: ", error);
    res.status(500).send({ status: "ERROR", message: "Error updating burned" });
  }
};

const deleteBurned = async (req, res) => {
  try {
    const { id } = req.params;
    const burned = await Burned.deleteOne({
      _id: id,
    });
    res.send({ status: "OK", message: "burned successfully removed" });
  } catch (error) {
    console.log("error: ", error);
    res.status(500).send({ status: "ERROR", message: "Error deleting burned" });
  }
};

module.exports = {
  createBurned,
  getAll,
  getAllAdmin,
  getOne,
  getOneAdmin,
  updateBurned,
  deleteBurned,
};
