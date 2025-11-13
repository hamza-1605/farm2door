const mongoose = require('mongoose');

const ratingSchema = new mongoose.Schema({

  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  
  rating: { type: Number, required: true, min: 1, max: 5 },
  
  heading: { type: String }, // optional text review

  review: { type: String }, // optional text review

}, { timestamps: true });

const Rating = mongoose.model('Rating', ratingSchema);
module.exports = Rating ;
