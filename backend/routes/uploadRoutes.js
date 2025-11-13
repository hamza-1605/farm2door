const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require('fs');
const router = express.Router();

// Multer dynamic storage configuration
const storage = multer.diskStorage({
  destination(req, file, cb) {
    let uploadPath = 'uploads'; // default

    if (req.path.includes('/profile')) {
      uploadPath = 'uploads/profiles';
    } else if (req.path.includes('/product')) {
      uploadPath = 'uploads/products';
    }

    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }

    cb(null, uploadPath);
  },
  filename(req, file, cb) {
    cb(
      null,
      `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`
    );
  },
});

// File filter
const fileFilter = (req, file, cb) => {
  const filetypes = /jpg|jpeg|png|webp/;
  const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = filetypes.test(file.mimetype);

  if (extname && mimetype) {
    return cb(null, true);
  } else {
    cb('Images only!');
  }
};

const upload = multer({ storage, fileFilter });


// Route to upload multiple product images
// POST /api/upload/product
router.post('/product', upload.array('images', 5), (req, res) => {
  if (!req.files || req.files.length === 0) {
    return res.status(400).json({ message: 'No files uploaded' });
  }

  const imagePaths = req.files.map(file => `/uploads/products/${file.filename}`);
  res.status(201).json({ message: "Product images uploaded", images: imagePaths });
});


// Route to upload single profile picture
// POST /api/upload/profile
router.post('/profile', upload.single('profileImage'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded' });
  }

  res.status(201).json({
    message: "Profile picture uploaded",
    imagePath: `/uploads/profiles/${req.file.filename}`
  });
});

module.exports = router;
