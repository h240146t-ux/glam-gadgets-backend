const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();
const User = require('../models/User');

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, 'glamgadgets-secret-key-2024', { expiresIn: '30d' });
};

// @desc    Register a user
// @route   POST /api/users/register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    console.log('📝 Registration attempt:', { name, email });

    // Check if user exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Create user
    const user = await User.create({
      name,
      email,
      password,
    });

    console.log('✅ User created successfully:', user.email);

    // Return user data WITH token
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error('❌ Registration error:', error);
    res.status(400).json({ message: error.message });
  }
});

// @desc    Login user
// @route   POST /api/users/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log('📝 Login attempt:', { email });

    // Check for user email
    const user = await User.findOne({ email });
    
    if (user && (await user.matchPassword(password))) {
      console.log('✅ Login successful:', user.email);
      
      // Return user data WITH token
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        token: generateToken(user._id),
      });
    } else {
      console.log('❌ Login failed: Invalid credentials');
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    console.error('❌ Login error:', error);
    res.status(400).json({ message: error.message });
  }
});

// @desc    Get user profile
// @route   GET /api/users/profile
router.get('/profile', async (req, res) => {
  try {
    // This would normally be protected, but for now return simple response
    res.json({ message: 'Profile endpoint - would require authentication' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;