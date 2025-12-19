const mongoose = require("mongoose");

const authSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  userId: String
});

module.exports = mongoose.model("Auth", authSchema);