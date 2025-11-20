const Transaction = require('../models/transactionModel');
const User = require('../models/userModel');

// Create new transaction
exports.createTransaction = async (req, res) => {
    try {
        const {
            user_id,
            transaction_type,
            amount_xaf,
            description,
            merchant_name,
            payment_method
        } = req.body;

        // Validate required fields
        if (!user_id || !transaction_type || !amount_xaf || !payment_method) {
            return res.status(400).json({
                success: false,
                message: 'Missing required fields: user_id, transaction_type, amount_xaf, payment_method'
            });
        }

        // Verify user exists
        const userExists = await User.findById(user_id);
        if (!userExists) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        // Validate amount
        if (amount_xaf <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Amount must be greater than zero'
            });
        }

        // Create transaction
        const transaction = await Transaction.create({
            user_id,
            transaction_type,
            amount_xaf,
            description,
            merchant_name,
            payment_method,
            status: 'pending'
        });

        // Populate user information
        await transaction.populate('user_id', 'first_name last_name email');

        res.status(201).json({
            success: true,
            message: 'Transaction created successfully',
            data: { transaction }
        });

    } catch (error) {
        console.error('Create transaction error:', error);

        if (error.name === 'ValidationError') {
            const errors = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({
                success: false,
                errors
            });
        }

        if (error.name === 'CastError') {
            return res.status(400).json({
                success: false,
                message: 'Invalid user ID format'
            });
        }

        res.status(500).json({
            success: false,
            message: 'Server error creating transaction'
        });
    }
};

// Get all transactions
exports.getAllTransactions = async (req, res) => {
    try {
        // Pagination
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 20;
        const skip = (page - 1) * limit;

        // Filters
        const filter = {};
        if (req.query.status) {
            filter.status = req.query.status;
        }
        if (req.query.transaction_type) {
            filter.transaction_type = req.query.transaction_type;
        }
        if (req.query.payment_method) {
            filter.payment_method = req.query.payment_method;
        }

        // Get transactions with user details
        const transactions = await Transaction.find(filter)
            .populate('user_id', 'first_name last_name email phone_number')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        const total = await Transaction.countDocuments(filter);

        // Calculate statistics
        const stats = await Transaction.aggregate([
            { $match: filter },
            {
                $group: {
                    _id: null,
                    totalAmount: { $sum: '$amount_xaf' },
                    avgAmount: { $avg: '$amount_xaf' },
                    completedTransactions: {
                        $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] }
                    }
                }
            }
        ]);

        res.status(200).json({
            success: true,
            count: transactions.length,
            total,
            page,
            pages: Math.ceil(total / limit),
            statistics: stats[0] || {
                totalAmount: 0,
                avgAmount: 0,
                completedTransactions: 0
            },
            data: { transactions }
        });

    } catch (error) {
        console.error('Get all transactions error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error retrieving transactions'
        });
    }
};

// Get transactions for a specific user
exports.getUserTransactions = async (req, res) => {
    try {
        const { userId } = req.params;

        // Verify user exists
        const userExists = await User.findById(userId);
        if (!userExists) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        // Pagination
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 20;
        const skip = (page - 1) * limit;

        // Filters
        const filter = { user_id: userId };
        if (req.query.status) {
            filter.status = req.query.status;
        }
        if (req.query.transaction_type) {
            filter.transaction_type = req.query.transaction_type;
        }

        // Get transactions
        const transactions = await Transaction.find(filter)
            .populate('user_id', 'first_name last_name email')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        const total = await Transaction.countDocuments(filter);

        // Calculate user-specific statistics
        const stats = await Transaction.aggregate([
            { $match: filter },
            {
                $group: {
                    _id: null,
                    totalSpent: { $sum: '$amount_xaf' },
                    totalTransactions: { $sum: 1 },
                    completedTransactions: {
                        $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] }
                    },
                    pendingTransactions: {
                        $sum: { $cond: [{ $eq: ['$status', 'pending'] }, 1, 0] }
                    }
                }
            }
        ]);

        res.status(200).json({
            success: true,
            userId,
            userName: `${userExists.first_name} ${userExists.last_name}`,
            count: transactions.length,
            total,
            page,
            pages: Math.ceil(total / limit),
            statistics: stats[0] || {
                totalSpent: 0,
                totalTransactions: 0,
                completedTransactions: 0,
                pendingTransactions: 0
            },
            data: { transactions }
        });

    } catch (error) {
        console.error('Get user transactions error:', error);

        if (error.name === 'CastError') {
            return res.status(400).json({
                success: false,
                message: 'Invalid user ID format'
            });
        }

        res.status(500).json({
            success: false,
            message: 'Server error retrieving user transactions'
        });
    }
};

// Get single transaction by ID
exports.getTransactionById = async (req, res) => {
    try {
        const { id } = req.params;

        const transaction = await Transaction.findById(id)
            .populate('user_id', 'first_name last_name email phone_number address');

        if (!transaction) {
            return res.status(404).json({
                success: false,
                message: 'Transaction not found'
            });
        }

        res.status(200).json({
            success: true,
            data: { transaction }
        });

    } catch (error) {
        console.error('Get transaction by ID error:', error);

        if (error.name === 'CastError') {
            return res.status(400).json({
                success: false,
                message: 'Invalid transaction ID format'
            });
        }

        res.status(500).json({
            success: false,
            message: 'Server error retrieving transaction'
        });
    }
};

// Update transaction status
exports.updateTransactionStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!status) {
            return res.status(400).json({
                success: false,
                message: 'Status is required'
            });
        }

        const validStatuses = ['pending', 'completed', 'failed', 'cancelled'];
        if (!validStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: `Status must be one of: ${validStatuses.join(', ')}`
            });
        }

        const transaction = await Transaction.findById(id);
        if (!transaction) {
            return res.status(404).json({
                success: false,
                message: 'Transaction not found'
            });
        }

        transaction.status = status;
        if (status === 'completed' && !transaction.completed_at) {
            transaction.completed_at = new Date();
        }

        await transaction.save();

        await transaction.populate('user_id', 'first_name last_name email');

        if (!transaction) {
            return res.status(404).json({
                success: false,
                message: 'Transaction not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Transaction status updated successfully',
            data: { transaction }
        });

    } catch (error) {
        console.error('Update transaction status error:', error);

        if (error.name === 'CastError') {
            return res.status(400).json({
                success: false,
                message: 'Invalid transaction ID format'
            });
        }

        res.status(500).json({
            success: false,
            message: 'Server error updating transaction'
        });
    }
};