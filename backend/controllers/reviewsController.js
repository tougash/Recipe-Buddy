const { ObjectId } = require("mongodb");

const { connectDB } = require("../database.js");

const express = require('express');
const cors = require('cors');
const mongoose = require("mongoose");
const Order = require('../models/Review');
const app = express();
app.use(cors());
app.use(express.json());

exports.getReviewsByRecipeId = async (req, res) => {
    try {
         const recipeId = parseInt(req.params.id);   

        const db = await connectDB();
        const reviews = await db.collection("reviews").find({ recipe_id: parseInt(recipeId) });
        res.json({reviews});

    } catch (err) {
        console.error("Error fetching reviews:", err)
        return [];
    }
}

async function addReview(rating, comment, authorId, recipeId) {
    const db = await connectDB();
    
    // Get the latest _id and increment it
   // const lastReview = await db.collection("reviews").find().sort({ _id: -1 }).limit(1).toArray();
    //const newId = lastRecipe.length > 0 ? lastReview[0]._id + 1 : 1;

    await db.collection("reviews").insertOne({authorId, recipeId, rating, comment});
}

exports.createReview = async (req, res) => {
    console.log(req.body);
    const {rating, comment, userId, recipeId} = req.body
    
    try {
        await addReview(rating, comment, userId, recipeId);
        res.status(201).json({ message: "review created successfully" });
    } catch (err) {
        if (err.code === 11000) {
            res.status(400).json({ error: "review already exists" });
        } else {
            console.error("Error creating review:", err);
            res.status(500).json({ error: "Internal server error" });
        }
    }
};