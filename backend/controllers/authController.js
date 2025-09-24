const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

require("dotenv").config();

const authController = {
  // Register user
  register: async (req, res) => {
    try {
      const { email, password } = req.body;

      // check if user exists
      const existingUser = await User.findByEmail(email);
      if (existingUser)
        return res.status(400).json({ error: "User already exists" });

      // hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      // create user
      const newUser = await User.create(email, hashedPassword);
      res.status(201).json({ message: "User created", user: newUser });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  // Login user
  login: async (req, res) => {
    try {
      const { email, password } = req.body;

      const user = await User.findByEmail(email);
      if (!user)
        return res.status(400).json({ error: "Invalid email or password" });

      // compare password
      const validPass = await bcrypt.compare(password, user.password);
      if (!validPass)
        return res.status(400).json({ error: "Invalid email or password" });

      // generate JWT
      const token = jwt.sign(
        { id: user.id, email: user.email },
        process.env.JWT_SECRET,
        {
          expiresIn: "1h",
        }
      );

      res.json({ message: "Login successful", token });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
};

module.exports = authController;
