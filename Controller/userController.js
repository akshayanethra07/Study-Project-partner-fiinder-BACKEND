const User = require("../Model/User");

// ADD USER
const addUser = async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();

    res.json({
      message: "User added successfully",
      user
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to add user"
    });
  }
};

// GET ALL USERS
const getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({
      message: "Failed to fetch users",
      error: error.message
    });
  }
};

// UPDATE USER
const updateUser = async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json({
      message: "User updated successfully",
      user: updatedUser
    });
  } catch (error) {
    res.status(500).json({
      message: "Update failed"
    });
  }
};

// DELETE USER
const deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);

    res.json({
      message: "User deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      message: "Delete failed"
    });
  }
};

module.exports = {
  addUser,
  getUsers,
  updateUser,
  deleteUser
};
