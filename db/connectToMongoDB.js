import mongoose from "mongoose";
import dotenv from 'dotenv';

dotenv.config();

export const connectToMongoDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI); // ✅ No deprecated options
        console.log("✅ MongoDB Connected Successfully!");
    } catch (error) {
        console.error("❌ MongoDB Connection Failed:", error.message);
        process.exit(1); // Optional: force exit on failure
    }
};
