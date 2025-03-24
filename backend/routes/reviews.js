const express = require("express");
const router = express.Router();
const { ObjectId } = require("mongodb");
  
const reviewsController = require("../controllers/reviewsController")

router.get("/getReviewsByRecipeId", reviewsController.getReviewsByRecipeId);
router.get("/user/:id", reviewsController.getReviewsByUserId);
router.post("/addReview", reviewsController.createReview);

module.exports = router;