const express = require("express");
const router = express.Router();

const profileController = require("../controllers/profileController")

// Update Profile
router.post("/update_profile", profileController.updateProfile);

// Update Email
router.post("/update_email", profileController.updateEmail);

// Update Password
router.post("/update_password", profileController.updtatePassword);

module.exports = router;
