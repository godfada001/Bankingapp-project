import express from "express";
import { transfer } from "../controller/transferController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// 💸 Transfer money (protected route)
router.post("/", protect, transfer);

export default router;