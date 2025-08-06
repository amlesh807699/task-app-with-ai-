const dotenv = require("dotenv");
dotenv.config(); // ✅ Must be first to load .env
console.log("PORT:", process.env.PORT);
console.log("MONGO_URI:", process.env.MONGO_URI ? "Loaded" : "Missing");
console.log("OPENAI_API_KEY:", process.env.OPENAI_API_KEY ? "Loaded" : "Missing");
const express = require("express");
const cors = require("cors");
const connectDB = require("./Config/DB");

// Import Routes after dotenv is loaded
const taskRoutes = require("./routes/TaskRoutes");
const authRoutes = require("./routes/AuthRoutes");
const AiRoutes = require("./routes/AiRoutes");

connectDB();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// Sample Route
app.get("/", (req, res) => {
  res.send("MERN Server with db.js is running!");
});

// Debug: Check if OpenAI Key is loaded
console.log("OpenAI Key Present?", !!process.env.OPENAI_API_KEY);

// Use Routes
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/ai", AiRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
