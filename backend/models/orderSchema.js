const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({

  orderId : { type: String , unique: true},

  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  
  items: [
    {
      product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
      quantity: { type: Number, required: true },
      selectedWeight: { type: String },  // optional, based on product variants
      price: { type: Number, required: true },
    }
  ],
  
  address: {
    street: String,
    city: String,
    province: String,
    postalCode: Number
  },
  
  status: { type: String, enum: ["Pending", "Packed", "Delivered", "Cancelled"], 
  default: "Pending" },

  
  totalPrice: { type: Number, required: true },
  paymentMethod: { type: String, enum: ["cod", "jazzcash"] },
  isPaid: { type: Boolean, default: false },
  
  placedAt: { type: Date, default: Date.now },
  paidAt: Date,
  deliveredAt: Date

}, { timestamps: true });


const Counter = require('./orderCounterSchema');

orderSchema.pre('save', async function (next) {
  if (this.isNew) {
    try {
      const counter = await Counter.findOneAndUpdate(
        { name: 'order' },
        { $inc: { seq: 1 } },
        { new: true, upsert: true }
      );

      const padded = String(counter.seq).padStart(4, '0'); // 0001, 0002...
      this.orderId = `ORD-${padded}`;
      next();
    } 
    catch (err) {
      next(err);
    }
  } 
  else {
    next();
  }
});


const Order = mongoose.model("Order", orderSchema);
module.exports = Order;
