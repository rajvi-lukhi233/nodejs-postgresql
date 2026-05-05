import express from "express";
import authRoute from "./auth.route.js";
import userRoute from "./user.route.js";
import postRoute from "./post.route.js";

const route = express.Router();

route.use("/auth", authRoute);
route.use("/user", userRoute);
route.use("/post", postRoute);

export default route;
