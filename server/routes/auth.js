const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Use Mock User for environment without MongoDB
let User;
try {
    const mongoose = require('mongoose');
    if (mongoose.connection.readyState === 1) {
        User = require('../models/User');
    } else {
        throw new Error('DB not connected');
    }
} catch (e) {
    console.log("Using Mock User Model");
    // Simple Mock Implementation matching the interface needed
    const users = [];
    User = {
        findOne: async ({ username }) => users.find(u => u.username === username),
        // Simulate Mongoose constructor and save
        constructor: function(data) { Object.assign(this, data); },
    };
    // Monkey-patch the constructor to return an object with a save method
    User = function(data) {
        this.username = data.username;
        this.password = data.password;
        this.save = async () => {
             const savedUser = {
                 _id: Date.now().toString(),
                 username: this.username,
                 password: this.password
             };
             users.push(savedUser);
             return savedUser;
        };
    };
    User.findOne = async ({ username }) => users.find(u => u.username === username);
}

// Register
router.post('/register', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password are required' });
    }

    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ message: 'Username already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
      username,
      password: hashedPassword
    });

    const savedUser = await newUser.save();

    const token = jwt.sign(
      { id: savedUser._id, username: savedUser.username },
      process.env.JWT_SECRET || 'secret_key_dev',
      { expiresIn: '1d' }
    );

    res.status(201).json({
      token,
      user: {
        id: savedUser._id,
        username: savedUser.username
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password are required' });
    }

    const user = await User.findOne({ username });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: user._id, username: user.username },
      process.env.JWT_SECRET || 'secret_key_dev',
      { expiresIn: '1d' }
    );

    res.json({
      token,
      user: {
        id: user._id,
        username: user.username
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
