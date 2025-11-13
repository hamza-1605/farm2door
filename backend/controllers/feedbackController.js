const Feedback = require("../models/feedbackReview");

// @desc Submit feedback
// @route POST /api/feedback
// @access Private
const submitFeedback = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || message.trim() === "") {
      return res.status(400).json({ message: "Feedback message cannot be empty" });
    }

    const feedback = new Feedback({
      user: req.user._id,
      message,
    });

    await feedback.save();

    res.status(201).json({ message: "Feedback submitted successfully" });
  } catch (err) {
    console.error("Feedback submission error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

// @desc Get all feedbacks (admin use)
// @route GET /api/feedback
// @access Admin only
const getAllFeedbacks = async (req, res) => {
  try {
    const feedbacks = await Feedback.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.json(feedbacks);
  } 
  catch (err) {
    console.error("Error fetching feedbacks:", err);
    res.status(500).json({ message: "Failed to retrieve feedbacks" });
  }
};

module.exports = {
  submitFeedback,
  getAllFeedbacks,
};
