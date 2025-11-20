const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { authenticateToken } = require('../middleware/auth');

// All user routes require authentication

// GET /v1/api/users/profile - Get current user profile
router.get('/profile', authenticateToken, userController.getProfile);

// GET /v1/api/users - Get all users
router.get('/', authenticateToken, userController.getAllUsers);

// GET /v1/api/users/:id - Get single user by ID
router.get('/:id', authenticateToken, userController.getUserById);

// DELETE /v1/api/users/:id - Delete user
router.delete('/:id', authenticateToken, userController.deleteUser);

module.exports = router;