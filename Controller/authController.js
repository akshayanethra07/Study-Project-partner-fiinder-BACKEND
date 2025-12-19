const Auth = require("../Model/Auth");
const User = require("../Model/User");

// SIGNUP
const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    
    const existingUser = await Auth.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const auth = new Auth({ name, email, password });
    await auth.save();

    res.json({
      message: "Account created successfully",
      userId: auth._id,
      name: auth.name
    });
  } catch (error) {
    res.status(500).json({ message: "Signup failed" });
  }
};

// LOGIN
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const auth = await Auth.findOne({ email, password });
    if (!auth) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    res.json({
      message: "Login successful",
      userId: auth._id,
      name: auth.name
    });
  } catch (error) {
    res.status(500).json({ message: "Login failed" });
  }
};

module.exports = {
  signup,
  login
};