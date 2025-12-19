const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  qualification: String,
  skills: String,
  interest: String,   // study / project
  userId: String,
  userName: String,
  contact: String,
  domain: String,
  availability: String,
  bio: String
});

module.exports = mongoose.model("User", userSchema);
