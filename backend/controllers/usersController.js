const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const mongoose = require("mongoose");

const saltRounds = 10;

const { connectDB } = require("../database.js");

async function getUsers() {
    try {
        const db = await connectDB();
        const users = await db.collection("users").find().toArray();
        console.log(users);
    } catch (err) {
        console.error("Error fetching users:", err);
    }
}

async function addUser(username, password, email) {
    const db = await connectDB();
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    
    // Get the latest _id and increment it
    const lastUser = await db.collection("users").find().sort({ _id: -1 }).limit(1).toArray();
    const newId = lastUser.length > 0 ? lastUser[0]._id + 1 : 1001;
    
    await db.collection("users").insertOne({ _id: newId, username, password: hashedPassword, email, bio: "Template Bio ..." });
}

const validateEmail = (email) => {
    // Regular expression for validating an email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

// Create a User
exports.registerUser = async (req, res) => {
    const session = await mongoose.startSession();
    session.startTransaction();

    console.log(req.body);
    const { username, password, email } = req.body;

    if (!username || !password || !email) {
        await session.abortTransaction();
        session.endSession();
        return res.status(400).json({ error: "Username, email and password are required" });
    }

    if (!validateEmail(email)) {
        await session.abortTransaction();
        session.endSession();
        return res.status(400).json({ error: "Email format is invalid" });
    }

    try {
        await addUser(username, password, email);

        await session.commitTransaction();
        session.endSession();

        res.status(201).json({ message: "User registered successfully" });
    } catch (err) {
        if (err.code === 11000) {
            await session.abortTransaction();
            session.endSession();
            res.status(400).json({ error: "Username already exists" });
        } else {
            await session.abortTransaction();
            session.endSession();
            console.error("Error registering user:", err);
            res.status(500).json({ error: "Internal server error" });
        }
    }
};
