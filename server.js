const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const taskRoutes = require("./routes/taskRoutes");

dotenv.config();

const app = express();

// Middleware
app.use(express.json());

// MongoDB connection
connectDB();

// Home route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Task Management API is running!"
    });
});

// Task routes
app.use("/api/tasks", taskRoutes);

// Unknown route handling
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});