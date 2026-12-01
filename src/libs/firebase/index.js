const firebase = require("firebase-admin");
const credentials = require("../../../serviceAccountKey.json");

firebase.initializeApp({
  credential: firebase.credential.cert(credentials),
  databaseURL: "https://covid19ec-da1e0.firebaseio.com",
});

module.exports = firebase;
