const express = require("express");
const cors = require("cors");
require("dotenv").config();

const movieRoutes = require("./routes/movieRoutes");
const statisticsRoutes = require("./routes/statisticsRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health check route
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Movie Watchlist API is running successfully"
    });
});

// Movie Routes
app.use("/api/movies", movieRoutes);

// Statistics Routes
app.use("/api/statistics", statisticsRoutes);

// Handle Invalid Routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "API endpoint not found"
    });
});

// Server configuration
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});