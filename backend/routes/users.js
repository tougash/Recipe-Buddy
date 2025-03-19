const express = require("express");
const router = express.Router();
const usersController = require("../controllers/usersController")

// Create a User
router.post("/register", usersController.registerUser);

module.exports = router;