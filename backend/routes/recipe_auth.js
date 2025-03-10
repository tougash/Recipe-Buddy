const express = require("express");
const { ObjectId } = require("mongodb");
const router = express.Router();

const { connectDB } = require("../database.js");

const jwt = require("jsonwebtoken");
const config = require("../config.json");

async function updateJWT(token, newBio, newUsername) {
    try {
        // Verify the token and decode it
        const decoded = jwt.verify(token, config.jwtSecretKey);
        console.log(decoded);

        // Update the information
        const updatedData = {
            ...decoded, 
            bio: newBio || decoded.bio, 
            username: newUsername || decoded.username, 
        };

        // Generate a new JWT with the updated data
        const newToken = jwt.sign(updatedData, config.jwtSecretKey); 

        return { newToken, decoded };
    } catch (err) {
        console.error("Error updating JWT:", err);
        throw new Error("Unable to update JWT");
    }
}


async function addRecipe(name, authorId, description, prepTime, cookTime, serves, instructions, ingredients, tag) {
    const db = await connectDB();
    
    // Get the latest _id and increment it
    const lastRecipe = await db.collection("recipes").find().sort({ _id: -1 }).limit(1).toArray();
    const newId = lastRecipe.length > 0 ? lastRecipe[0]._id + 1 : 1001;
    
    for(let i = 0; i < ingredients.length; i++)
    {
        await addIngredient(newId, ingredients[i].ingredient, ingredients[i].unit, ingredients[i].value);
    }

    await addTag(newId, tag);

    await db.collection("recipes").insertOne({ _id: newId, name, authorId, description, prepTime,cookTime,serves, instructions});
}

async function addIngredient(recipe_id, measurement, name, value) {
    const db = await connectDB();
    
    // Get the latest _id and increment it
    const lastIngredient = await db.collection("ingredients").find().sort({ _id: -1 }).limit(1).toArray();
    const newId = lastIngredient.length > 0 ? lastIngredient[0]._id + 1 : 1001;

    await db.collection("ingredients").insertOne({ _id: newId, recipe_id, name, measurement, value});
}

async function addTag(recipe_id, tag) {
    const db = await connectDB();
    const lastTag = await db.collection("tagged").find().sort({ _id: -1 }).limit(1).toArray();
    const newId = lastTag.length > 0 ? lastTag[0]._id + 1 : 1001;
    await db.collection("tagged").insertOne({ _id: newId, recipe_id, tag});
}

router.post("/create", async (req, res) => {
    console.log(req.body);
    const { name, authorId, description, prepTime,cookTime,serves, instructions, ingredient_list, tag } = req.body;
    
    try {
        await addRecipe(name, authorId, description, prepTime,cookTime,serves, instructions, ingredient_list, tag);
        res.status(201).json({ message: "Recipe created successfully" });
    } catch (err) {
        if (err.code === 11000) {
            res.status(400).json({ error: "Recipe already exists" });
        } else {
            console.error("Error creating recipe:", err);
            res.status(500).json({ error: "Internal server error" });
        }
    }
});

module.exports = router;