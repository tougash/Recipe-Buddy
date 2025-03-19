const express = require("express");
const { ObjectId } = require("mongodb");
const router = express.Router();
const recipe_authController = require("../controllers/recipe_authController")

router.post("/create", recipe_authController.createRecipe);

module.exports = router;