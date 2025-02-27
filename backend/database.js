const { MongoClient } = require("mongodb");
const bcrypt = require("bcrypt");
const config = require("./config.json");

const url = config.DBURL;
const dbName = config.DBName;
const saltRounds = 10;

let client;
let db;

async function connectDB() {
    if (!client) {
        client = new MongoClient(url);

        try {
            await client.connect();
            console.log("Connected to MongoDB");

            db = client.db(dbName);
            await setupDB();
        } catch (err) {
            console.error("MongoDB connection error:", err);
            throw err;
        }
    }
    return db;
}

async function setupDB() {
    try {
        await db.createCollection("users");
        console.log("User table created!");
        await db.collection("users").createIndex({ username: 1 }, { unique: true });
    } catch (err) {
        if (err.codeName !== "NamespaceExists") {
            console.error("Users table creation error:", err);
        }
    }

    try {
        await db.createCollection("recipes");
        console.log("Recipes table created!");
    } catch (err) {
        if (err.codeName !== "NamespaceExists") {
            console.error("Recipes table creation error:", err);
        }
    }

    // Test Data (Only insert if collection is empty)
    const userCount = await db.collection("users").countDocuments();
    if (userCount === 0) {
        const userData = [
            { username: "user1", password: "pass123" },
            { username: "user2", password: "pass456" }
        ];

        for (let user of userData) {
            user.password = await bcrypt.hash(user.password, saltRounds);
        }

        try {
            await db.collection("users").insertMany(userData);
            console.log("User data inserted with hashed password");
        } catch (err) {
            console.error("User data insert error:", err);
        }
    }

    const recipeCount = await db.collection("recipes").countDocuments();
    if (recipeCount === 0) {
        const recipeData = [
            { name: "pasta" },
        ];

        try {
            await db.collection("recipes").insertMany(recipeData);
            console.log("Recipe data inserted with hashed password");
        } catch (err) {
            console.error("Recipe data insert error:", err);
        }
    }
}

module.exports = { connectDB };