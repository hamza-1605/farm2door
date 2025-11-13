const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema({

  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  
  message: String,
  
  createdAt: { type: Date, default: Date.now }
});

const Feedback = mongoose.model("Feedback", feedbackSchema);
module.exports = Feedback;