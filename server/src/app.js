
const express = require("express");
const cors = require("cors");

const applicationRoutes = require("./routes/applicationRoutes");
const errorMiddleware = require("./middleware/errorMiddleware");

const app = express();

app.use(cors({
  origin: "http://localhost:5173",
}));

app.use(express.json());

// Health check
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "PrepTrack API is running successfully!",
  });
});

// Application routes
app.use("/api/applications", applicationRoutes);

// Error handling
app.use(errorMiddleware);

module.exports = app;
