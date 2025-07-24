const express = require("express");
const path = require("path");

const app = express();

let port = 8080;

app.set(express.static(path.join(__dirname, "public")));
app.set("views", path.join(__dirname, "/views"));

app.listen(port, () => {
  console.log("app is listening on port");
});


app.get("/", (req, res) => {
  res.render("home.ejs");
});
