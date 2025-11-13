const express = require("express")
const router = express.Router()
const { registerUser, getUsers , loginUser, getProfile, updateProfile, changePassword, updateAddress, updatePreferences, manageWishlist } = require('../controllers/userController');
const { authMiddleware } = require("../middleware/authMiddleware");

// Route: POST /api/users/register
router.post("/register", registerUser);

// Route: POST /api/users/login
router.post("/login", loginUser);

// Route: GET /api/users
router.get("/", getUsers); // For testing only

// getting and updating profile - Route: /api/users/profile
router.route("/profile")
  .get( authMiddleware , getProfile )
  .put( authMiddleware , updateProfile );


// Route: Patch /api/users
router.patch("/address", authMiddleware, updateAddress);

router.patch("/wishlist", authMiddleware, manageWishlist);

// updating password & preferences
router.patch("/settings/password", authMiddleware, changePassword);

router.patch("/settings/preferences", authMiddleware, updatePreferences);


module.exports = router;
