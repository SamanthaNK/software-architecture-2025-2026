const User = require('../models/userModel');
const Wallet = require('../models/walletModel');
const Transaction = require('../models/transactionModel');
const { sendEmail } = require('../config/email');
const { accountSuspendedEmail, accountActivatedEmail } = require('../utils/emailTemplates');

// Get all users (Admin only)
// GET /api/v1/users
exports.getAllUsers = async (req, res) => {
    try {
        // Pagination
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 20;
        const skip = (page - 1) * limit;

        // Filters
        const filters = {};
        if (req.query.status) {
            filters.status = req.query.status;
        }
        if (req.query.role) {
            filters.role = req.query.role;
        }
        if (req.query.search) {
            filters.$or = [
                { first_name: { $regex: req.query.search, $options: 'i' } },
                { last_name: { $regex: req.query.search, $options: 'i' } },
                { email: { $regex: req.query.search, $options: 'i' } },
            ];
        }

        // Get users
        const users = await User.find(filters)
            .select('-password')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        // Get total count
        const totalUsers = await User.countDocuments(filters);

        res.status(200).json({
            success: true,
            data: {
                users,
                pagination: {
                    currentPage: page,
                    totalPages: Math.ceil(totalUsers / limit),
                    totalUsers,
                    usersPerPage: limit,
                },
            },
        });
    } catch (error) {
        console.error('Get all users error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching users',
        });
    }
};

// Get single user details (Admin only)
// GET /api/v1/users/:id
exports.getSingleUser = async (req, res) => {
    try {
        const userId = req.params.id;

        // Find user
        const user = await User.findById(userId).select('-password');

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found',
            });
        }

        // Get user's wallet
        const wallet = await Wallet.findOne({ user_id: userId });

        // Get transaction statistics
        const transactionStats = await Transaction.aggregate([
            { $match: { user_id: user._id } },
            {
                $group: {
                    _id: '$status',
                    count: { $sum: 1 },
                    totalAmount: { $sum: '$amount' },
                },
            },
        ]);

        // Get total card count (will implement later)
        const cardCount = 0;

        res.status(200).json({
            success: true,
            data: {
                user: {
                    id: user._id,
                    first_name: user.first_name,
                    last_name: user.last_name,
                    email: user.email,
                    phone_number: user.phone_number,
                    address: user.address,
                    role: user.role,
                    status: user.status,
                    language_preference: user.language_preference,
                    last_login: user.last_login,
                    createdAt: user.createdAt,
                },
                statistics: {
                    walletBalance: wallet ? wallet.balance : 0,
                    cardCount,
                    transactions: transactionStats,
                },
            },
        });
    } catch (error) {
        console.error('Get single user error:', error);

        // Handle invalid MongoDB ID
        if (error.kind === 'ObjectId') {
            return res.status(400).json({
                success: false,
                message: 'Invalid user ID format',
            });
        }

        res.status(500).json({
            success: false,
            message: 'Server error while fetching user',
        });
    }
};

// Update user status (suspend/activate) - Admin only
// PATCH /api/v1/users/:id/status
exports.updateUserStatus = async (req, res) => {
    try {
        const userId = req.params.id;
        const { status } = req.body;

        // Validate status
        if (!status || !['active', 'suspended'].includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid status. Must be "active" or "suspended"',
            });
        }

        // Find user
        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found',
            });
        }

        // Prevent admin from suspending themselves
        if (user._id.toString() === req.user._id.toString()) {
            return res.status(400).json({
                success: false,
                message: 'You cannot change your own status',
            });
        }

        // Prevent suspending other admins
        if (user.role === 'admin' && status === 'suspended') {
            return res.status(400).json({
                success: false,
                message: 'Cannot suspend admin accounts',
            });
        }

        // Update status
        const oldStatus = user.status;
        user.status = status;
        await user.save();

        // Send email notification
        if (status === 'suspended') {
            const emailContent = accountSuspendedEmail(user.first_name, user.language_preference);
            sendEmail({
                to: user.email,
                subject: emailContent.subject,
                html: emailContent.html,
            }).catch((err) => console.error('Email sending failed:', err));
        } else if (status === 'active' && oldStatus === 'suspended') {
            const emailContent = accountActivatedEmail(user.first_name, user.language_preference);
            sendEmail({
                to: user.email,
                subject: emailContent.subject,
                html: emailContent.html,
            }).catch((err) => console.error('Email sending failed:', err));
        }

        res.status(200).json({
            success: true,
            message: `User status updated to ${status}`,
            data: {
                user: {
                    id: user._id,
                    first_name: user.first_name,
                    last_name: user.last_name,
                    email: user.email,
                    status: user.status,
                },
            },
        });
    } catch (error) {
        console.error('Update user status error:', error);

        if (error.kind === 'ObjectId') {
            return res.status(400).json({
                success: false,
                message: 'Invalid user ID format',
            });
        }

        res.status(500).json({
            success: false,
            message: 'Server error while updating user status',
        });
    }
};

// Delete user (Admin only)
// DELETE /api/v1/users/:id
exports.deleteUser = async (req, res) => {
    try {
        const userId = req.params.id;

        // Find user
        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found',
            });
        }

        // Prevent admin from deleting themselves
        if (user._id.toString() === req.user._id.toString()) {
            return res.status(400).json({
                success: false,
                message: 'You cannot delete your own account',
            });
        }

        // Prevent deleting other admins
        if (user.role === 'admin') {
            return res.status(400).json({
                success: false,
                message: 'Cannot delete admin accounts',
            });
        }

        // Delete user's wallet
        await Wallet.findOneAndDelete({ user_id: userId });

        // Delete user's transactions
        await Transaction.deleteMany({ user_id: userId });

        // Delete user
        await User.findByIdAndDelete(userId);

        res.status(200).json({
            success: true,
            message: 'User and associated data deleted successfully',
        });
    } catch (error) {
        console.error('Delete user error:', error);

        if (error.kind === 'ObjectId') {
            return res.status(400).json({
                success: false,
                message: 'Invalid user ID format',
            });
        }

        res.status(500).json({
            success: false,
            message: 'Server error while deleting user',
        });
    }
};