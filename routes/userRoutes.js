import express from "express";
import db from "../config/db.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";
import {
  createUser,
  getAllUsers,
  getUser,
  updateUser,
  deleteUser,
  loginUser 
} from "../controllers/userController.js";
const router = express.Router();
// CREATE USER
router.post("/", createUser);
//Login User
router.post("/login", loginUser);
//Get All User
router.get("/", protect, adminOnly, getAllUsers);
//Get One User
router.get("/:id",protect, getUser);
// UPDATE USER
router.put("/:id",protect, updateUser);
// DELETE USER
router.delete("/:id",protect,deleteUser);
export default router;