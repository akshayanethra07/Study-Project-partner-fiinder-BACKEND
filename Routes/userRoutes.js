const express = require("express");
const router = express.Router();

const {
  addUser,
  getUsers,
  updateUser,
  deleteUser
} = require("../Controller/userController");

// routes
router.post("/users", addUser);
router.get("/users", getUsers);
router.put("/users/:id", updateUser);
router.delete("/users/:id", deleteUser);

module.exports = router;
