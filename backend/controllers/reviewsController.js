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
    await db.collection("reviews").find({ authorId: parseInt(userId) });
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

async function addReview(rating, comment, authorId, recipeId) {
    const db = await connectDB();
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


exports.getReviewsByUserId = async (req, res) => {
    console.log(req.body);
    const userId = parseInt(req.params.id);   

   // const reviews = await getReviewsByUserId(userId);
   res.json({requestData:{test:"weofie"}});
   //res.json({reviews}); // Merge both responses

   try {
    } catch (err) {
        console.error("Error getting review:", err);
    }
};