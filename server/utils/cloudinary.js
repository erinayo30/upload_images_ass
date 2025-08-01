const cloudinary = require("cloudinary").v2;
require("dotenv").config();
const { CloudinaryStorage } = require("multer-storage-cloudinary");

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.API_KEY,
  api_secret: process.env.API_SECRET,
});
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "image-uploader",
    allowedFormats: ["jpeg", "png", "jpg"],
    public_id: (req, file) => `Build_${Date.now()}_${file.originalname}`,
  },
});

module.exports = { cloudinary, storage };
