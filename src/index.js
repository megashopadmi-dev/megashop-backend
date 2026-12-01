const { ApolloServer } = require("apollo-server-express");
const { typeDefs } = require("../src/apollo/schema");
const { resolvers } = require("../src/apollo/resolvers");
const express = require("express");
const dotenv = require("dotenv");
const config = require("config");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
const cron = require('node-cron');
const router = require("./router/v1/category_router");

// Backup Mongo DB

//mongodump --db=megashop --archive=./megashop.gzip --gzip

//mongorestore --db=megashop --archive=./megashop.gzip --gzip

/*
const { spawn } = require("child_process");

const DB_NAME = "megashop";
const ARCHIVE_PATH = path.join(__dirname, "src", `${DB_NAME}.gzip`);


cron.schedule('', () => backupMongoDB())

function backupMongoDB() {
  const child = spawn("mongodump", [
    `--db=${DB_NAME}``--archive=${ARCHIVE_PATH}``--gzip`,
  ]);
  child.stdout.on("data", (data) => {
    console.log("stdout:\n", data);
  });

  child.stderr.on("data", (data) => {
    console.log("stderr:\n", Buffer.from(data).toString);
  });

  child.on("error", (error) => {
    console.log("error:\n", error);
  });

  child.on("exit", (code, signal) => {
    if (code) console.log('Procces exit with code', code)
    else if (signal) console.log('Process killed with signal', signal)
    else console.log('Backup is successfull')
  });
}
*/
//Swagger API REST
const swaggerUI = require("swagger-ui-express");
const swaggerJsDoc = require("swagger-jsdoc");

const swaggerSpec = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "MEGASHOP API REST",
      version: "1.0.0",
    },
    servers: [
      {
        url: "http://localhost:3000/api/v1",
      },
    ],
  },
  apis: [`${path.join(__dirname, "./router/v1/*.js")}`],
};

async function startApolloServer() {
  dotenv.config();

  const app = express();

  const routesV1 = require("./router/v1/index");
  // cors
  app.use(cors());

  //Swagger
  app.use(
    "/api-docs",
    swaggerUI.serve,
    swaggerUI.setup(swaggerJsDoc(swaggerSpec))
  );

  // Auth

  // parse application/x-www-form-urlencoded
  app.use(express.urlencoded());

  // parse application/json
  app.use(express.json());

  app.use(express.urlencoded());

  routesV1(app);

  // Routes
  const path = "/graphql";

  // Apollo Server
  const server = new ApolloServer({
    typeDefs,
    resolvers,
    playground: true,
    path,
  });

  await server.start();

  server.applyMiddleware({
    app,
  });

  const PORT = process.env.PORT || 4000;
  mongoose
    .connect(config.get("mongodb.host"))
    .then(() => {
      app.listen(PORT, "0.0.0.0", () => {
        console.log("SUCCESS CONNECT MONGODB");
      });
    })
    .catch((err) => {
      console.log("ERROR CONNECT MONGO", err);
    });
}

startApolloServer();
