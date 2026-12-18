
const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");
const issueRoutes = require("./routes/issueRoutes");
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/issues", issueRoutes);

// Test route
app.get("/", (req, res) => {
    res.send("Welcome to OpsTrack API!");
});

// Server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`OpsTrack server is running on port ${PORT}`);
    });
};

startServer();
