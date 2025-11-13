const express = require("express");
const router = express.Router();
const { submitFeedback, getAllFeedbacks } = require("../controllers/feedbackController");
const { authMiddleware, isAdmin } = require("../middleware/authMiddleware");

router.post("/", authMiddleware, submitFeedback);

router.get("/", authMiddleware, isAdmin, getAllFeedbacks); // Admin view

module.exports = router;
