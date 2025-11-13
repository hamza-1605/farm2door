const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema({

  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, 
  // who receives the notification
  
  sender: { type: String, default: "Farm2Door" }, // should we include "Shipper", "Rider", etc. ?
  
  message: { type: String, required: true },

  type: {
    type: String,
    enum: ["order", "stock", "sale", "system"],
    default: "system",
  }, // categorize notifications

  unread: { type: Boolean, default: true },

}, { timestamps: true });

const Notification = mongoose.model("Notification", notificationSchema);
module.exports = Notification;
