import mongoose from "mongoose"

const recipeSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    imageUrl: { type: String, required: true },
    author: {
            fullName: { type: String, required: true }, // Author's username
            _id: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // Reference to User ID (if needed)
        },
        createdAt: { type: Date, default: Date.now },
});

const Recipe = mongoose.model("Recipe", recipeSchema);
export default Recipe
