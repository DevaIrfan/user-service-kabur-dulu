import express from "express";
import { authMiddleware } from "../utils/jwt.js";
import {
  getProfile,
  updateProfile,
  deleteUser,
  getUserReservations,
} from "../controllers/user.controller.js";

const router = express.Router();

// semua route user butuh login
router.get("/profile", authMiddleware, getProfile);
router.put("/profile", authMiddleware, updateProfile);
router.delete("/profile", authMiddleware, deleteUser);

// history pemesanan user
router.get("/reservations", authMiddleware, getUserReservations);

export default router;
