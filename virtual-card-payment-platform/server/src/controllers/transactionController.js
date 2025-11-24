const Transaction = require('../models/transactionModel');
const Wallet = require('../models/walletModel');
const User = require('../models/userModel');

// Create/Add new transaction
// POST /api/v1/transactions
exports.createTransaction = async (req, res) => {
  try {
    const { type, amount, payment_method, description, merchant_name, metadata } = req.body;

    // Validate required fields
    if (!type || !amount) {
      return res.status(400).json({
        success: false,
        message: 'Please provide transaction type and amount',
      });
    }

    // Validate transaction type
    const validTypes = ['wallet_topup', 'card_funding', 'card_payment', 'card_refund'];
    if (!validTypes.includes(type)) {
      return res.status(400).json({
        success: false,
        message: `Invalid transaction type. Must be one of: ${validTypes.join(', ')}`,
      });
    }

    // Validate amount
    if (amount <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Amount must be greater than 0',
      });
    }

    // Get user's wallet
    const wallet = await Wallet.findOne({ user_id: req.user._id });

    if (!wallet) {
      return res.status(404).json({
        success: false,
        message: 'Wallet not found',
      });
    }

    // Generate unique reference ID
    const reference_id = Transaction.generateReferenceId();

    // Create transaction
    const transaction = await Transaction.create({
      user_id: req.user._id,
      wallet_id: wallet._id,
      type,
      amount,
      currency: 'XAF',
      status: 'pending',
      payment_method,
      reference_id,
      description,
      merchant_name,
      metadata,
    });

    // Populate user details in response
    await transaction.populate('user_id', 'first_name last_name email');

    res.status(201).json({
      success: true,
      message: 'Transaction created successfully',
      data: {
        transaction,
      },
    });
  } catch (error) {
    console.error('Create transaction error:', error);

    // Handle validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({
        success: false,
        message: messages[0],
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error while creating transaction',
    });
  }
};

// Get all transactions (Admin sees all, User sees only their own)
// GET /api/v1/transactions
exports.getAllTransactions = async (req, res) => {
  try {
    // Pagination
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    // Filters
    const filters = {};

    // If user is not admin, show only their transactions
    if (req.user.role !== 'admin') {
      filters.user_id = req.user._id;
    } else {
      // Admin can filter by user
      if (req.query.user_id) {
        filters.user_id = req.query.user_id;
      }
    }

    // Filters
    if (req.query.type) {
      filters.type = req.query.type;
    }

    if (req.query.status) {
      filters.status = req.query.status;
    }

    if (req.query.payment_method) {
      filters.payment_method = req.query.payment_method;
    }

    if (req.query.start_date || req.query.end_date) {
      filters.createdAt = {};
      if (req.query.start_date) {
        filters.createdAt.$gte = new Date(req.query.start_date);
      }
      if (req.query.end_date) {
        filters.createdAt.$lte = new Date(req.query.end_date);
      }
    }

    // Get transactions
    const transactions = await Transaction.find(filters)
      .populate('user_id', 'first_name last_name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    // Get total count
    const totalTransactions = await Transaction.countDocuments(filters);

    // Calculate statistics (for admin)
    let statistics = null;
    if (req.user.role === 'admin') {
      statistics = await Transaction.aggregate([
        { $match: filters },
        {
          $group: {
            _id: '$status',
            count: { $sum: 1 },
            totalAmount: { $sum: '$amount' },
          },
        },
      ]);
    }

    res.status(200).json({
      success: true,
      data: {
        transactions,
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(totalTransactions / limit),
          totalTransactions,
          transactionsPerPage: limit,
        },
        statistics: statistics || undefined,
      },
    });
  } catch (error) {
    console.error('Get all transactions error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching transactions',
    });
  }
};

// Get transactions for a specific user (Admin only)
// GET /api/v1/transactions/user/:userId
exports.getUserTransactions = async (req, res) => {
  try {
    const userId = req.params.userId;

    // Verify user exists
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    // Pagination
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    // Filters
    const filters = { user_id: userId };

    if (req.query.type) {
      filters.type = req.query.type;
    }
    if (req.query.status) {
      filters.status = req.query.status;
    }

    // Get transactions
    const transactions = await Transaction.find(filters)
      .populate('user_id', 'first_name last_name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const totalTransactions = await Transaction.countDocuments(filters);

    // Get statistics for this user
    const statistics = await Transaction.aggregate([
      { $match: filters },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
          totalAmount: { $sum: '$amount' },
        },
      },
    ]);

    res.status(200).json({
      success: true,
      data: {
        user: {
          id: user._id,
          first_name: user.first_name,
          last_name: user.last_name,
          email: user.email,
        },
        transactions,
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(totalTransactions / limit),
          totalTransactions,
          transactionsPerPage: limit,
        },
        statistics,
      },
    });
  } catch (error) {
    console.error('Get user transactions error:', error);

    if (error.kind === 'ObjectId') {
      return res.status(400).json({
        success: false,
        message: 'Invalid user ID format',
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error while fetching user transactions',
    });
  }
};

// Get single transaction details
// GET /api/v1/transactions/:id
exports.getSingleTransaction = async (req, res) => {
  try {
    const transactionId = req.params.id;

    // Find transaction
    const transaction = await Transaction.findById(transactionId).populate(
      'user_id',
      'first_name last_name email'
    );

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: 'Transaction not found',
      });
    }

    // Check authorization (users can only see their own transactions)
    if (req.user.role !== 'admin' && transaction.user_id._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this transaction',
      });
    }

    res.status(200).json({
      success: true,
      data: {
        transaction,
      },
    });
  } catch (error) {
    console.error('Get single transaction error:', error);

    if (error.kind === 'ObjectId') {
      return res.status(400).json({
        success: false,
        message: 'Invalid transaction ID format',
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error while fetching transaction',
    });
  }
};

// Update transaction status (Admin only)
// PATCH /api/v1/transactions/:id/status
exports.updateTransactionStatus = async (req, res) => {
  try {
    const transactionId = req.params.id;
    const { status } = req.body;

    // Validate status
    const validStatuses = ['pending', 'completed', 'failed', 'cancelled'];
    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid status. Must be one of: ${validStatuses.join(', ')}`,
      });
    }

    // Find transaction
    const transaction = await Transaction.findById(transactionId);

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: 'Transaction not found',
      });
    }

    // Update status
    const oldStatus = transaction.status;
    transaction.status = status;

    // Set completed_at if status is completed
    if (status === 'completed' && oldStatus !== 'completed') {
      transaction.completed_at = new Date();
    }

    await transaction.save();

    // Populate user details
    await transaction.populate('user_id', 'first_name last_name email');

    res.status(200).json({
      success: true,
      message: `Transaction status updated from ${oldStatus} to ${status}`,
      data: {
        transaction,
      },
    });
  } catch (error) {
    console.error('Update transaction status error:', error);

    if (error.kind === 'ObjectId') {
      return res.status(400).json({
        success: false,
        message: 'Invalid transaction ID format',
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error while updating transaction status',
    });
  }
};