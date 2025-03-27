const express = require("express");
const { ObjectId } = require("mongodb");
const router = express.Router();
const mongoose = require("mongoose");

const { connectDB } = require("../database.js");

// This router is for non-user recipes - no validation needed

async function getRecipeInfo(recipeId) {
    try {
        const db = await connectDB();
        const recipe = await db.collection("recipes").aggregate([
            {
                $match: { _id: parseInt(recipeId) } // Match recipe by ID
            },
            {
                $lookup: {
                    from: "users", // Join with the users table
                    localField: "authorId",
                    foreignField: "_id",
                    as: "authorDetails" // Alias for user info
                }
            },
            {
                $unwind: {
                    path: "$authorDetails",   // Flatten the user data (unwrap array)
                    preserveNullAndEmptyArrays: true  // Allow no matching user
                }
            },
            {
                $project: { // Return only relevant fields, exclude sensitive ones
                    _id: 1,
                    name: 1,
                    description: 1,
                    ingredients: 1,
                    authorId: 1,
                    prepTime: 1,
                    cookTime: 1,
                    serves: 1,
                    instructions: 1,
                    "authorDetails.username": 1 // Include only username
                }
            }
        ]).toArray();
        return recipe[0];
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

async function getReviewsByRecipeId(recipeId) {
    try {
        const db = await connectDB();
        const reviews = await db.collection("reviews").find({ recipeId: parseInt(recipeId) }).toArray();
        return reviews;
    } catch (err) {
        console.error("Error fetching ingredients:", err)
        return [];
    }
}

async function getTagsByRecipeId(recipeId) {
    try {
        const db = await connectDB();
        const tags = await db.collection("tagged").aggregate([
            {
                $match: { recipeId: parseInt(recipeId) } // Match by recipeId
            },
            {
                $lookup: {
                    from: "tags", // Join with the "tags" collection
                    localField: "tagId",
                    foreignField: "_id",
                    as: "tagDetails"
                }
            },
            {
                $unwind: "$tagDetails" // Convert tagDetails array to object
            },
            {
                $group: {
                    _id: "$recipeId",
                    tags: { $push: "$tagDetails.name" }
                }
            },
            {
                $project: {
                    _id: 0, // Remove _id field from output
                    tags: 1
                }
            }
        ]).toArray();

        return tags.length > 0 ? tags[0].tags : []; // Return only tag names array
    } catch (err) {
        console.error("Error fetching tags:", err);
        return [];
    }
}

async function getAuthorDetailsByRecipeId(recipeId) {
    try {
        const db = await connectDB();
        const recipe = await db.collection("recipes").findOne({ _id: parseInt(recipeId) });

        if (!recipe || !recipe.authorId) {
            return null; 
        }

        const author = await db.collection("users").findOne({ _id: recipe.authorId });

        return author ? { username: author.username, email: author.email, bio: author.bio } : null;
    } catch (err) {
        console.error("Error fetching author details:", err);
        return null;
    }
}

// API Route to get the recipe
exports.getRecipeById = async (req, res) => {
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
        const reviews = await getReviewsByRecipeId(recipeId);
        const tags = await getTagsByRecipeId(recipeId);
        const authorDetails = await getAuthorDetailsByRecipeId(recipeId);

        res.json({ ...recipe, ingredients, tags, reviews, authorDetails }); 
    } catch (err) {
        console.error("Error fetching recipe:", err);
        res.status(500).json({ error: "Internal server error" });
    }
};

// API Route to search for recipes
exports.searchRecipes = async (req, res) => {
    try {
        const keyword = req.params.keyword.trim();
        if (!keyword) {
            return res.status(400).json({ error: "Search keyword is required" });
        }

        const db = await connectDB();

        const tag = await db.collection("tags").findOne({ name: keyword });
        let recipes = [];

        if (tag) {
            console.log("Tag found:", tag);
            const taggedRecipes = await db.collection("tagged").find({ tagId: tag._id }).toArray();
            console.log("Tagged Recipes:", taggedRecipes); 

            if (taggedRecipes.length === 0) {
                return res.status(404).json({ message: `No recipes found for tag '${keyword}'` });
            }

            const recipeIds = taggedRecipes.map(t => t.recipeId);
            recipes = await db.collection("recipes").find({
                _id: { $in: recipeIds }
            }).toArray();
        } else {
            recipes = await db.collection("recipes").find({
                $or: [
                    { name: { $regex: keyword, $options: "i" } },
                    // { description: { $regex: keyword, $options: "i" } },
                    // { ingredients: { $regex: keyword, $options: "i" } }
                ]
            }).toArray();
        }

        if (recipes.length === 0) {
            return res.status(404).json({ message: `No matching recipes found for '${keyword}'` });
        }

        const fullRecipes = await Promise.all(recipes.map(async (recipe) => {
            const ingredients = await getIngredientsByRecipeId(recipe._id);
            const reviews = await getReviewsByRecipeId(recipe._id);
            const tags = await getTagsByRecipeId(recipe._id);
            const authorDetails = await getAuthorDetailsByRecipeId(recipe._id);

            return { ...recipe, ingredients, tags, reviews, authorDetails };
        }));

        res.json(fullRecipes);
    } catch (err) {
        console.error("Error searching recipes:", err);
        res.status(500).json({ error: "Internal server error" });
    }
};