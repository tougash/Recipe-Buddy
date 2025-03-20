const express = require("express");
const router = express.Router();
const { ObjectId } = require("mongodb");
  
const reviewsController = require("../controllers/reviewsController")

router.get("/:id", reviewsController.getReviewsByRecipeId);
router.post("/addReview", reviewsController.createReview);

module.exports = router;