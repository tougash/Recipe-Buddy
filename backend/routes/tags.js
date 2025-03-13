const express = require("express");
const { ObjectId } = require("mongodb");
const router = express.Router();

const { connectDB } = require("../database.js");

async function getAllTags() {
    try {
        const db = await connectDB();
        const tags = await db.collection("tags").find({}).toArray();
        return tags;
    } catch (err) {
        console.error("Error fetching tags:", err);
        throw err;
    }
}

router.get("/all", async (req, res) => {
    try {
        const tags = await getAllTags();
        if (!tags || tags.length === 0) {
            return res.status(404).json({ error: "No tags found" });
        }
        res.json(tags);
    } catch (err) {
        console.error("Error fetching tags:", err);
        res.status(500).json({ error: "Internal server error" });
    }
});

module.exports = router;