require("dotenv").config();

const express = require("express");
const cors = require("cors");

const tasksRoutes = require("./routes/tasks.routes");
const authRoutes = require("./routes/auth.routes");

const app = express();

// 1) CORS first
app.use(
  cors({
    origin: ["http://127.0.0.1:5500", "http://localhost:5500"],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

// 2) JSON parsing
app.use(express.json());

// Health check
app.get("/api/health", (req, res) => {
  res.json({ ok: true });
});

// 3) Routes after middleware
app.use("/api/auth", authRoutes);
app.use("/api/tasks", tasksRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
