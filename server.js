const express = require("express");
const path = require("path");

const workingHours = require("./middleware/workingHours");

const app = express();

// EJS setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// static files
app.use(express.static("public"));

// middleware
app.use(workingHours);

// route
app.get("/", (req, res) => {
  res.render("open");
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});