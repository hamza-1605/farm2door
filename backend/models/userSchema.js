const mongoose = require("mongoose");
const bcrypt = require('bcryptjs'); 

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },

  email: { type: String, required: true, unique: true },
  
  phone: String,
  
  password: { type: String, required: true , select: false },
  
  address: [{
    street: String,
    city: String,
    province: String,
    postalCode: Number
  }] ,
  
  isAdmin: { type: Boolean, default: false },
  
  savedItems: [{ type: mongoose.Schema.Types.ObjectId, ref: "Product" }],
  
  notifications: [
    {
      sender: String,
      text: String,
      unread: { type: Boolean, default: true },
      createdAt: { type: Date, default: Date.now }
    }
  ],
  
  preferences: {
    notifications: {
      orderUpdates: { type: Boolean, default: true },
      stockAlerts: { type: Boolean, default: true }
    }
  },

  profilePicture: { type: String, default: "" }

}, { timestamps: true });

// 🔐 Hash password before save
userSchema.pre("save", async function (next) {
  if (!this.isModified("password"))   return next();
  
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// ✅ Password verification method
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model('User', userSchema);
module.exports = User;