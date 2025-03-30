const { ObjectId } = require("mongodb");
const { connectDB } = require("../database.js");
const mongoose = require("mongoose");
const fs = require('node:fs')

const jwt = require("jsonwebtoken");
const config = require("../config.json");


async function addRecipe(name, authorId, description, prepTime, cookTime, serves, instructions, ingredients, tags, image) {
    const db = await connectDB();
    
    // Get the latest _id and increment it
    const lastRecipe = await db.collection("recipes").find().sort({ _id: -1 }).limit(1).toArray();
    const newId = lastRecipe.length > 0 ? lastRecipe[0]._id + 1 : 1001;
    for(let i = 0; i < ingredients.length; i++)
    {
        await addIngredient(newId, ingredients[i].ingredient, ingredients[i].unit, ingredients[i].value);
    }
    if(tags) {
        for(let i = 0; i < tags.length; i ++) {
            await addTag(newId, tags[i]);
        }
    }
    await addImage(newId, image)
    await db.collection("recipes").insertOne({ _id: newId, name, authorId, description, prepTime,cookTime,serves, instructions});
}

async function addImage(recipe_id, image)
{
    const db = await connectDB();
    const lastRecipe = await db.collection("images").find().sort({ _id: -1 }).limit(1).toArray();
    const newId = lastRecipe.length > 0 ? lastRecipe[0]._id + 1 : 1001;
    const buffer = base64ToFile(image)
    fs.writeFile("./assets/" + recipe_id + ".jpg", buffer, err => {
        if (err) {
            console.error(err)
    } })
    await db.collection("images").insertOne({_id:newId, recipe_id:recipe_id, image_name: "" +recipe_id + ".jpg"})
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
    var tagId = await db.collection("tags").find({name:tag}).limit(1).toArray();
    tagId = tagId[0]._id
    await db.collection("tagged").insertOne({ _id: newId, recipe_id, tagId});
}

exports.createRecipe = async (req, res) => {
    //const session = await mongoose.startSession();
    //session.startTransaction();
    let tokenHeaderKey = config.tokenHeaderKey
    let token = req.header(tokenHeaderKey);
    const { name, authorId, description, prepTime,cookTime,serves, instructions, ingredient_list, tags, image } = req.body;
    
    if(!token || !name || !authorId)
    {
        //await session.abortTransaction();
        //session.endSession();
        return res.status(400).json({ error: "Token, name, and authorID are required" });
    }

    try {
        await addRecipe(name, authorId, description, prepTime,cookTime,serves, instructions, ingredient_list, tags, image);

        //await session.commitTransaction();
        //session.endSession();

        res.status(201).send("Recipe Created.");
    } catch (err) {
        if (err.code === 11000) {
            //await session.abortTransaction();
            //session.endSession();
            res.status(400).json({ error: "Recipe already exists" });
        } else {
            //await session.abortTransaction();
            //session.endSession();
            console.error("Error creating recipe:", err);
            res.status(500).json({ error: "Internal server error" });
        }
    }
};

exports.getSavedRecipeIds = async (req, res) => {
    //const session = await mongoose.startSession();
    //session.startTransaction();

    try {
      const db = await connectDB();
      const userId = Number(req.params.userId); // user Id as a URL parameter

      if (!userId) {
        //await session.abortTransaction();
        //session.endSession();
        return res.status(401).json({ error: "Unauthorized. User not found." });
      }

      const savedRecipes = await db.collection("saved")
      .find({ userId: userId })
      .project({ recipeId: 1, _id: 0 }) // Select only recipeId field
      .toArray();
      
      const recipeIds = savedRecipes.map(item => item.recipeId); // Extract IDs

      //await session.commitTransaction();
      //session.endSession();

      res.json(recipeIds); // Return only recipe IDs
    } catch (err) {
      //await session.abortTransaction();
      //session.endSession();
      res.status(500).json({ error: err.message });
    }
};

exports.saveRecipe = async (req, res) => {
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
        const db = await connectDB();
        const { userId, recipeId } = req.body;

        if (!userId || !recipeId) {
            await session.abortTransaction();
            session.endSession();
            return res.status(400).json({ error: "User ID and Recipe ID are required" });
        }

        // Check if the recipe is already saved
        const existing = await db.collection("saved").findOne({ userId, recipeId });
        if (existing) {
            await session.abortTransaction();
            session.endSession();
            return res.status(409).json({ message: "Recipe already saved" });
        }

        // Insert into the saved collection
        await db.collection("saved").insertOne({ userId, recipeId });

        await session.commitTransaction();
        session.endSession();

        res.status(201).json({ message: "Recipe saved successfully" });
    } catch (err) {
        await session.abortTransaction();
        session.endSession();
        console.error("Error saving recipe:", err);
        res.status(500).json({ error: "Internal server error" });
    }
}

exports.getRecipesByUserId = async (req, res) => {
    try {
        const userId = parseInt(req.params.id); // Ensure it's an integer

        if (isNaN(userId)) {
            return res.status(400).json({ error: "Invalid user ID format" });
        }

        const db = await connectDB();

        // Find all recipes created by this user
        const userRecipes = await db.collection("recipes")
        .find({ authorId: userId })
        .project({ _id: 1 }) // Select only recipeId field
        .toArray();

        const recipeIds = userRecipes.map(recipe => recipe._id);

        res.json({ recipeIds });
    } catch (err) {
        console.error("Error getting recipes by user ID:", err);
        res.status(500).json({ error: "Internal server error" });
    }
};

function base64ToFile(base64String) {
    // Remove data URL scheme if present
    const base64Data = base64String.replace(/^data:.+;base64,/, '');
    const byteCharacters = atob(base64Data); // Decode Base64 string
    const byteNumbers = new Array(byteCharacters.length);

    for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
    }

    return byteArray = new Uint8Array(byteNumbers);
}