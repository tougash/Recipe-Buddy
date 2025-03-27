const express = require("express");
const { ObjectId } = require("mongodb");
const router = express.Router();
const recipesController = require("../controllers/recipesController")

// API Route to get the recipe
router.get("/:id", recipesController.getRecipeById);
router.get("/search/:keyword", recipesController.searchRecipes);

module.exports = router;