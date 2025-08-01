const mongoose = require("mongoose");

const uploadSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      unique: true,
      required: false,
    },
    filename: {
      type: String,
      unique: true,
      required: true,
    },
    contentType: {
      type: String,
      required: true,
    },
    cloudinaryUrl: { type: String, unique: true, required: true },
    uploadedBy: {
      type: String,
      unique: true,
      required: false,
    },
    imageBase64: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = uploadModel = mongoose.model("upload", uploadSchema);
