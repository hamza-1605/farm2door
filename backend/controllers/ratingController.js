const Rating = require("../models/ratingSchema");
const Product = require("../models/productSchema");

// 👉 POST a new review
const createRating = async (req, res) => {
  const { product, rating, heading, review } = req.body;

  try {
    const alreadyReviewed = await Rating.findOne({ product, user: req.user._id });
    if (alreadyReviewed) {
      return res.status(400).json({ message: "You have already reviewed this product" });
    }

    const newRating = await Rating.create({
      product,
      user: req.user._id,
      rating,
      heading,
      review,
    });

    // Optionally update the average rating on Product
    const ratings = await Rating.find({ product });
    const avgRating =
      ratings.reduce((acc, r) => acc + r.rating, 0) / ratings.length;

    await Product.findByIdAndUpdate(product, {
      rating: avgRating,
      reviewsCount: ratings.length,
    });

    res.status(201).json(newRating);
  } 
  catch (error) {
    res.status(500).json({ message: "Failed to post review", error: error.message });
  }
};

// 👉 GET all reviews for a product
const getRatingsByProduct = async (req, res) => {
  try {
    const ratings = await Rating.find({ product: req.params.id })
      .populate("user", "name profilePicture")
      .sort({ createdAt: -1 });

    res.json(ratings);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch ratings", error: err.message });
  }
};

// 👉 DELETE review (by user or admin)
const deleteRating = async (req, res) => {
  try {
    const rating = await Rating.findById(req.params.id);

    if (!rating) return res.status(404).json({ message: "Review not found" });

    // Only review owner or admin can delete
    if (rating.user.toString() !== req.user._id.toString() ) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await rating.deleteOne();

    res.json({ message: "Review deleted" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete review", error: err.message });
  }
};

module.exports = {
  createRating,
  getRatingsByProduct,
  deleteRating,
};
