const Allies = require("../../../mongo/models/allies");
const Location = require("../../../mongo/models/location");
const Product = require("../../../mongo/models/product_allies");
const User = require("../../../mongo/models/user");

const admin = require("../../../libs/firebase");

const { validationResult } = require("express-validator");

const ObjectId = require("mongodb").ObjectId;


const EDITABLE_FIELDS = [
  "name",
  "category",
  "imageProfile",
  "imageCover",
  "facebook",
  "instagram",
  "tiktok",
  "website",
  "whatsapp",
  "direction",
  "description",
  "schedule",
];

const pickEditable = (body) => {
  const data = {};
  EDITABLE_FIELDS.forEach((key) => {
    if (body[key] !== undefined && body[key] !== null) {
      data[key] = typeof body[key] === "string" ? body[key].trim() : body[key];
    }
  });
  return data;
};

const createAllies = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      console.log(errors);
      return res.status(400).json({ errors: errors.array() });
    }
    const {
      user,
      category,
      name,
      imageProfile,
      imageCover,
      facebook,
      instagram,
      whatsapp,
      state,
      direction,
      location = [],
      tiktok,
      website,
      description,
      schedule,
    } = req.body;

    const allies = await Allies.create({
      user: user,
      category,
      name,
      imageProfile,
      imageCover,
      facebook,
      instagram,
      whatsapp,
      state,
      direction,
      tiktok,
      website,
      description,
      schedule,
    });

    const idLocations = await Promise.all(
      location.map(async (location) => {
        location.allies = allies._id;
        const locationNew = await Location.create(location);
        return locationNew._id;
      })
    );

    await Allies.updateOne(
      {
        _id: allies._id,
      },
      {
        location: idLocations,
      }
    );
    res.send({ status: "OK", message: "Allies created sucessfull" });
  } catch (error) {
    console.log("error: ", error);
    res.status(500).send({ status: "ERROR", message: "Error created allies" });
  }
};

const getAll = async (req, res) => {
  try {
    const allies = await Allies.find({
      state: true,
    }).populate("location", { createdAt: 0, updatedAt: 0 });
    res.send({ status: "OK", data: allies });
  } catch (error) {
    console.log("error: ", error);
    res
      .status(500)
      .send({ status: "ERROR", message: "Error in obtaining allies" });
  }
};

const getOne = async (req, res) => {
  try {
    const { id } = req.params;
    const allies = await Allies.findOne({
      _id: id,
      state: { $eq: true },
    })
      .populate("location", { createdAt: 0, updatedAt: 0 })
      .populate("category");
    if (allies !== null) {
      res.send({ status: "OK", data: allies });
    } else {
      res.send({ status: "OK", data: {} });
    }
  } catch (error) {
    console.log("error: ", error);
    res
      .status(500)
      .send({ status: "ERROR", message: "Error in obtaining allies" });
  }
};

const getAllByIdCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const allies = await Allies.find({
      category: id,
    }).populate("location", { createdAt: 0, updatedAt: 0 });
    res.send({ status: "OK", message: "filtered by category", data: allies });
  } catch (error) {
    console.log("error: ", error);
    res
      .status(500)
      .send({ status: "ERROR", message: "Error getting allies by category" });
  }
};

const getAllAdmin = async (req, res) => {
  try {
    const allies = await Allies.find().populate("location", {
      createdAt: 0,
      updatedAt: 0,
    });
    res.send({ status: "OK", data: allies });
  } catch (error) {
    console.log("error: ", error);
    res
      .status(500)
      .send({ status: "ERROR", message: "Error in obtaining allies" });
  }
};

const getOneAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const allies = await Allies.findOne({
      _id: id,
    })
      .populate("location", { createdAt: 0, updatedAt: 0 })
      .populate("category", { createdAt: 0, updatedAt: 0 })
      .populate("user", {
        name: 1,
        lastName: 1,
        email: 1,
        phone: 1,
        cedula: 1,
        city: 1,
        province: 1,
      });
    res.send({ status: "OK", data: allies });
  } catch (error) {
    console.log("error: ", error);
    res
      .status(500)
      .send({ status: "ERROR", message: "Error in obtaining allies" });
  }
};

const getOneByUser = async (req, res) => {
  try {
    const { id } = req.params;
    const allies = await Allies.findOne({
      user: id,
    })
      .populate("location", { createdAt: 0, updatedAt: 0 })
      .populate("category");
    if (allies !== null) {
      res.send({ status: "OK", data: allies });
    } else {
      res.send({ status: "OK", data: {} });
    }
  } catch (error) {
    console.log("error: ", error);
    res
      .status(500)
      .send({ status: "ERROR", message: "Error in obtaining allies" });
  }
};

// El aliado edita su propia ficha; el administrador puede editar cualquiera.
const updateAllies = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { id } = req.params;
    const allies = await Allies.findById(id);
    if (!allies) {
      return res
        .status(404)
        .send({ status: "ERROR", message: "Aliado no encontrado" });
    }
    if (!req.isAdmin) {
      const owner = await User.findOne({ uid: req.user && req.user.uid });
      if (!owner || String(owner._id) !== String(allies.user)) {
        return res.status(403).send({
          status: "ERROR",
          message: "No puede editar el perfil de otro aliado",
        });
      }
    }
    const data = pickEditable(req.body);
    const updated = await Allies.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    });
    res.status(200).send({
      status: "OK",
      message: "Perfil del aliado actualizado",
      data: updated,
    });
  } catch (error) {
    console.log("error: ", error);
    res
      .status(500)
      .send({ status: "ERROR", message: "Error al actualizar el aliado" });
  }
};

const updateAlliesAdmin = (req, res, next) => {
  req.isAdmin = true;
  return updateAllies(req, res, next);
};

const updateState = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      console.log(errors);
      return res.status(400).json({ errors: errors.array() });
    }
    const { id } = req.params;
    const { state } = req.body;
    const allies = await Allies.findOneAndUpdate(
      {
        _id: id,
      },
      {
        state: state,
      }
    );
    if (allies !== null) {
      res.send({ status: "OK", message: "updated ally status" });
    } else {
      res.send({ status: "OK", data: {}, message: "Ally not found" });
    }
  } catch (error) {
    console.log("error: ", error);
    res
      .status(500)
      .send({ status: "Error", message: "Error deleting allies by status" });
  }
};

const deleteAllies = async (req, res) => {
  try {
    const { id } = req.params;
    //Delete establishment alido by ID
    const allies = await Allies.findOneAndDelete({
      _id: id,
    });
    //If establishment aliado delete saccesfull
    if (allies !== null) {
      //Delete locations referring to the aliado by ID
      const location = await Location.deleteMany({
        allies: id,
      });
      //Delete products referring to the aliado by ID
      const product = await Product.deleteMany({
        allies: id,
      });
      res.send({ status: "OK", message: "Ally successfully deleted" });
    } else {
      res.send({ status: "OK", message: "Ally not found" });
    }
  } catch (error) {
    console.log("error: ", error);
    res.status(500).send({ status: "ERROR", message: "Error deleting allies" });
  }
};

module.exports = {
  createAllies,
  getAll,
  getAllAdmin,
  getAllByIdCategory,
  getOne,
  getOneAdmin,
  getOneByUser,
  updateAllies,
  updateAlliesAdmin,
  updateState,
  deleteAllies,
};
