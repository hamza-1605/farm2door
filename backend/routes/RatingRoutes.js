const express = require("express");
const router = express.Router();
const {
  createRating,
  getRatingsByProduct,
  deleteRating,
} = require("../controllers/ratingController");

const { authMiddleware } = require("../middleware/authMiddleware");

// POST /api/ratings → create a new rating
router.post("/", authMiddleware, createRating);

// GET /api/ratings/:id → get ratings by product ID
router.get("/:id", getRatingsByProduct);

// DELETE /api/ratings/:id → delete a rating
router.delete("/:id", authMiddleware, deleteRating);

module.exports = router;
