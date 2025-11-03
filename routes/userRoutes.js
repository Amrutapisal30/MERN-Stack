const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const logger = require('../middleware/logger');
const validateUser = require('../middleware/validate');

// Apply logger to all routes in this file
router.use(logger);

// Public route
router.get('/', (req, res) => {
  res.send('Welcome to the User API');
});

// Protected route with authentication middleware
router.get('/profile', auth, (req, res) => {
  res.send('User Profile Accessed');
});

// Validation middleware before user registration
router.post('/register', validateUser, (req, res) => {
  res.send('User Registered Successfully');
});

module.exports = router;
