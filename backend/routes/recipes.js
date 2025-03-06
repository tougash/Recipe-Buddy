const express = require("express");
const { ObjectId } = require("mongodb");
const router = express.Router();

const { connectDB } = require("../database.js");

// This router is for non-user recipes - no validation needed

async function getRecipeInfo(recipeId) {
    try {
        const db = await connectDB();
        const recipe = await db.collection("recipes").findOne({ _id: parseInt(recipeId) });
        return recipe;
    } catch (err) {
        console.error("Error fetching recipe:", err);
        return null;
    }
}

async function getIngredientsByRecipeId(recipeId) {
    try {
        const db = await connectDB();
        const ingredients = await db.collection("ingredients").find({ recipe_id: parseInt(recipeId) }).toArray();
        return ingredients;
    } catch (err) {
        console.error("Error fetching ingredients:", err)
        return [];
    }
}

// API Route to get the recipe
router.get("/:id", async (req, res) => {
    try {
        const recipeId = parseInt(req.params.id);   
        if (isNaN(recipeId)) {
            return res.status(400).json({ error: "Invalid recipe ID format" });
        }

        // Get recipe and ingredients
        const recipe = await getRecipeInfo(recipeId);
        if (!recipe) {
            return res.status(404).json({ error: `Recipe not found for ID: ${recipeId}` });
        }
        const ingredients = await getIngredientsByRecipeId(recipeId);

        res.json({ ...recipe, ingredients }); // Merge both responses
    } catch (err) {
        console.error("Error fetching recipe:", err);
        res.status(500).json({ error: "Internal server error" });
    }
});

module.exports = router;