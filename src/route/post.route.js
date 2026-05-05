import express from "express";
import {
  addNewPost,
  getUserWiseAllPost,
} from "../controller/post.controller.js";
import { auth } from "../middleware/authMiddleware.js";
const route = express.Router();

route.post("/addNewPost", auth, addNewPost);
route.get("/getAllPost", auth, getUserWiseAllPost);

export default route;
