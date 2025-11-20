const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User ID is required']
  },
  transaction_type: {
    type: String,
    enum: ['topup_mtn', 'topup_orange', 'card_payment', 'card_funding', 'refund'],
    required: [true, 'Transaction type is required']
  },
  amount_xaf: {
    type: Number,
    required: [true, 'Amount is required'],
    min: [0, 'Amount must be positive']
  },
  status: {
    type: String,
    enum: ['pending', 'completed', 'failed', 'cancelled'],
    default: 'pending'
  },
  description: {
    type: String,
    trim: true
  },
  merchant_name: {
    type: String,
    trim: true
  },
  reference_id: {
    type: String,
    unique: true,
    required: true,
    default: () => `REF-${Date.now()}`
  },
  payment_method: {
    type: String,
    enum: ['MTN', 'Orange', 'Card', 'Wallet'],
    required: true
  },
  completed_at: {
    type: Date
  }
}, {
  timestamps: true
});

transactionSchema.index({ user_id: 1, createdAt: -1 });
transactionSchema.index({ status: 1 });

// Generate unique reference ID before saving
transactionSchema.pre('save', async function(next) {
  if (!this.reference_id) {
    this.reference_id = `TXN${Date.now()}${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
  }
  next();
});

// Update completed_at when status changes to completed
transactionSchema.pre('save', function(next) {
  if (this.isModified('status') && this.status === 'completed' && !this.completed_at) {
    this.completed_at = new Date();
  }
  next();
});

const Transaction = mongoose.model('Transaction', transactionSchema);

module.exports = Transaction;