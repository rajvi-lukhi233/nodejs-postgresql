import express from "express";
import {
  deleteUserProfile,
  getAllUser,
  getUserProfile,
  updateUserProfile,
} from "../controller/user.controller.js";
import { auth } from "../middleware/authMiddleware.js";
const route = express.Router();

route.get("/", auth, getUserProfile);
route.patch("/updateUser/:userId", auth, updateUserProfile);
route.delete("/deleteUser/:userId", auth, deleteUserProfile);
route.get("/userList", auth, getAllUser);

export default route;
