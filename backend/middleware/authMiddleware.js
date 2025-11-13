// middleware/authMiddleware.js
const jwt = require("jsonwebtoken");
const User = require("../models/userSchema");

const authMiddleware = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  // 1. Check if token is provided
  if (authHeader) {
    try {
      // 3. Verify token
      const decoded = jwt.verify(authHeader, process.env.JWT_SECRET);
      
      // 4. Fetch user from DB (optional, but recommended)
      const user = await User.findById(decoded.id).select("+password") ;
    
      if (!user) {
        return res.status(404).json({ message: "User not found." });
      }
      
      req.user = user; // Attach full user object to request
      next();
    } 
    catch (err) {
      return res.status(403).json({ message: "Invalid or expired token." });
    }
  } 
  else {
    return res.status(401).json({ message: "Authorization token missing." });
  }
};

const isAdmin = (req, res, next) => {
  if (req.user && req.user.isAdmin) {
    return next();
  }
  return res.status(403).json({ message: "Access denied. Admins only." });
};

module.exports = { authMiddleware , isAdmin };
