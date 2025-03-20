const { ObjectId } = require("mongodb");

const { connectDB } = require("../database.js");

const mongoose = require("mongoose");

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

exports.getAll = async (req, res) => {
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
};
