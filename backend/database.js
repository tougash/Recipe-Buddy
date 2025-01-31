const { MongoClient } = require("mongodb");
const bcrypt = require("bcrypt");
const config = require("./config.json");

const url = config.DBURL;
const dbName = config.DBName;

const saltRounds = 10;

async function createUser() {
    try {
        const client = await MongoClient.connect(url);
        console.log("Connected to MongoDB");

        const db = client.db(dbName);

        try {
            await db.createCollection("users");
            console.log("User table created!");
            await db.collection("users").createIndex({ username: 1 }, { unique: true });
        } catch (err) {
            console.error("User table creation error:", err);
            await client.close();
            return;
        }

        const userData = [{ username: "user1", password: "pass123" }];

        for (let user of userData) {
            const hashedPassword = await bcrypt.hash(user.password, saltRounds);
            user.password = hashedPassword;
        }

        try {
            await db.collection("users").insertMany(userData);
            console.log("User data inserted with hashed password");
        } catch (err) {
            console.error("User data insert error:");
        }

        await client.close();
    } catch (err) {
        console.error("MongoDB connection error:", err);
    }
}

createUser();