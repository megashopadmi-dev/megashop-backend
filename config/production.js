module.exports = {
  port: 3000,
  domain: "megashop.com",

  // Database
  mongodb: {
    port: 27017,
    host: process.env.MONGO_PRODUCTION,
  },
};
