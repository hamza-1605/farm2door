const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({

  title: { type: String, required: true },
  
  description: { type: String, required: true },
  
  
  category: {
    type: String,
    enum: ["Dairy", "Produce", "Seeds", "Poultry", "Red Meat", "Tools", "Machinery" , "Farming Essentials"]
  },
  
  image: {
    type : [String],
    default : "/"
  },
  
  price: { type: [Number], required: true },
  weight: [String],
  
  //  weight : [ 250g , 500g , 1000g ] 
  //  price : [ 500 , 950 , 1800]

  stock: {  type: [Number] , default: 0 },

  rating: { type: Number , default : 0 } ,

  reviewsCount: { type: Number , default : 0 } ,

  sale: {
    isOnSale: {
      type: Boolean,
      default: false
    },
    discountPercent: {
      type: Number,
      min: 0,
      max: 100
    }
  }
  
}, { timestamps: true });

const Product = mongoose.model('Product', productSchema);
module.exports = Product;