import express from "express"
import Recipe from "../models/Recipe.js"
export const recipeRoutes = express.Router()

// Add a new recipe
// ✅ Corrected route
recipeRoutes.post("/add", async (req, res) => {
    try {
        console.log("we are in the route");

        // ✅ Include author in the destructuring
        const { title, description, imageUrl, author } = req.body;
          if (!author || !author.fullName || !author._id) {
            return res.status(400).json({ error: "Author fullName and _id are required" });
        }

        // ✅ Now author will be defined
        const newRecipe = new Recipe({ 
            title, 
            description, 
            imageUrl,
            author: {
                fullName: author.fullName,
                _id: author._id
            }
        });

        await newRecipe.save();
        res.status(201).json({ message: "Recipe added successfully!", newRecipe });
    } catch (error) {
        console.error("Error adding recipe:", error.message);
        res.status(500).json({ error: error.message });
    }
});

// Get all recipes
recipeRoutes.get("/", async (req, res) => {
    try {
        const recipes = await Recipe.find();
        res.json(recipes);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


