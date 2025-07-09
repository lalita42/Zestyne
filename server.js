import dotenv from 'dotenv'
import express from "express"
import cors from "cors"
import {connectToMongoDB} from  "./db/connectToMongoDB.js"
import {authRoutes} from './routes/authRoutes.js'
import {recipeRoutes} from "./routes/recipeRoutes.js"
import {blogRoutes} from "./routes/blogRoutes.js"
import Blog from "./models/blog.js"
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(cors());

// Connect to MongoDB
connectToMongoDB();

// Routes
app.use("/api/auth",authRoutes)
app.use("/api/recipes",recipeRoutes)
app.use("/api/blogs",blogRoutes);

// Default Route
app.get("/", (req, res) => {
    res.send("Backend is Running 🚀");
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

