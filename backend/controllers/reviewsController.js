const { ObjectId } = require("mongodb");

const { connectDB } = require("../database.js");

const express = require('express');
const cors = require('cors');
const mongoose = require("mongoose");
const Order = require('../models/Review');
const app = express();
app.use(cors());
app.use(express.json());


async function getAllReviews(recipeId) {
    const db = await connectDB();
    await db.collection("reviews").find({ recipeId: parseInt(recipeId) });
}

async function getAllReviewsByUserId(userId) {
    const db = await connectDB();
    
    const reviews = await db.collection("reviews").aggregate([
        {
            $match: { authorId: parseInt(userId) } // Filter reviews by userId
        },
        {
            $lookup: {
                from: "recipes",
                localField: "recipeId", // Match recipeId in reviews
                foreignField: "_id", // Match _id in recipes
                as: "recipeDetails" // Store result as recipeDetails
            }
        },
        {
            $unwind: "$recipeDetails" // Convert array to object
        },
        {
            $project: {
                _id: 1,
                authorId: 1,
                recipeId: 1,
                rating: 1,
                comment: 1,
                recipeName: "$recipeDetails.name"
            }
        }
    ]).toArray();

    return reviews;
}

exports.getReviewsByRecipeId = async (req, res) => {
    try {
        const recipeId = parseInt(req.params.id);   
        if (isNaN(recipeId)) {
            return res.status(400).json({ error: "Invalid recipe ID format" });
        }
    //    const reviews = await db.collection("reviews")
     //   .find({ recipeId: 7 })
      //  .toArray();
          

        res.json({x:"oeuwhw"});
     //   res.json(reviews);
    } catch (err) {
        console.error("Error fetching reviews:", err)
        return [];
    }
}

async function addReview(rating, comment, authorId, recipeId, authorUsername) {
    const db = await connectDB();
    await db.collection("reviews").insertOne({authorId, recipeId, rating, comment, authorUsername});
}

exports.createReview = async (req, res) => {
    console.log(req.body);
    const {rating, comment, userId, recipeId, username} = req.body
    
    try {
        await addReview(rating, comment, userId, recipeId, username);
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

exports.getReviewsByUserId = async (req, res) => {
    try {
        const userId = parseInt(req.params.id);
        const reviews = await getAllReviewsByUserId(userId);
        
        res.json({ reviews });
    } catch (err) {
        console.error("Error getting reviews:", err);
        res.status(500).json({ error: "Internal server error" });
    }
};