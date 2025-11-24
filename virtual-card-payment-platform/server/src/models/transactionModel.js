const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  wallet_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Wallet',
  },
  card_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'VirtualCard',
  },
  type: {
    type: String,
    enum: ['wallet_topup', 'card_funding', 'card_payment', 'card_refund'],
    required: true,
  },
  amount: {
    type: Number,
    required: true,
    min: [0, 'Amount cannot be negative'],
  },
  currency: {
    type: String,
    default: 'XAF',
  },
  status: {
    type: String,
    enum: ['pending', 'completed', 'failed', 'cancelled'],
    default: 'pending',
  },
  payment_method: {
    type: String,
    enum: ['MTN', 'Orange', 'Card', 'Wallet'],
  },
  reference_id: {
    type: String,
    required: true,
    unique: true,
  },
  description: {
    type: String,
  },
  merchant_name: {
    type: String,
  },
  metadata: {
    type: mongoose.Schema.Types.Mixed,
  },
  completed_at: {
    type: Date,
  },
}, {
  timestamps: true
});

// Pre-save hook to set completed_at when status changes to 'completed'
transactionSchema.pre('save', function (next) {
  if (this.isModified('status') && this.status === 'completed' && !this.completed_at) {
    this.completed_at = new Date();
  }
  next();
});

// Generate unique reference ID
// Format: TXN-YYYYMMDD-RANDOMSTRING
transactionSchema.statics.generateReferenceId = function () {
  const date = new Date();
  const dateStr = date.toISOString().slice(0, 10).replace(/-/g, '');
  const random = Math.random().toString(36).substring(2, 10).toUpperCase();
  return `TXN-${dateStr}-${random}`;
};

transactionSchema.index({ user_id: 1 });
transactionSchema.index({ type: 1 });
transactionSchema.index({ status: 1 });
transactionSchema.index({ reference_id: 1 });
transactionSchema.index({ createdAt: -1 });

const Transaction = mongoose.model('Transaction', transactionSchema);

module.exports = Transaction;