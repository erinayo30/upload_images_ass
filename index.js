const express = require("express");
const router = require("./server/route/router");
const app = express();
const mongoose = require("mongoose");
const exphbs = require("express-handlebars");
const path = require("path");
const methodOverride = require("method-override");
require("dotenv").config();

const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(methodOverride("_method"));

// serving static files
app.use(express.static(path.join(__dirname, "public")));
// calling route
app.use("/", router);
app.listen(PORT, () => {
  console.log(`App is running on ${PORT}`);
});
mongoose.connect("mongodb://localhost:27017/upload").then(() => {
  console.log("DB Connected");
});
