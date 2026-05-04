import express from "express";
import { userController } from "../controller/userController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// ✅ Register
router.post("/register", userController.register);

// ✅ Login
router.post("/login", userController.login);

// ✅ Get Profile (protected)
router.get("/profile", protect, userController.getProfile);

// ✅ Set Transaction PIN (protected)
router.post("/set-pin", protect, userController.setTransactionPin);

export default router;