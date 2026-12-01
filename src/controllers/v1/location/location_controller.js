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

module.exports = {
  createLocation,
  updateLocation,
  deleteLocation,
};
