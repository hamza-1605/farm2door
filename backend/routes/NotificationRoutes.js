const express = require("express");
const router = express.Router();
const {
  sendNotification,
  getUserNotifications,
  markAsRead,
  deleteNotification,
  markAllAsRead
} = require("../controllers/notificationController");
const { authMiddleware , isAdmin } = require("../middleware/authMiddleware");

// Send notifications to multiple users
router.post("/", authMiddleware, isAdmin , sendNotification);

// Get current user's notifications
router.get("/my", authMiddleware, getUserNotifications);

// Mark one as read
router.patch("/:id/read", authMiddleware, markAsRead);
// Mark all as read
router.patch("/mark-as-read", authMiddleware, markAllAsRead);

// Delete one
router.delete("/:id", authMiddleware, deleteNotification);

module.exports = router;
