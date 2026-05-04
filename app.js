import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";

// routes
import userRoute from "./route/userRoute.js";
import transferRoute from "./route/transferRoute.js";

dotenv.config();

const app = express();

// 🔧 MIDDLEWARE
app.use(express.json()); // parse JSON body

// 🌐 HEALTH CHECK (optional but useful)
app.get("/", (req, res) => {
  res.send("API is running...");
});

// 🚀 ROUTES
app.use("/api/users", userRoute);
app.use("/api/transfer", transferRoute);

// ❌ GLOBAL ERROR HANDLER (basic)
app.use((err, req, res, next) => {
  console.error(err.stack);

  res.status(500).json({
    status: "error",
    message: err.message || "Something went wrong"
  });
});

// 🗄️ DATABASE CONNECTION
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");

    // 🚀 START SERVER ONLY AFTER DB CONNECTS
    const PORT = process.env.PORT || 4050;

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });

  })
  .catch((err) => {
    console.error("❌ DB connection failed:", err.message);
  });