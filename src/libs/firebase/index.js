const firebase = require("firebase-admin");

// Credenciales: variable FIREBASE_SERVICE_ACCOUNT (JSON completo, para Render)
// o, en local, el archivo serviceAccountKey.json
const credentials = process.env.FIREBASE_SERVICE_ACCOUNT
  ? JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)
  : require("../../../serviceAccountKey.json");

firebase.initializeApp({
  credential: firebase.credential.cert(credentials),
  databaseURL: "https://covid19ec-da1e0.firebaseio.com",
});

module.exports = firebase;
