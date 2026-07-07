require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db"); 
const authRoutes = require("./routes/authRoutes"); 
const taskRoutes = require("./routes/taskRoutes"); 
const projectRoutes = require("./routes/projectRoutes");
const errorHandler = require("./middleware/errorMiddleware");

const app = express();


const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("./models/User");

// Middleware
app.use(cors());
app.use(express.json());
app.use(authRoutes);
app.use(taskRoutes);
app.use(projectRoutes);

//404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

//Global error handler
app.use(errorHandler);
const authMiddleware = require(
    "./middleware/authMiddleware"
);

// Debug (optional - you can remove later)
console.log("MONGO_URI:", process.env.MONGO_URI);

// Connect to MongoDB
connectDB();

// Import Task model
const Task = require("./models/tasks");

// Root route (test)
app.get("/", (req, res) => {
    res.send("Home is working ");
});

// Dashboard statistics
app.get("/stats", authMiddleware, async (req, res) => {
    try {

        const totalTasks = await Task.countDocuments();

        const completedTasks = await Task.countDocuments({
            completed: true,
        });

        const pendingTasks = await Task.countDocuments({
            completed: false,
        });

        const recentTasks = await Task.find()
            .sort({ createdAt: -1 })
            .limit(5);

        res.json({
            totalTasks,
            completedTasks,
            pendingTasks,
            recentTasks,
        });

    } catch (err) {
        res.status(500).json({
            message: err.message,
        });
    }
});

// Analytics route
app.get("/analytics", authMiddleware, async (req, res) => {
    try {

        const tasks = await Task.find();

        // Completed vs Pending
        const completed = tasks.filter(
            task => task.completed
        ).length;

        const pending = tasks.filter(
            task => !task.completed
        ).length;

        // Productivity by day
        const productivityMap = {};

        tasks.forEach(task => {

            const date = new Date(task.createdAt)
                .toLocaleDateString("en-US", {
                    weekday: "short",
                });

            productivityMap[date] =
                (productivityMap[date] || 0) + 1;
        });

        const productivityData = Object.keys(
            productivityMap
        ).map(day => ({
            day,
            tasks: productivityMap[day],
        }));

        res.json({
            completed,
            pending,
            productivityData,
        });

    } catch (err) {

        res.status(500).json({
            message: err.message,
        });

    }
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});