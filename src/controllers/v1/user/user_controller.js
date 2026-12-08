const Allies = require("../../../mongo/models/allies");
const Location = require("../../../mongo/models/location");
const Product = require("../../../mongo/models/product_allies");
const User = require("../../../mongo/models/user");
const admin = require("../../../libs/firebase");
const { validationResult } = require("express-validator");
const axios = require("axios");
const path = require("path");
const ejs = require("ejs");
const generator = require("generate-password");
const QRCode = require("qrcode");
const nodemailer = require("nodemailer");

// Create a test account or replace with real credentials.
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false, // true for 465, false for other ports
  auth: {
    user: "megashopecuador@gmail.com",
    pass: "xfafdmrzeznpfsne",
  },
});

const user = async (req, res) => {
  try {
    console.log("User", req.user);
    if (!req.user) {
      return res.status(403).send({
        message: "Forbidden",
      });
    }
    const user = await User.findOne({
      email: req.user.email,
    });

    if (user !== null) {
      res.send({
        user: {
          id: user._id,
          uid: user.uid,
          email: user.email,
          name: user.name,
          lastName: user.lastName,
          role: user.role,
          imageProfile: user.imageProfile,
        },
      });
    } else {
      return res.status(404).send({
        message: "User not found",
      });
    }
  } catch (error) {
    console.log("error", error);
  }
};

const createUser = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const {
      email,
      phone,
      name,
      lastName,
      cedula,
      province,
      city,
      role,
      imageProfile,
    } = req.body;

    if (role == "networking") {
      // Generate password
      const randomPassword = generator.generate({
        length: 6,
        numbers: true,
      });
      console.log(randomPassword);
      // Register User Firebase
      const partnerRecord = await admin.auth().createUser({
        email,
        emailVerified: false,
        phoneNumber: phone,
        password: randomPassword,
        displayName: `${name} ${lastName}`,
        photoURL: imageProfile,
      });
      await admin
        .auth()
        .setCustomUserClaims(partnerRecord.uid, { partner: true });

      // Generate qr code
      const optsQr = {
        errorCorrectionLevel: "M",
        type: "terminal",
        quality: 0.95,
        margin: 1,
        with: 1000,
      };

      const qrGenerate = await QRCode.toDataURL(
        `https://megashop.click/profile/${partnerRecord.uid}`,
        optsQr
      );
      // Create User DB
      const userDB = await User.create({
        uid: partnerRecord.uid,
        email,
        name,
        lastName,
        cedula,
        phone,
        province,
        city,
        role,
        imageProfile,
        qr: qrGenerate,
        // username,
      });

      if (userDB !== null) {
        ejs
          .renderFile(
            path.join(__dirname, "../../../views/template_userNetworking.ejs"),
            {
              user_firstname: `${userDB.name}`,
              user_lastname: `${userDB.lastName}`,
              email: `${userDB.email}`,
              password: `${randomPassword}`,
            }
          )
          .then((result) => {
            console.log("pasooooo");

            const objEmail = {
              from: '"MEGASHOP" <megashopecuador@gmail.com>', // remitente
              to: userDB.email, // destinatario
              subject: "Credenciales de Acceso Usuario Networking",
              html: result, // tu template renderizado con EJS
              cc: "megashopecuador@gmail.com", // opcional
            };

            transporter.sendMail(
                objEmail
              ,
              function (error, info) {
                if (error) {
                  console.log(objEmail)
                  console.log("error:", error);
                  return res.status(500).json({ message: error.message });
                } else {
                  console.log("info:", info);
                  res.send({
                    status: "OK",
                    message:
                      "Usuario Networking creado correctamente verifique su correo electrónico",
                  });
                }
              }
            );
          }
        );
      } else {
        res
          .status(400)
          .send({ status: "user not found, email not sent", data: {} });
      }
    } else if (role == "vip") {
      // Generate password
      const randomPassword = generator.generate({
        length: 6,
        numbers: true,
      });
      console.log(randomPassword);
      // Register User Firebase
      const vipRecord = await admin.auth().createUser({
        email,
        emailVerified: false,
        phoneNumber: phone,
        password: randomPassword,
        displayName: `${name} ${lastName}`,
        photoURL: imageProfile,
      });
      await admin.auth().setCustomUserClaims(vipRecord.uid, { vip: true });

      // Generate qr code
      const optsQr = {
        errorCorrectionLevel: "M",
        type: "terminal",
        quality: 0.95,
        margin: 1,
        with: 1000,
      };

      const qrGenerate = await QRCode.toDataURL(
        `https://megashop.click/profile/${vipRecord.uid}`,
        optsQr
      );

      // Create User DB
      const userDB = await User.create({
        uid: vipRecord.uid,
        email,
        name,
        lastName,
        cedula,
        phone,
        province,
        city,
        role,
        imageProfile,
        qr: qrGenerate,
        // username,
      });

      if (userDB !== null) {
        ejs
          .renderFile(
            path.join(__dirname, "../../../views/template_userNetworking.ejs"),
            {
              user_firstname: `${userDB.name}`,
              user_lastname: `${userDB.lastName}`,
              email: `${userDB.email}`,
              password: `${randomPassword}`,
            }
          )
           .then((result) => {
            console.log("pasooooo");

            const objEmail = {
              from: '"MEGASHOP" <megashopecuador@gmail.com>', // remitente
              to: userDB.email, // destinatario
              subject: "Credenciales de Acceso Usuario Networking",
              html: result, // tu template renderizado con EJS
              cc: "megashopecuador@gmail.com", // opcional
            };

            transporter.sendMail(
                objEmail
              ,
              function (error, info) {
                if (error) {
                  console.log(objEmail)
                  console.log("error:", error);
                  return res.status(500).json({ message: error.message });
                } else {
                  console.log("info:", info);
                  res.send({
                    status: "OK",
                    message:
                      "Usuario VIP creado correctamente verifique su correo electrónico",
                  });
                }
              }
            );
          }
        );
      } else {
        res
          .status(400)
          .send({ status: "user not found, email not sent", data: {} });
      }
    } else if (role == "aliado") {
      // Generate password
      const randomPassword = generator.generate({
        length: 6,
        numbers: true,
      });
      console.log(randomPassword);
      // Register User Firebase
      const alliesRecord = await admin.auth().createUser({
        email,
        emailVerified: false,
        phoneNumber: phone,
        password: randomPassword,
        displayName: `${name} ${lastName}`,
        photoURL: imageProfile,
      });
      await admin
        .auth()
        .setCustomUserClaims(alliesRecord.uid, { aliado: true });

      // Generate qr code
      const optsQr = {
        errorCorrectionLevel: "M",
        type: "terminal",
        quality: 0.95,
        margin: 1,
        with: 1000,
      };

      const qrGenerate = await QRCode.toDataURL(
        `https://megashop.click/profile/${alliesRecord.uid}`,
        optsQr
      );

      // Create User DB
      const userDB = await User.create({
        uid: alliesRecord.uid,
        email,
        name,
        lastName,
        cedula,
        phone,
        province,
        city,
        role,
        imageProfile,
        qr: qrGenerate,
        // username,
      });

      if (userDB !== null) {
        ejs
          .renderFile(
            path.join(__dirname, "../../../views/template_userNetworking.ejs"),
            {
              user_firstname: `${userDB.name}`,
              user_lastname: `${userDB.lastName}`,
              email: `${userDB.email}`,
              password: `${randomPassword}`,
            }
          )
         .then((result) => {
            console.log("pasooooo");

            const objEmail = {
              from: '"MEGASHOP" <megashopecuador@gmail.com>', // remitente
              to: userDB.email, // destinatario
              subject: "Credenciales de Acceso Usuario Networking",
              html: result, // tu template renderizado con EJS
              cc: "megashopecuador@gmail.com", // opcional
            };

            transporter.sendMail(
                objEmail
              ,
              function (error, info) {
                if (error) {
                  console.log(objEmail)
                  console.log("error:", error);
                  return res.status(500).json({ message: error.message });
                } else {
                  console.log("info:", info);
                  res.send({
                    status: "OK",
                    message:
                      "Usuario Aliado creado correctamente verifique su correo electrónico",
                  });
                }
              }
            );
          }
        );
      } else {
        res
          .status(400)
          .send({ status: "user not found, email not send", data: {} });
      }
    } else if (role == "distribuidor") {
      // Generate password
      const randomPassword = generator.generate({
        length: 6,
        numbers: true,
      });
      console.log(randomPassword);
      // Register User Firebase
      const dealerRecord = await admin.auth().createUser({
        email,
        emailVerified: false,
        phoneNumber: phone,
        password: randomPassword,
        displayName: `${name} ${lastName}`,
        photoURL: imageProfile,
      });
      await admin
        .auth()
        .setCustomUserClaims(dealerRecord.uid, { distribuidor: true });

      // Generate qr code
      const optsQr = {
        errorCorrectionLevel: "M",
        type: "terminal",
        quality: 0.95,
        margin: 1,
        with: 1000,
      };

      const qrGenerate = await QRCode.toDataURL(
        `https://megashop.click/profile/${dealerRecord.uid}`,
        optsQr
      );

      // Create User DB
      const userDB = await User.create({
        uid: dealerRecord.uid,
        email,
        name,
        lastName,
        cedula,
        phone,
        province,
        city,
        role,
        imageProfile,
        qr: qrGenerate,
        // username,
      });

      if (userDB !== null) {
        ejs
          .renderFile(
            path.join(__dirname, "../../../views/template_userNetworking.ejs"),
            {
              user_firstname: `${userDB.name}`,
              user_lastname: `${userDB.lastName}`,
              email: `${userDB.email}`,
              password: `${randomPassword}`,
            }
          )
          .then((result) => {
            console.log("pasooooo");

            const objEmail = {
              from: '"MEGASHOP" <megashopecuador@gmail.com>', // remitente
              to: userDB.email, // destinatario
              subject: "Credenciales de Acceso Usuario Networking",
              html: result, // tu template renderizado con EJS
              cc: "megashopecuador@gmail.com", // opcional
            };

            transporter.sendMail(
                objEmail
              ,
              function (error, info) {
                if (error) {
                  console.log(objEmail)
                  console.log("error:", error);
                  return res.status(500).json({ message: error.message });
                } else {
                  console.log("info:", info);
                  res.send({
                    status: "OK",
                    message:
                      "Usuario Distribuidor creado correctamente verifique su correo electrónico",
                  });
                }
              }
            );
          }
        );
      } else {
        res
          .status(400)
          .send({ status: "user not found, email not send", data: {} });
      }
    } else {
      res.status(400).send({ status: "fail user not register", data: {} });
    }
  } catch (error) {
    console.log(error);
    var message = "Error";
    switch (error.code) {
      case "auth/email-already-exists":
        message =
          "El correo proporcionado ya esta siendo utilizado por otro usuario";
        break;
      case "auth/invalid-email":
        message = "Correo invalido, ingrese un correo válido";
        break;
      case "auth/invalid-phone-number":
        message =
          "El número telefónico es incorrecto, por favor verificar el número ingresado";
        break;
      case "auth/invalid-password":
        message =
          "El valor que se proporcionó para la propiedad del usuario password no es válido. Debe ser una string con al menos seis caracteres.";
        break;
      case "auth/invalid-photo-url":
        message =
          "El valor que se proporcionó para la propiedad del usuario photoURL no es válido. Debe ser una URL de string.";
        break;
      case "auth/phone-number-already-exists":
        message =
          "Otro usuario ya utiliza el número proporcionado, ingrese otro número de teléfono.";
        break;
      default:
        message = "Error al crear el registro";
    }
    console.log(message);
    return res.status(400).send({ message: message });
  }
};

const createAdmin = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const {
      email,
      password,
      phone,
      name,
      lastName,
      cedula,
      city,
      province,
      role,
    } = req.body;
    if (
      !email ||
      !password ||
      !phone ||
      !name ||
      !lastName ||
      !cedula ||
      !city ||
      !role
    ) {
      console.log(email, password, phone, name, lastName, cedula, city, role);
      return res.status(400).send({ message: "Missing fields" });
    }
    //Register User Firebase
    const adminRecord = await admin.auth().createUser({
      email,
      emailVerified: false,
      phoneNumber: phone,
      password: password,
      displayName: `${name} ${lastName}`,
    });
    await admin
      .auth()
      .setCustomUserClaims(adminRecord.uid, { administrador: true });

    const userDB = await User.create({
      uid: adminRecord.uid,
      email,
      name,
      lastName,
      cedula,
      phone,
      city,
      role,
      province,
    });
    res.send({
      status: "OK",
      message: "User Admin create Successfully",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error });
  }
};

const getUsers = async (req, res) => {
  try {
    const users = await User.find({
      role: { $ne: "admin" },
    });
    return res.status(200).json({ status: "OK", data: users });
  } catch (error) {
    return res.status(500).json({ status: "ERROR", message: error });
  }
};

const getOneUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findOne({
      _id: id,
    });
    res.send({
      status: "OK user found",
      data: user,
      message: "User saccessfull found",
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({ status: "ERROR", message: "Error getting user" });
  }
};

const getUserProfile = async (req, res) => {
  try {
    const { uid } = req.params;
    const user = await User.findOne({
      uid: uid,
    });
    res.send({
      status: "OK",
      data: user,
      message: "User profile saccessfull found",
    });
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .send({ status: "ERROR", message: "Erro getting user profile" });
  }
};

// Actualiza solo la foto del usuario autenticado (no se puede tocar a otros)
const updateMyPhoto = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { imageProfile } = req.body;
    if (!imageProfile.startsWith("https://res.cloudinary.com/")) {
      return res
        .status(400)
        .send({ status: "ERROR", message: "La imagen debe subirse a Cloudinary" });
    }

    const user = await User.findOneAndUpdate(
      { uid: req.user.uid },
      { imageProfile },
      { new: true }
    );
    if (user === null) {
      return res
        .status(404)
        .send({ status: "ERROR", message: "Usuario no encontrado" });
    }

    await admin.auth().updateUser(user.uid, { photoURL: imageProfile });

    res.send({
      status: "OK",
      message: "Foto de perfil actualizada",
      data: { imageProfile: user.imageProfile },
    });
  } catch (error) {
    console.log("error: ", error);
    res
      .status(500)
      .send({ status: "ERROR", message: "Error al actualizar la foto" });
  }
};

const updateUser = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { idUser } = req.params;
    const { name, lastName, cedula, imageProfile, provincie, city } = req.body;

    const user = await User.findOne({
      _id: idUser,
    });

    if (user !== null) {
      await admin.auth().updateUser(user.uid, {
        displayName: `${name} ${lastName}`,
        photoURL: imageProfile,
      });
      await User.findOneAndUpdate(
        {
          _id: idUser,
        },
        {
          name,
          lastName,
          cedula,
          imageProfile,
          provincie,
          city,
        }
      );
      res.send({ status: "OK", message: "User saccessfull updated" });
    } else {
      res
        .status(400)
        .send({ status: "OK", data: {}, message: "User not found" });
    }
  } catch (error) {
    console.log("error: ", error);
    res.status(500).send({ status: "ERROR", message: "Error updating User" });
  }
};

const deleteUser = async (req, res) => {
  try {
    const { idUser } = req.params;

    const user = await User.findOne({
      _id: idUser,
    });

    if (user !== null) {
      //Delete user Firebase
      await admin.auth().deleteUser(user.uid);

      //Delete user DB
      const userDB = await User.deleteOne({
        _id: idUser,
      });
      res.send({ status: "OK", message: "User saccessfull found" });
    } else {
      res.send({ status: "OK", data: {}, message: "User not found" });
    }
  } catch (error) {
    console.log(error);
    res.status(500).send({ status: "ERROR", message: "Error deleting user" });
  }
};

const deleteUserAlly = async (req, res) => {
  try {
    const { idUser } = req.params;
    const user = await User.findOne({
      _id: idUser,
    });
    if (user !== null) {
      const alliesUser = await Allies.find({
        user: idUser,
      });

      if (alliesUser.length > 0) {
        //Delete establishment alido by ID
        const allies = await Allies.findOneAndDelete({
          user: idUser,
        });
        //If establishment aliado delete saccesfull
        if (allies !== null) {
          //Delete locations referring to the aliado by ID
          const location = await Location.deleteMany({
            allies: allies._id,
          });
          //Delete products referring to the aliado by ID
          const product = await Product.deleteMany({
            allies: allies._id,
          });

          //Delete user firebase auth
          await admin.auth().deleteUser(user.uid);

          //Delete user DB
          await User.deleteOne({
            _id: idUser,
          });
          res.send({ status: "OK", message: "User saccessfull deleted" });
        } else {
          res
            .status(400)
            .send({ status: "ERROR", message: "Establishment not found" });
        }
      } else {
        // no tiene establecimiento eliminar directo
        //Delete user Firebase
        console.log("eliminar directo", user.uid);
        await admin.auth().deleteUser(user.uid);
        //Delete user DB
        const userDB = await User.deleteOne({
          _id: idUser,
        });
        res
          .status(200)
          .send({ status: "OK", message: "User saccessfull deleted" });
      }
    } else {
      res.status(400).send({ status: "ERROR", message: "User not found" });
    }
  } catch (error) {
    console.log("error: ", error);
    res
      .status(500)
      .send({ status: "ERROR", message: "Error deleting user ally" });
  }
};

module.exports = {
  user,
  getUsers,
  getUserProfile,
  createUser,
  getOneUser,
  deleteUser,
  updateUser,
  updateMyPhoto,
  createAdmin,
  deleteUserAlly,
};
