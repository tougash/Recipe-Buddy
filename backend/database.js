const { MongoClient } = require("mongodb");
const bcrypt = require("bcrypt");
const config = require("./config.json");
const fs = require("fs");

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
    //*NOTE*: use the lines below if old data persists
    // await db.collection("users").deleteMany({});
    // await db.collection("recipes").deleteMany({});
    // await db.collection("ingredients").deleteMany({});
    // await db.collection("tags").deleteMany({});
    // await db.collection("tagged").deleteMany({});
    // await db.collection("reviews").deleteMany({});
    // await db.collection("images").deleteMany({});
    // await db.collection("saved").deleteMany({});
    // console.log("Old user data cleared");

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

    try {
        await db.createCollection("ingredients");
        console.log("Ingredients table created!");
    } catch (err) {
        if (err.codeName !== "NamespaceExists") {
            console.error("Ingredients table creation error:", err);
        }
    }

    try {
        await db.createCollection("tags");
        console.log("Tags table created!");
    } catch (err) {
        if (err.codeName !== "NamespaceExists") {
            console.error("Tags table creation error:", err);
        }
    }

    try {
        await db.createCollection("tagged");
        console.log("Tagged table created!");
    } catch (err) {
        if (err.codeName !== "NamespaceExists") {
            console.error("Tagged table creation error:", err);
        }
    }

    try {
        await db.createCollection("reviews");
        console.log("Reviews table created!");
    } catch (err) {
        if (err.codeName !== "NamespaceExists") {
            console.error("Reviews table creation error:", err);
        }
    }

    try {
        await db.createCollection("saved");
        console.log("Saved recipe table created!");
    } catch (err) {
        if (err.codeName !== "NamespaceExists") {
            console.error("Saved recipe table creation error:", err);
        }
    }

    try {
        await db.createCollection("images");
        console.log("Images table created!");
    } catch (err) {
        if (err.codeName !== "NamespaceExists") {
            console.error("Images table creation error:", err);
        }
    }

    // Test Data (Only insert if collection is empty)
    const userCount = await db.collection("users").countDocuments();
    if (userCount === 0) {
        const userData = [
            { _id: 1001, username: "user1", password: "pass123", email: "1@1.com", bio: "I am user 1 haha" },
            { _id: 1002, username: "user2", password: "pass456", email: "2@2.ca", bio: "I go by the name user 2" }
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
        try {
            const recipeData = JSON.parse(fs.readFileSync("test_recipes.json", "utf-8"));
            await db.collection("recipes").insertMany(recipeData);
            console.log("Recipe data inserted");
        } catch (err) {
            console.error("Recipe data insert error:", err);
        }
    }

    
    const reviewCount = await db.collection("reviews").countDocuments();
    if (reviewCount === 0) {
        try {
            const recipeData = JSON.parse(fs.readFileSync("test_reviews.json", "utf-8"));
            await db.collection("reviews").insertMany(recipeData);
            console.log("Review data inserted");
        } catch (err) {
            console.error("Review data insert error:", err);
        }
    }

    const ingCount = await db.collection("ingredients").countDocuments();
    if (ingCount === 0) {
        try {
            const ingData = JSON.parse(fs.readFileSync("test_ingredients.json", "utf-8"));
            await db.collection("ingredients").insertMany(ingData);
            console.log("Ingredient data inserted");
        } catch (err) {
            console.error("Ingredient data insert error:", err);
        }
    }

    const tagCount = await db.collection("tags").countDocuments();
    if (tagCount === 0) {
        const tagData = [
            { _id: 1, name: "Quick" }, { _id: 2, name: "Breakfast" }, { _id: 3, name: "Vegan" },
            { _id: 4, name: "Lunch" }, { _id: 5, name: "Low Calorie" }, { _id: 6, name: "Holiday" },
            { _id: 7, name: "Dairy-Free" }, { _id: 8, name: "Dessert" }, {_id: 9, name: "Dinner"},
            {_id: 10, name: "Gluten-Free"}, {_id: 11, name: "Snack"}, {_id: 12, name: "Appetizer"}
        ];

        try {
            await db.collection("tags").insertMany(tagData);
            console.log("Tag data inserted");
        } catch (err) {
            console.error("Tag data insert error:", err);
        }
    }

    const taggedCount = await db.collection("tagged").countDocuments();
    if (taggedCount === 0) {
        try {
            const taggedData = JSON.parse(fs.readFileSync("test_tagged.json", "utf-8"));
            await db.collection("tagged").insertMany(taggedData);
            console.log("Tagged data inserted");
        } catch (err) {
            console.error("Tagged data insert error:", err);
        }
    }

    const savedCount = await db.collection("saved").countDocuments();
    if (savedCount === 0) {
        try {
            const savedData = JSON.parse(fs.readFileSync("test_saved.json", "utf-8"));
            await db.collection("saved").insertMany(savedData);
            console.log("Saved recipe data inserted");
        } catch (err) {
            console.error("Saved recipe data insert error:", err);
        }
    }

    const imageCount = await db.collection("images").countDocuments();
    if (imageCount === 0) {
        const imageData = [
            { _id: 101, recipe_id:1, image_name:"1.jpg" },
        ];


        try {
            await db.collection("images").insertMany(imageData);
            console.log("image data inserted");
        } catch (err) {
            console.error("image data insert error:", err);
        }
    }

}

module.exports = { connectDB };