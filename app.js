const express = require("express");
const path = require("path");
const app = express();
const mongoose = require("mongoose");
const { type } = require("os");
const registerSchema = require("./Validator/register.js");
const Joi = require("joi");
const { join } = require("path");

mongoose
  .connect("mongodb://127.0.0.1:27017/bloodbank")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

//Register Scheam
const Register = require("./models/user.js");
console.log(Register);

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));

async function registerValidator(req, res, next) {
  const { error, value } = await registerSchema.validate(req.body);
  if (error) {
    console.log(error);
    res.status(400).send("Bad request");
  } else {
    console.log(value);
    next();
  }
}

//Pages Routes
app.get("/", (req, res) => {
  res.render("HomePage");
});
app.get("/search", (req, res) => {
  res.render("Search");
});
app.get("/register", (req, res) => {
  res.render("Register");
});
//Use Joi Validator
app.post("/register", (req, res) => {
  console.log(req.body);
});

app.get("/about", (req, res) => {
  res.render("About");
});
app.get("/contact", (req, res) => {
  res.render("Contact");
});

app.listen(3000, () => {
  console.log("server started");
});
