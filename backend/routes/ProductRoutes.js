const express = require("express");
const router = express.Router();
const {
  createProduct,
  getProductById,
  updateProduct,
  deleteProduct,
  getProducts
} = require("../controllers/productController");

const { authMiddleware , isAdmin } = require("../middleware/authMiddleware");

// Public Routes
router.get("/", getProducts);     // GET /api/products?category=Tools&min=500&max=1500
router.get("/:id", getProductById);

// Protected Routes (for admins)
router.post("/create", authMiddleware, isAdmin, createProduct);
router.put("/update/:id", authMiddleware, isAdmin, updateProduct);
router.delete("/delete/:id", authMiddleware, isAdmin, deleteProduct);

module.exports = router;
