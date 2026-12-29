
const express = require("express");
const multer = require("multer");

const cloudinary = require("../config/cloudinary");
const Gallery = require("../models/Gallery");

const router = express.Router();

// Images temporarily memory mein store hongi
const storage = multer.memoryStorage();

const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5 MB
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed."));
    }
  },
});

// Get all gallery images
router.get("/", async (req, res) => {
  try {
    const images = await Gallery.find().sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      data: images,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// Upload image to Cloudinary and save in MongoDB
router.post("/upload", upload.single("image"), async (req, res) => {
  let uploadedPublicId = null;

  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select an image.",
      });
    }

    const uploadResult = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder: "poultry-farm/gallery",
          resource_type: "image",
        },
        (error, result) => {
          if (error) {
            reject(error);
          } else {
            resolve(result);
          }
        }
      );

      stream.end(req.file.buffer);
    });

    uploadedPublicId = uploadResult.public_id;

    const newImage = await Gallery.create({
      imageUrl: uploadResult.secure_url,
      publicId: uploadResult.public_id,
      originalName: req.file.originalname,
    });

    res.status(201).json({
      success: true,
      message: "Image uploaded successfully!",
      data: newImage,
    });
  } catch (error) {
    // Cloudinary upload successful but MongoDB save failed
    if (uploadedPublicId) {
      try {
        await cloudinary.uploader.destroy(uploadedPublicId);
      } catch (cleanupError) {
        console.error("Cloudinary cleanup error:", cleanupError.message);
      }
    }

    res.status(500).json({
      success: false,
      message: error.message || "Image upload failed.",
    });
  }
});

module.exports = router;
