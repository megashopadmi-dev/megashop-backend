const admin = require("../../../libs/firebase");
const User = require("../../../mongo/models/user");
const path = require("path");
const ejs = require("ejs");
const shortUrl = require("node-url-shortener");
const { validationResult } = require("express-validator");
const axios = require("axios");

// Correos por la API de Brevo (Render gratis bloquea SMTP): ver libs/mailer.js
const transporter = require("../../../libs/mailer");

const registerUser = async (req, res) => {
  try {
    const {
      email,
      password,
      name,
      lastName,
      cedula,
      phone,
      imageProfile,
      province,
      city,
    } = req.body;

    // Register User Firebase
    const clientRecord = await admin.auth().createUser({
      email,
      emailVerified: false,
      phoneNumber: phone,
      password: password,
      displayName: `${name} ${lastName}`,
      photoURL: imageProfile,
    });
    await admin.auth().setCustomUserClaims(clientRecord.uid, { cliente: true });
    // Create User DB
    const userDB = await User.create({
      uid: clientRecord.uid,
      email,
      name,
      lastName,
      cedula,
      phone,
      imageProfile,
      province,
      city,
      // username,
    });

    if (userDB !== null) {
      const link = await admin.auth().generateEmailVerificationLink(email);
      ejs
        .renderFile(
          path.join(__dirname, "../../../views/template_verifiedEmail.ejs"),
          {
            user_firstname: `${userDB.name}`,
            user_lastname: `${userDB.lastName}`,
            email: `${userDB.email}`,
            confirm_link: `${link}`,
          }
        )
        .then((result) => {
            console.log("pasooooo");

            const objEmail = {
              from: '"MEGASHOP" <megashopecuador@gmail.com>', // remitente
              to: userDB.email, // destinatario
              subject: "Verificación de correo electrónico",
              html: result, // tu template renderizado con EJS
              cc: "megashopecuador@gmail.com", // opcional
            };

            transporter.sendMail(
                objEmail
              ,
              function (error, info) {
                if (error) {
                  // La cuenta ya quedó creada: no se devuelve error para que
                  // el usuario no intente registrarse otra vez con el mismo correo
                  console.log("Registro: no se envió la verificación:", error.message);
                  return res.send({
                    status: "OK",
                    emailSent: false,
                    message:
                      "Tu cuenta fue creada, pero no pudimos enviar el correo de verificación. Puedes solicitarlo de nuevo más tarde.",
                  });
                }
                console.log("info:", info);
                res.send({
                  status: "OK",
                  emailSent: true,
                  message:
                    "Gracias por registrarte, por favor verifique su correo electrónico",
                });
              }
            );
          }
      );
    } else {
      res
        .status(400)
        .send({ status: "user not found, email not sent", data: {} });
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

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log("login");
    const response = await axios.post(
      `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${process.env.FIREBASE_API_KEY}`,
      {
        email,
        password,
        returnSecureToken: true,
      }
    );
    res.send({ status: "OK", message: "Acceso correcto", data: response.data });
  } catch (error) {
    console.log("Error login: ", error.response.data)
    var message = "Error";
    switch (error.response.data.error.message) {
      case "EMAIL_NOT_FOUND":
        message =
          "No existe registro de usuario correspondiente a este identificador. Es posible que el usuario haya sido eliminado";
        break;
      case "INVALID_PASSWORD":
        message = "La contraseña no es válida o el usuario no tiene contraseña";
        break;
      case "USER_DISABLED":
        message =
          "La cuenta de usuario ha sido deshabilitada por un administrador";
        break;
      case "TOO_MANY_ATTEMPTS_TRY_LATER : Access to this account has been temporarily disabled due to many failed login attempts. You can immediately restore it by resetting your password or you can try again later.":
        message = "Error al acceder a la cuenta, intentelo nuevamente";
      default:
        message = "Error al acceder a su cuenta";
    }
    return res.status(400).send({ message: message });
  }
};
//Restart password and send email with nodemailer SDK
const restartPassword = async (req, res) => {
  try {
    const { emailUser } = req.body;
    const newEmailUser = emailUser.trim();

    const user = await User.findOne({
      email: newEmailUser,
    });

    if (user !== null) {
      const link = await admin.auth().generatePasswordResetLink(newEmailUser);
      ejs
        .renderFile(
          path.join(__dirname, "../../../views/template_restartPassword.ejs"),
          {
            user_firstname: `${user.name}`,
            user_lastname: `${user.lastName}`,
            email: `${user.email}`,
            confirm_link: `${link}`,
          }
        )

         .then((result) => {
            console.log("pasooooo");

            const objEmail = {
              from: '"MEGASHOP" <megashopecuador@gmail.com>', // remitente
              to: newEmailUser, // destinatario
              subject: "Recuperar contraseña",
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
                      "Link de reseteo generado y enviado correctamente",
                  });
                }
              }
            );
          }
      );
    } else {
      res.status(400).send({ status: "Email not found", data: {} });
    }
  } catch (error) {
    console.log("ERROR", error);
    res.status(500).send({ status: "ERROR", message: error.message });
  }
};

const emailVerified = async (req, res) => {
  try {
    const { emailUser } = req.body;
    let newUrl = "";
    const user = await User.findOne({
      email: emailUser,
    });

    if (user !== null) {
      const link = await admin.auth().generateEmailVerificationLink(emailUser);
      ejs
        .renderFile(
          path.join(__dirname, "../../../views/template_verifiedEmail.ejs"),
          {
            user_firstname: `${user.name}`,
            user_lastname: `${user.lastName}`,
            email: `${user.email}`,
            confirm_link: `${link}`,
          }
        )

         .then((result) => {
            console.log("pasooooo");

            const objEmail = {
              from: '"MEGASHOP" <megashopecuador@gmail.com>', // remitente
              to: emailUser, // destinatario
              subject: "Verificar Registro de Usuario",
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
                      "Link de verificación de registro generado y enviado correctamente",
                  });
                }
              }
            );
          }
      );
    } else {
      res.status(400).send({ status: "User not found by email", data: {} });
    }
  } catch (error) {
    console.log("ERROR", error);
    res.status(500).send({ status: "ERROR", message: error.message });
  }
};

const updatePassword = async (req, res) => {
  try {
    const { email, oldPassword, newPassword } = req.body;
    const login = await axios.post(
      `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${process.env.FIREBASE_API_KEY}`,
      {
        email,
        password: oldPassword,
        returnSecureToken: true,
      }
    );
    console.log(login);
    //Encontramos el usuario para obtener su uid
    const user = await User.findOne({
      email: email,
    });
    //Actualizamos las contraseña con el método de Firebase upddateUser
    console.log(newPassword);
    const userUpdate = await admin
      .auth()
      .updateUser(user.uid, { password: newPassword });
    console.log(userUpdate);
    res.status(200).send({ status: "Contraseña actualizada correctamente" });
  } catch (error) {
    console.log(error, "error");
    console.log(error.response.data, "error");
    var message = "Error";
    switch (error.response.data.error.message) {
      case "EMAIL_NOT_FOUND":
        message =
          "El correo proporcionado no existe, ingrese nuevamente el correo";
        break;
      case "INVALID_PASSWORD":
        message = "Contraseña incorrecta, ingrese nuevamente la contraseña";
        break;
      default:
        message = "Error al actualizar";
    }
    console.log(message);
    return res.status(400).send({ message: message });
  }
};

// Renueva el idToken de Firebase (dura 1 hora) con el refreshToken del login.
// Responde con la misma forma que el login: { data: { idToken, refreshToken } }
const refreshToken = async (req, res) => {
  try {
    const token = req.body && req.body.refreshToken;
    if (!token) {
      return res.status(400).send({ message: "Falta el refreshToken" });
    }
    const response = await axios.post(
      `https://securetoken.googleapis.com/v1/token?key=${process.env.FIREBASE_API_KEY}`,
      { grant_type: "refresh_token", refresh_token: token }
    );
    const { id_token, refresh_token, expires_in } = response.data;
    res.send({
      status: "OK",
      data: { idToken: id_token, refreshToken: refresh_token, expiresIn: expires_in },
    });
  } catch (error) {
    console.log("Error refresh: ", error.response ? error.response.data : error.message);
    return res.status(401).send({ message: "La sesión expiró, vuelve a iniciar sesión" });
  }
};

module.exports = {
  loginUser,
  refreshToken,
  registerUser,
  restartPassword,
  updatePassword,
  emailVerified,
};
