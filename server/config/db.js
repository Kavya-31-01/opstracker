
const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected successfully!");
    } catch (error) {
    console.error("MongoDB connection failed:");
    console.error("Main error:", error.message);

    if (error.reason && error.reason.servers) {
        for (const [address, server] of error.reason.servers) {
            console.error("\nServer:", address);
            console.error("Underlying error:", server.error);
        }
    }

    process.exit(1);
}
};

module.exports = connectDB;
