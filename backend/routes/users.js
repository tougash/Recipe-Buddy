const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");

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

// Create a User
router.post("/register", async (req, res) => {
    console.log(req.body);
    try {
        const { username, password } = req.body;
        if (!username || !password) {
            return res.status(400).json({ error: "Username and password are required" });
        }

        const db = await connectDB();
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        await db.collection("users").insertOne({ username, password: hashedPassword });
        res.status(201).json({ message: "User registered successfully" });
    } catch (err) {
        if (err.code === 11000) {
            res.status(400).json({ error: "Username already exists" });
        } else {
            console.error("Error registering user:", err);
            res.status(500).json({ error: "Internal server error" });
        }
    }
});

module.exports = router;