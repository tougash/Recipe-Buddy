const express = require("express");
const authRouter = express.Router();
const jwt = require('jsonwebtoken');
const config = require("../config.json");

const { MongoClient } = require("mongodb");
const bcrypt = require("bcrypt");

const url = config.DBURL;
const dbName = config.DBName;

/**
 * Authentication
 */
authRouter.post("/", (req, res) => {
    checkUserCredentials(req.body.username, req.body.password)
        .then((result) => {
            console.log(result);
            if (result) {
                let jwtSecretKey = config.jwtSecretKey;
                let data = {
                    time: Date(),
                    username: req.body.username
                };

                const token = jwt.sign(data, jwtSecretKey);
                res.send(token);
            } else {
                console.log("Invalid credentials");
                res.status(404).send("Invalid username or password");
            }
        })
        .catch((err) => {
            console.error("Error in authentication:", err);
            res.status(500).send("Internal server error");
        });
});

async function checkUserCredentials(username, password) {
    const client = new MongoClient(url);

    try {
        await client.connect();
        console.log("Connected to MongoDB");

        const db = client.db(dbName);
        const user = await db.collection("users").findOne({ username });

        if (!user) {
            console.log("User not found");
            return false;
        }

        // Compare input password with stored hash
        const isMatch = await bcrypt.compare(password, user.password);

        if (isMatch) {
            console.log("Login successful!");
            return true;
        } else {
            console.log("Incorrect password");
            return false;
        }
    } catch (err) {
        console.error("Error:", err);
        return false;
    } finally {
        await client.close();
    }
}


function validateToken(req, res) {
    let tokenHeaderKey = config.tokenHeaderKey;
    let jwtSecretKey = config.jwtSecretKey;
    
    try {
        const token = req.header(tokenHeaderKey);

        if (!token) {
            console.log("Access Denied");
            return;
        }

        const verified = jwt.verify(token, jwtSecretKey);
        if (verified) {
            return verified;
        } else {
            console.log("Access Denied");
            return;
        }
    } catch (err) {
        console.log("HEHE" + err.message);
        return;
    }
}

module.exports = { validateToken, authRouter }