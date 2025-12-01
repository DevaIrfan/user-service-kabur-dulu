import express from "express";
import { createBooking } from "../controllers/booking.controller.js";
import { authMiddleware } from "../utils/jwt.js";

const router = express.Router();

router.post("/", authMiddleware, createBooking);

export default router;
