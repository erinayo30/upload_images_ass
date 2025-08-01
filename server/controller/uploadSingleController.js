const Image = require("../model/schema");
const expressHandler = require("express-handlebars");

exports.postImage = expressHandler(async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded" });
  }
  const userEmail = req.user.email;
  const filepath = req.file.path || req.file.url;

  const newImage = await Image.create({
    filename: req.file.filename,
    filepath,
    userEmail,
  });
  res.status(201).json(newImage);
});
