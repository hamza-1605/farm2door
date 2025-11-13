const User = require("../models/userSchema");
const generateToken = require('../utils/generateToken');

// for image handling
const fs = require('fs');
const path = require('path');


// Registering a new user
const registerUser = async (req, res) => {
  try {
    const { name, email, password , isAdmin } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) 
        return res.status(400).json({ message: "User already exists" });

    const newUser = new User({ name, email, password });
    await newUser.save();

    res.status(201).json(newUser);
  } 
  catch (error) {
    res.status(500).json({ message: "⚠︎ Server Error" , Error : error.message });
  }
};


// Getting all users (testing only)
const getUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } 
  catch (error) {
    res.status(500).json({ message: "⚠︎ Server Error" , Error: error.message });
  }
};


// Login User
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email }).select("+password")  ;
    
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      token: generateToken(user._id),
      isAdmin: user.isAdmin
    });
  } catch (err) {
    res.status(500).json({ message: "⚠︎ Server Error" , Error: err.message });
  }
};


// Get profile
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .select("-password -isAdmin")
      .populate("savedItems", "title price image"); // populate product details

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(user); // Send the entire user object (safe fields only)
  } 
  catch (error) {
    console.error("Profile error: ", error.message);
    res.status(500).json({ message: "Server error fetching profile" });
  }
}


// Updating profile
const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Save the old image path to possibly delete later
    const oldImage = user.profilePicture;

    // Update fields if provided
    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;
    user.phone = req.body.phone || user.phone;
  
    
     // ✅ Allow photo to be set to "" (remove photo)
    if (req.body.profilePicture !== undefined) {
      user.profilePicture = req.body.profilePicture;
    }

    // ✅ Save user and capture updated user
    const updatedUser = await user.save();

    // 🗑️ File deletion logic
    if (req.body.profilePicture === "" && oldImage && oldImage.trim() !== "") {
      const filePath = path.join(__dirname, '..', oldImage); // Adjust path as needed

      fs.unlink(filePath, (err) => {
        if (err) {
          console.error("Error deleting old profile picture:", err.message);
        } else {
          console.log("Old profile picture deleted:", oldImage);
        }
      });
    }

    res.status(200).json({ message: "Profile updated successfully" , 
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        phone: updatedUser.phone,
        profilePicture: updatedUser.profilePicture,});
  } 
  catch (error) {
    console.error("Profile update error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};


// Changing Password
const changePassword = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("+password");

    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({ message: "Please provide both current and new password." });
    }

    const isMatch = await user.matchPassword(currentPassword);

    if (!isMatch) {
      return res.status(401).json({ message: "Incorrect current password." });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({ message: "New password must be at least 6 characters." });
    }

    user.password = newPassword; 
    await user.save(); // pre-save hook will hash it

    res.status(200).json({ message: "Password updated successfully." });
  } 
  catch (error) {
    console.error("Error changing password:", error);
    res.status(500).json({ message: "Server error." });
  }
};


// Change Address
// Add or update user's addresses
const updateAddress = async (req, res) => {
  const user = await User.findById(req.user.id);
  const { action, addressIndex, addressData } = req.body;

  if (!user) 
    return res.status(404).json({ message: "User not found" });

  switch (action) {
    case "add":
      user.address.push(addressData);
      break;

    case "update":
      if (addressIndex >= 0 && addressIndex < user.address.length) {
        user.address[addressIndex] = {
          ...user.address[addressIndex],   ...addressData,
        };
      } 
      else {
        return res.status(400).json({ message: "Invalid address index" });
      }
      break;

    case "delete":
      if (addressIndex >= 0 && addressIndex < user.address.length) {
        user.address.splice(addressIndex, 1);
      } 
      else {
        return res.status(400).json({ message: "Invalid address index" });
      }
      break;

    default:
      return res.status(400).json({ message: "Invalid action" });
  }

  await user.save();
  res.status(200).json({ message: "Address updated", address: user.address });
};



// Update preferences
const updatePreferences = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    // Update each preference manually for better control
    // if (typeof req.body.darkMode === "boolean") {
    //   user.preferences.darkMode = req.body.darkMode;
    // }

    if (req.body.notifications) {
      user.preferences.notifications = {
        ...user.preferences.notifications,
        ...req.body.notifications
      };
    }

    await user.save();

    res.json({ message: "Preferences updated successfully.", preferences: user.preferences });
  } 
  catch (err) {
    res.status(500).json({ message: "Failed to update preferences", error: err.message });
  }
};



// Managing wishlist
const manageWishlist = async (req, res) => {
  const { productId, action } = req.body;

  try {
    const user = await User.findById(req.user.id);

    if (action === "add") {
      if (!user.savedItems.includes(productId)) {
        user.savedItems.push(productId);
      }
    } 
    else if (action === "remove") {
      user.savedItems = user.savedItems.filter(id => id.toString() !== productId);
    } 
    else {
      return res.status(400).json({ message: "Invalid action. Use 'add' or 'remove'." });
    }
    await user.save();
    res.json({ message: "Wishlist updated.", savedItems: user.savedItems });
  } 
  catch (err) {
    res.status(500).json({ message: "Failed to manage wishlist", error: err.message });
  }
};




module.exports = { 
  registerUser, 
  getUsers,
  loginUser,

  getProfile,
  updateProfile,
  changePassword,
  updateAddress,
  updatePreferences,
  manageWishlist
};
