const express = require("express");
const { ObjectId } = require("mongodb");
const router = express.Router();
const recipe_authController = require("../controllers/recipe_authController")

router.post("/create", recipe_authController.createRecipe);
router.get("/saved/:userId", recipe_authController.getSavedRecipeIds);
router.post("/save", recipe_authController.saveRecipe);
router.get("/user/:id", recipe_authController.getRecipesByUserId);

module.exports = router;