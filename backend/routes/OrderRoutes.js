const express = require("express");
const router = express.Router();
const {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
  getOrderById,
  cancelOrder,
  deleteOrder
} = require("../controllers/orderController");

const {authMiddleware , isAdmin} = require("../middleware/authMiddleware");

// User Routes
router.post("/", authMiddleware, createOrder);
router.get("/my", authMiddleware, getMyOrders);
router.patch("/:id/cancel", authMiddleware, cancelOrder);
router.delete("/:id/delete", authMiddleware, deleteOrder);

// Combined route
router.get("/:id", authMiddleware, getOrderById);

// Admin Routes
router.get("/", authMiddleware, isAdmin, getAllOrders);
router.patch("/:id/status", authMiddleware, isAdmin, updateOrderStatus);

module.exports = router;
