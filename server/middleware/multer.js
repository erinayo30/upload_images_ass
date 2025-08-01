const multer = require("multer");
const { storage } = require("../utils/cloudinary");

// Using Cloudinary
const store = multer({ storage });

// Set storage
// var storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, "upload");
//   },
//   filename: function (req, file, cb) {
//     var ext = file.originalname.substring(file.originalname.lastIndexOf("."));
//     cb(null, file.fieldname + "-" + Date.now() + ext);
//   },
// });

// store = multer({
//   storage: storage,
// });
module.exports = store;
