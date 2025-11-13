const mongoose = require('mongoose')
const Product = require("../models/productSchema");

// Create a new product
const createProduct = async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      image,         // array of strings (URLs or paths)
      price,         // array of numbers
      weight,        // array of strings
      stock,         // array of numbers
      sale           // object: { isOnSale: Boolean, discountPercent: Number }
    } = req.body;

    // Optional: Validation (simple checks)
    if (!title || !description || !category || !Array.isArray(price) || !Array.isArray(weight)) {
      return res.status(400).json({ message: "Missing required fields or invalid format" });
    }
    // ✅ Ensure price, weight, and stock arrays match in length
    const variantLength = price.length;
    if (weight.length !== variantLength || (stock && stock.length !== variantLength)) {
      return res.status(400).json({
        message: "Price, weight, and stock arrays must have the same number of elements"
      });
    }

    const newProduct = new Product({
      title,
      description,
      category,
      image: image || [],      // optional fallback
      price,
      weight,
      stock: stock || Array(price.length).fill(0), // fallback stock if not provided
      sale: {
        isOnSale: sale?.isOnSale || false,
        discountPercent: sale?.discountPercent || 0
      }
    });

    const saved = await newProduct.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ message: "Product creation failed", error: err.message });
  }
};


//  Get a single product by ID
const getProductById = async (req, res) => {
  try {
    const productId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({ message: "Invalid product ID" });
    }

    const product = await Product.findById(productId);

    if (!product) return res.status(404).json({ message: "Product not found" });

    res.json(product);
  } 
  catch (err) {
    res.status(500).json({ message: "Failed to fetch product" });
  }
};

//  Update product
const updateProduct = async (req, res) => {
  try {
    const productId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({ message: "Invalid product ID" });
    }

    const updated = await Product.findByIdAndUpdate(productId, req.body, { new: true });

    if (!updated) return res.status(404).json({ message: "Product not found" });

    res.json(updated);
  } 
  catch (err) {
    res.status(400).json({ message: "Update failed", error: err.message });
  }
};

//  Delete product
const deleteProduct = async (req, res) => {
  try {
    const productId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({ message: "Invalid product ID" });
    }

    const deleted = await Product.findByIdAndDelete(productId);

    if (!deleted) return res.status(404).json({ message: "Product not found" });

    res.json({ message: "Product deleted successfully" });
  } 
  catch (err) {
    res.status(500).json({ message: "Failed to delete product", error: err.message });
  }
};


// Get products ; all or with filters
const getProducts = async (req, res) => {
  try {
    const { category, minPrice, maxPrice, sort, keyword } = req.query;

    const filter = {};

    // ✅ Keyword search in title or description (case-insensitive)
    if (keyword) {
      filter.$or = [
        { title: { $regex: keyword, $options: "i" } },
        { description: { $regex: keyword, $options: "i" } },
      ];
    }

    // ✅ Category filter
    if (category) {
      filter.category = category;
    }

    // ✅ Price filter
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice)  filter.price.$gte = Number(minPrice);
      if (maxPrice)  filter.price.$lte = Number(maxPrice);
    }

    // ✅ Sorting
    const sortOption = sort || "-createdAt";   // default = Newest first

    const products = await Product.find(filter).sort(sortOption);
    res.json(products);

  } 
  catch (err) {
    res.status(500).json({ message: "Failed to fetch products", error: err.message });
  }
};


module.exports = {
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
    getProducts
}

//    sort value                  Meaning
//
//       price	            Sort by price ascending
//      -price	            Sort by price descending
//      rating	            Sort by rating ascending
//     -rating	            Sort by rating descending
//     createdAt	           Oldest products first
//    -createdAt	           Newest products first