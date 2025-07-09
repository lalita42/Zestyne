import mongoose from "mongoose"

const BlogSchema = new mongoose.Schema({
    title: String,
    content: String,
    imageUrl: String,
    author: {
        fullName: { type: String, required: true }, // Author's username
        _id: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // Reference to User ID (if needed)
    },
    createdAt: { type: Date, default: Date.now },
});

const Blog = mongoose.model("Blog", BlogSchema);
export default Blog