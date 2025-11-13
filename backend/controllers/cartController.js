const Cart = require('../models/cartSchema');
const Product = require('../models/productSchema')

// Get current user's cart
const getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id }).populate('items.product');
    res.json(cart || { user: req.user.id, items: [] });
  } 
  catch (err) {
    res.status(500).json({ message: 'Server error while fetching cart' });
  }
};

// Add or update an item in the cart
const addToCart = async (req, res) => {
  const { product, selectedWeight, quantity} = req.body;

  try {
    let cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      cart = new Cart({ user: req.user.id, items: [] });
    }

    const existingItem = cart.items.find(
      item => item.product.toString() === product && item.selectedWeight === selectedWeight
    );
    
    // ✅ Fetch the product from DB to get the latest price
    const productDoc = await Product.findById(product);
    if (!productDoc) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const weightIndex = productDoc.weight.findIndex(w => w === selectedWeight);
    if (weightIndex === -1) {
      return res.status(400).json({ message: 'Invalid weight selection' });
    }
    
    const updatedPrice = productDoc.price[weightIndex]; // ✅ Get correct price based on weight

    if (existingItem) {
      existingItem.quantity += quantity;
      existingItem.price = updatedPrice;
    } 
    else {
      cart.items.push({ product, selectedWeight, quantity, price: updatedPrice });
    }

    cart.updatedAt = Date.now();
    await cart.save();

    const populatedCart = await cart.populate('items.product'); // ✅ Populate before sending

    res.status(200).json({message : "Item added to the cart" , cart: populatedCart });
  } 
  catch (err) {
    res.status(500).json({ message: 'Error adding to cart' });
  }
};

// Remove item from cart
const removeFromCart = async (req, res) => {
  const { productId, selectedWeight } = req.body;

  try {
    const cart = await Cart.findOne({ user: req.user.id });
    if (!cart) 
      return res.status(404).json({ message: 'Cart not found' });

    cart.items = cart.items.filter(
      item => !(item.product.toString() === productId && item.selectedWeight === selectedWeight)
    );

    cart.updatedAt = Date.now();
    await cart.save();

    const populatedCart = await cart.populate('items.product'); // ✅ Populate updated cart
    res.status(200).json(populatedCart);
  } 
  catch (err) {
    res.status(500).json({ message: 'Error removing from cart' });
  }
};

// Clear cart
const clearCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id });
    if (!cart) 
      return res.status(404).json({ message: 'Cart not found' });

    cart.items = [];
    cart.updatedAt = Date.now();
    await cart.save();

    res.status(200).json({ message: 'Cart cleared' });
  } 
  catch (err) {
    res.status(500).json({ message: 'Error clearing cart' });
  }
};


module.exports = {
    getCart, 
    addToCart,
    removeFromCart,
    clearCart,
}