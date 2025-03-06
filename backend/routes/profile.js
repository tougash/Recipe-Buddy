const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");

const saltRounds = 10;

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

// Get Profile
router.get("/get_profile", async (req, res) => {
    console.log(req.body);
    
});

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
        const { newToken, decoded } = await updateJWT(token, bio, username);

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

module.exports = router;
