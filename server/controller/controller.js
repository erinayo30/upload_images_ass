// const route = require("express").Router();
const uploadModel = require("../model/schema");
const fs = require("fs");
const { cloudinary } = require("../utils/cloudinary");

exports.home = async (req, res) => {
  try {
    const all_images = await uploadModel.find();
    res.render("main", { Images: all_images });
  } catch (error) {
    res.status(500).send("Error loading images.");
  }
};

exports.uploads = async (req, res, next) => {
  const files = req.files;
  const { title, user } = req.body;

  if (!files || files.length === 0) {
    return res.status(400).send("Please choose files");
  }
  // covert images into base6encoding
  try {
    const results = await Promise.all(
      files.map(async (file) => {
        const img = fs.readFileSync(file.path);
        const encodeImage = img.toString("base64");
        fs.unlinkSync(file.path);

        const finalImg = {
          title: title || "Untitled",
          filename: `Build ${file.originalname}`,
          contentType: file.mimetype,
          imageBase64: encodeImage,
          cloudinaryUrl: file.path,
          uploadedBy: req.user.id || "Anonymous",
        };
        const newUpload = new uploadModel(finalImg);
        await newUpload.save();
        return { msg: `${finalImg.filename} Uploaded Successfully` };
      })
    );
    res.redirect("/");
  } catch (err) {
    console.error("Upload error:", err); // ✅ clearer logging
    return res.status(500).json({
      message: "Image upload failed",
      error: err.message || err,
    });
  }
};
