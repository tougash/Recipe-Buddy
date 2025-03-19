const express = require("express");
const authRouter = express.Router();
const jwt = require('jsonwebtoken');
const config = require("../config.json");

const authController = require("../controllers/authController")


/**
 * Authentication
 */
authRouter.post("/", authController.authenticate);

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
        console.log(err.message);
        return;
    }
}

module.exports = { validateToken, authRouter }