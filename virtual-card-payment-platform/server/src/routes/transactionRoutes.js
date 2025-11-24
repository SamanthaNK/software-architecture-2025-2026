const express = require('express');
const {createTransaction, getAllTransactions, getSingleTransaction, getUserTransactions, updateTransactionStatus} = require('../controllers/transactionController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/roleCheck');

const router = express.Router();

// Apply to all routes below
router.use(protect);

//Routes accessible by both users and admins

// POST /v1/api/transactions - Create new transaction
router.post('/', createTransaction);

// GET /v1/api/transactions - Get all transactions
router.get('/', getAllTransactions);

// GET /v1/api/transactions/:id - Get single transaction by ID
router.get('/:id', getSingleTransaction);

// Routes accessible by admins only

// GET /v1/api/transactions/user/:userId - Get transactions for specific user
router.get('/user/:userId', authorize('admin'), getUserTransactions);

// PATCH /v1/api/transactions/:id/status - Update transaction status
router.patch('/:id/status', authorize('admin'), updateTransactionStatus);

module.exports = router;