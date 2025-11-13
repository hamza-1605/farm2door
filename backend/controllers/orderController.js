const Order = require("../models/orderSchema");

// Place a new order
const createOrder = async (req, res) => {
  try {
    const { items, address, totalPrice, paymentMethod } = req.body;

    const order = new Order({
      user: req.user.id,
      items,
      address,
      totalPrice,
      paymentMethod,
      isPaid: paymentMethod !== "cod",
      paidAt: paymentMethod !== "cod" ? Date.now() : null,
    });

    const saved = await order.save();
    res.status(201).json(saved);
  } 
  catch (err) {
    res.status(500).json({ message: "Failed to place order", error: err.message });
  }
};


// Get current user's orders
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }).populate("items.product");
    res.json(orders);
  } 
  catch (err) {
    res.status(500).json({ message: "Failed to fetch orders", error: err.message });
  }
};

// Get a single Order
const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("user", "name email")
      .populate("items.product");

    if (!order) 
        return res.status(404).json({ message: "Order not found" });

    // Ensure user is owner or admin
    if (order.user._id.toString() !== req.user.id && !req.user.isAdmin) {
      return res.status(403).json({ message: "Not authorized to view this order" });
    }

    res.json(order);
  } 
  catch (err) {
    res.status(500).json({ message: "Failed to fetch order", error: err.message });
  }
};


// Admin: Get all orders
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate("user", "name email").populate("items.product");
    res.json(orders);
  } 
  catch (err) {
    res.status(500).json({ message: "Failed to fetch orders", error: err.message });
  }
};


// Admin: Update order status
const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findById(req.params.id);

    if (!order) return res.status(404).json({ message: "Order not found" });

    order.status = status;
    if (status === "Delivered") {
      order.deliveredAt = Date.now();
    }

    await order.save();
    res.json({ message: "Order status updated", order });
  } 
  catch (err) {
    res.status(500).json({ message: "Failed to update status", error: err.message });
  }
};


const cancelOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) 
        return res.status(404).json({ message: "Order not found" });

    // User must be owner
    if (order.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized to cancel this order" });
    }

    // Only allow cancel if still pending
    if (order.status !== "Pending") {
      return res.status(400).json({ message: "Order cannot be cancelled once it's packed or delivered" });
    }

    order.status = "Cancelled";
    await order.save();

    res.json({ message: "Order cancelled successfully", order });
  } 
  catch (err) {
    res.status(500).json({ message: "Failed to cancel order", error: err.message });
  }
};


// DELETE /api/orders/:id
const deleteOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    // Only allow deletion if order is Cancelled
    if (order.status !== "Cancelled") {
      return res.status(403).json({ message: "Only cancelled orders can be deleted." });
    }

    // Check if the user deleting is the owner
    if (order.user.toString() !== req.user.id) {
      return res.status(401).json({ message: "Not authorized to delete this order" });
    }

    await Order.findByIdAndDelete(req.params.id);
    res.json({ message: "Order deleted successfully." });
  } 
  catch (err) {
    res.status(500).json({ message: "Failed to delete order", error: err.message });
  }
};



module.exports = { 
    createOrder, 
    getMyOrders, 
    getAllOrders, 
    updateOrderStatus, 
    getOrderById,
    cancelOrder,
    deleteOrder
};
