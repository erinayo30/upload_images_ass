const express = require("express");
const router = express.Router();
const store = require("../middleware/multer");
const controller = require("../controller/controller");
const authController = require("../controller/authController");
const uploadSingleController = require("../controller/uploadSingleController");

// routes
router.get("/", controller.home);
router.post("/uploadmultiple", store.array("images", 12), controller.uploads);
router.post("/signup", authController.signup);
router.post("/login", authController.login);
router.post("/postImage", uploadSingleController.postImage);

module.exports = router;
