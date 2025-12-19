require("dotenv").config({ path: "./config.env" });

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const userRoutes = require("./Routes/userRoutes");
const requestRoutes = require("./Routes/requestRoutes");
const authRoutes = require("./Routes/authRoutes");

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// connect database
connectDB();

// routes
app.use("/api", userRoutes);
app.use("/api", requestRoutes);
app.use("/api", authRoutes);

// test route
app.get("/", (req, res) => {
  res.send("Backend running");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
