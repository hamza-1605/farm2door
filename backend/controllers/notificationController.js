const Notification = require("../models/notificationSchema");
const User = require("../models/userSchema");

// @desc    Send notification(s) to multiple users
const sendNotification = async (req, res) => {
  let { userIds, message, type = "system", sender = "Farm2Door" } = req.body;

  try {
    // ✅ If "all" is passed, fetch all user IDs
    if (userIds.includes("all")) {
      const users = await User.find({}, "_id"); // Only select _id field
      userIds = users.map(user => user._id.toString());
    }

    // Validate again
    if (!userIds || !Array.isArray(userIds) || userIds.length === 0) {
      return res.status(400).json({ message: "Recipients required." });
    }

    const notifications = userIds.map(userId => ({
      user: userId,
      sender,
      message,
      type
    }));

    const result = await Notification.insertMany(notifications);
    res.status(201).json({ message: "Notifications sent", data: result });
  } 
  catch (error) {
    res.status(500).json({ message: "Failed to send notifications", error });
  }
};


// @desc    Get all notifications for a user
const getUserNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(notifications);
  } 
  catch (error) {
    res.status(500).json({ message: "Failed to fetch notifications", error });
  }
};

// @desc    Mark notification as read
const markAsRead = async (req, res) => {
  try {
    const notification = await Notification.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { unread: false },
      { new: true }
    );
    if (!notification) return res.status(404).json({ message: "Notification not found" });

    res.json({ message: "Marked as read", notification });
  } 
  catch (error) {
    res.status(500).json({ message: "Failed to update notification", error });
  }
};

// @desc    Delete a notification
const deleteNotification = async (req, res) => {
  try {
    const notification = await Notification.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id
    });
    if (!notification) return res.status(404).json({ message: "Notification not found" });

    res.json({ message: "Notification deleted" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete notification", error });
  }
};

const markAllAsRead = async (req, res) => {
  try {
    await Notification.updateMany({ user: req.user._id, unread: true }, { unread: false });
    res.json({ message: "All notifications marked as read" });
  } 
  catch (err) {
    res.status(500).json({ message: "Failed to mark all as read", error: err });
  }
};




module.exports = {
    sendNotification,
    getUserNotifications, 
    markAsRead,
    deleteNotification,
    markAllAsRead
}