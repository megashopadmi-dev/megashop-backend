const dotenv = require('dotenv');
dotenv.config();
module.exports = {
  port: 3000,
  domain: 'localhost',

  // Database
  mongodb: {
    port: 27017,
    host: process.env.MONGO,
  },
};
