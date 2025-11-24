const express = require('express');
const { getAllUsers, getSingleUser, updateUserStatus, deleteUser } = require('../controllers/userController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/roleCheck');

const router = express.Router();

// Apply to all routes below
router.use(protect);
router.use(authorize('admin'));

// GET /v1/api/users - Get all users
router.get('/', getAllUsers);

// GET /v1/api/users/:id - Get single user by ID
router.get('/:id', getSingleUser);

// PATCH /v1/api/users/:id/status - Update user status
router.patch('/:id/status', updateUserStatus);

// DELETE /v1/api/users/:id - Delete user
router.delete('/:id', deleteUser);

module.exports = router;