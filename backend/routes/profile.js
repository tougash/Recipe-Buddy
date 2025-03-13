const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");

const saltRounds = 10;

const { connectDB } = require("../database.js");

const jwt = require("jsonwebtoken");
const config = require("../config.json");

async function updateProfileJWT(token, newBio, newUsername) {
    try {
        // Verify the token and decode it
        const decoded = jwt.verify(token, config.jwtSecretKey);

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

async function updateEmailJWT(token, newEmail) {
    try {
        // Verify the token and decode it
        const decoded = jwt.verify(token, config.jwtSecretKey);

        // Update the information
        const updatedData = {
            ...decoded, 
            email: newEmail || decoded.email, 
        };

        // Generate a new JWT with the updated data
        const newToken = jwt.sign(updatedData, config.jwtSecretKey); 

        return { newToken, decoded };
    } catch (err) {
        console.error("Error updating JWT:", err);
        throw new Error("Unable to update JWT");
    }
}

// Update Profile
router.post("/update_profile", async (req, res) => {
    console.log(req.body);

    let tokenHeaderKey = config.tokenHeaderKey;
    
    try {
        const { username, bio } = req.body;

        const token = req.header(tokenHeaderKey);

        // Validate incoming data
        if (!token || !bio || !username) {
            return res.status(400).json({ error: "Token, new bio, and new username are required" });
        }

        // Call the updateJWT function to generate a new token with updated profile info
        const { newToken, decoded } = await updateProfileJWT(token, bio, username);

        const db = await connectDB();
        await db.collection("users").updateOne(
            { username: decoded.username },
            { $set: { username: username, bio: bio } }
        );

        res.status(200).send(newToken);
    } catch (err) {
        console.error("Error updating profile:", err);
        res.status(500).json({ error: "Internal server error" });
    }
});

// Update Email
router.post("/update_email", async (req, res) => {
    console.log(req.body);

    let tokenHeaderKey = config.tokenHeaderKey;
    
    try {
        const { email } = req.body;

        const token = req.header(tokenHeaderKey);

        // Validate incoming data
        if (!token || !email) {
            return res.status(400).json({ error: "Token and email are required" });
        }

        // Call the updateJWT function to generate a new token with updated profile info
        const { newToken, decoded } = await updateEmailJWT(token, email);

        const db = await connectDB();
        await db.collection("users").updateOne(
            { username: decoded.username },
            { $set: { email: email } }
        );

        res.status(200).send(newToken);
    } catch (err) {
        console.error("Error updating email:", err);
        res.status(500).json({ error: "Internal server error" });
    }
});

// Update Password
router.post("/update_password", async (req, res) => {
    try {
        const { password } = req.body;
        const token = req.header(config.tokenHeaderKey);

        // Validate incoming data
        if (!password) {
            return res.status(400).json({ error: "Password is required" });
        }
        if (!token) {
            return res.status(400).json({ error: "Token is required" });
        }

        // Verify and decode the token
        const decoded = jwt.verify(token, config.jwtSecretKey);

        // Hash the new password before storing it
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        const db = await connectDB();
        await db.collection("users").updateOne(
            { username: decoded.username },
            { $set: { password: hashedPassword } }
        );

        res.status(200).json({ message: "Password updated successfully" });
    } catch (err) {
        console.error("Error updating password:", err);
        res.status(500).json({ error: "Internal server error" });
    }
});

module.exports = router;
