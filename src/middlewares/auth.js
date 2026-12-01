
const admin = require("../libs/firebase");

const getAuthToken = (req, res, next) => {
  if (
    req.headers.authorization &&
    req.headers.authorization.split(" ")[0] === "Bearer"
  ) {
    req.authToken = req.headers.authorization.split(" ")[1];
  } else {
    req.authToken = null;
  }
  next();
};

const checkIfAuthenticated = (req, res, next) => {
  getAuthToken(req, res, async () => {
    try {
      const { authToken } = req;
      console.log("entrooo a validar si tieen token");
      const userInfo = await admin.auth().verifyIdToken(authToken);
      // req.authId = userInfo.uid;
      const { uid, email } = userInfo;
      req.user = { uid, email };
      return next();
    } catch (e) {
      console.log("error ", e);
      return res
        .status(401)
        .send({ error: "Usted no está autorizado a realizar esta solicitud" });
    }
  });
};

const checkIfAdmin = (req, res, next) => {
  getAuthToken(req, res, async () => {
    try {
      const { authToken } = req;
      const userInfo = await admin.auth().verifyIdToken(authToken);
      if (userInfo.admin === true) {
        console.log("es administador");
        // req.authId = userInfo.uid;
        const { uid, email } = userInfo;
        req.user = { uid, email };
        return next();
      } else {
        console.log("no es admin");
        return res.status(401).send({ error: "no eres administrador" });
      }
    } catch (error) {
      console.log(error);
      return res
        .status(401)
        .send({ error: "Usted no está autorizado a realizar esta solicitud" });
    }
  });
};

const checkIfAliado = (req, res, next) => {
  getAuthToken(req, res, async () => {
    try {
      const { authToken } = req;
      const userInfo = await admin.auth().verifyIdToken(authToken);
      if (userInfo.aliado === true) {
        const { uid, email } = userInfo;
        req.user = { uid, email };
        return next();
      } else {
        console.log("no es aliado");
        return res.status(401).send({ error: "no eres aliado" });
      }
    } catch (error) {
      console.log(error);
      return res
        .status(401)
        .send({ error: "Usted no está autorizado a realizar esta solicitud" });
    }
  });
};

const checkIfDealer = (req, res, next) => {
  getAuthToken(req, res, async () => {
    try {
      const { authToken } = req;
      const userInfo = await admin.auth().verifyIdToken(authToken);
      console.log(userInfo.distribuidor);
      if (userInfo.distribuidor === true) {
        const { uid, email } = userInfo;
        req.user = { uid, email };
        return next();
      } else {
        console.log("no es distribuidor");
        return res.status(401).send({ error: "no eres distribuidor" });
      }
    } catch (error) {
      console.log(error);
      return res
        .status(401)
        .send({ error: "Usted no está autorizado a realizar esta solicitud" });
    }
  });
};

module.exports = { checkIfAuthenticated, checkIfAdmin, checkIfAliado, checkIfDealer};
