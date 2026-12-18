const Location = require("../../../mongo/models/location");
const Allies = require("../../../mongo/models/allies");
const { validationResult } = require("express-validator");
const ObjectId = require("mongodb").ObjectId;

const createLocation = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { id } = req.params;
    const { latitude, longitude, mainStreet } = req.body;
    console.log("body", req.body);
    //Create location
    const newLocation = await Location.create({
      allies: id,
      latitude,
      longitude,
      mainStreet,
    });

    //Add object location for Aliado
    const allies = await Allies.findByIdAndUpdate(
      {
        _id: id,
      },
      {
        $push: { location: ObjectId(newLocation._id) },
      }
    );
    res.send({ status: "OK", message: "Location successfully created" });
  } catch (error) {
    console.log("error: ", error);
    res
      .status(500)
      .send({ status: "ERROR", message: "Error creating location" });
  }
};

const updateLocation = async (req, res) => {
  try {
    const { id } = req.params;
    const { latitude, longitude, mainStreet } = req.body;
    const location = await Location.findOneAndUpdate(
      {
        _id: id,
      },
      {
        latitude,
        longitude,
        mainStreet,
      }
    );
    res.send({ status: "OK", message: "Location saccessfull updated" });
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .send({ status: "ERROR", message: "Error updating Location" });
  }
};

const deleteLocation = async (req, res) => {
  try {
    //Delete Location selected
    const { idLocation, idAllies } = req.body;
    console.log(idLocation, idAllies);
    const location = await Location.deleteOne({
      _id: idLocation,
    });
    //Delete Location in Allies
    console.log(location);
    const locationA = await Allies.updateOne(
      {
        _id: idAllies,
      },
      {
        $pull: { location: ObjectId(idLocation) },
      }
    );
    res.send({ status: "OK", message: "Location saccessfull deleted" });
  } catch (error) {
    console.log("error: ", error);
    res
      .status(500)
      .send({ status: "ERROR", message: "Error updating location" });
  }
};

// El administrador gestiona las ubicaciones de cualquier aliado.
const createLocationAdmin = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { id } = req.params;
    const { latitude, longitude, mainStreet } = req.body;
    if (!(await Allies.exists({ _id: id }))) {
      return res
        .status(404)
        .send({ status: "ERROR", message: "Aliado no encontrado" });
    }
    const location = await Location.create({
      allies: id,
      latitude,
      longitude,
      mainStreet,
    });
    await Allies.updateOne({ _id: id }, { $push: { location: location._id } });
    res.send({ status: "OK", message: "Ubicación agregada", data: location });
  } catch (error) {
    console.log("error: ", error);
    res
      .status(500)
      .send({ status: "ERROR", message: "Error al agregar la ubicación" });
  }
};

const updateLocationAdmin = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { latitude, longitude, mainStreet } = req.body;
    const location = await Location.findByIdAndUpdate(
      req.params.id,
      { latitude, longitude, mainStreet },
      { new: true, runValidators: true }
    );
    if (!location) {
      return res
        .status(404)
        .send({ status: "ERROR", message: "Ubicación no encontrada" });
    }
    res.send({ status: "OK", message: "Ubicación actualizada", data: location });
  } catch (error) {
    console.log("error: ", error);
    res
      .status(500)
      .send({ status: "ERROR", message: "Error al actualizar la ubicación" });
  }
};

const deleteLocationAdmin = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const location = await Location.findByIdAndDelete(req.params.id);
    if (!location) {
      return res
        .status(404)
        .send({ status: "ERROR", message: "Ubicación no encontrada" });
    }
    await Allies.updateOne(
      { _id: location.allies },
      { $pull: { location: location._id } }
    );
    res.send({ status: "OK", message: "Ubicación eliminada" });
  } catch (error) {
    console.log("error: ", error);
    res
      .status(500)
      .send({ status: "ERROR", message: "Error al eliminar la ubicación" });
  }
};

module.exports = {
  createLocationAdmin,
  updateLocationAdmin,
  deleteLocationAdmin,
  createLocation,
  updateLocation,
  deleteLocation,
};
