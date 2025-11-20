const express = require('express');
const router = express.Router();
const transactionController = require('../controllers/transactionController');
const { authenticateToken } = require('../middleware/auth');

// All transaction routes require authentication

// POST /v1/api/transactions - Create new transaction
router.post('/', authenticateToken, transactionController.createTransaction);

// GET /v1/api/transactions - Get all transactions (with pagination and filters)
router.get('/', authenticateToken, transactionController.getAllTransactions);

// GET /v1/api/transactions/user/:userId - Get transactions for specific user
router.get('/user/:userId', authenticateToken, transactionController.getUserTransactions);

// GET /v1/api/transactions/:id - Get single transaction by ID
router.get('/:id', authenticateToken, transactionController.getTransactionById);

// PATCH /v1/api/transactions/:id/status - Update transaction status
router.patch('/:id/status', authenticateToken, transactionController.updateTransactionStatus);

module.exports = router;