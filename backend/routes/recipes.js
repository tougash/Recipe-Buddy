const express = require("express");
const { ObjectId } = require("mongodb");
const router = express.Router();

const { connectDB } = require("../database.js");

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

async function addRecipe(name, authorId, image, description, prepTime,cookTime,serves, instructions) {
    const db = await connectDB();
    
    // Get the latest _id and increment it
    const lastRecipe = await db.collection("recipes").find().sort({ _id: -1 }).limit(1).toArray();
    const newId = lastRecipe.length > 0 ? lastRecipe[0]._id + 1 : 1001;
    
    await db.collection("recipe").insertOne({ _id: newId, name, authorId, description, prepTime,cookTime,serves, instructions});
}

router.post("/create", async (req, res) => {
    console.log(req.body);
    const { name, authorId, image, description, prepTime,cookTime,serves, instructions } = req.body;

    try {
        await addRecipe(name, authorId, image, description, prepTime,cookTime,serves, instructions);
        res.status(201).json({ message: "Recipe created successfully" });
    } catch (err) {
        if (err.code === 11000) {
            res.status(300).json({ error: "Recipe already exists" });
        } else {
            console.error("Error creating recipe:", err);
            res.status(500).json({ error: "Internal server error" });
        }
    }
});

module.exports = router;