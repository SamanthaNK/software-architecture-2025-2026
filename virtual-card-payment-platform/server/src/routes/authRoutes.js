const express = require('express');
const {register, login, forgotPassword, resetPassword, getProfile} = require('../controllers/authController');
const { protect } = require('../middleware/auth');

const router = express.Router();

// POST /v1/api/auth/register - Register new user
router.post('/register', register);

// POST /v1/api/auth/login - User login
router.post('/login', login);

// POST /v1/api/auth/forgot-password - Forgot password
router.post('/forgot-password', forgotPassword);

// PUT /api/v1/auth/reset-password/:resetToken - Reset password
router.put('/reset-password/:resetToken', resetPassword);

// GET /v1/api/users/profile - Get current user profile
router.get('/profile', protect, getProfile);

module.exports = router;