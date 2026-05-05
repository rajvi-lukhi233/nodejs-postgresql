import express from "express";
import { connectDb } from "./config.js/dbConfig.js";
import { createResponseHandler } from "smart-response";
import db from "./model/index.model.js";
import indexRoute from "./route/index.route.js";

const app = express();
const port = process.env.PORT;

app.use(express.json());
app.use(createResponseHandler());
app.use("/api", indexRoute);

const startServer = async () => {
  try {
    await connectDb();
    await db.sequelize.sync({ alter: true });

    app.listen(port, () => {
      console.log(`server running on port ${port}`);
    });
  } catch (err) {
    console.log("Failed to connect DB:", err);
  }
};

startServer();
