const mongoose = require('mongoose');

const walletSchema = new mongoose.Schema(
    {
        user_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            unique: true,
        },
        balance: {
            type: Number,
            default: 0,
            min: [0, 'Balance cannot be negative'],
        },
        currency: {
            type: String,
            default: 'XAF',
            immutable: true,
        },
    },
    {
        timestamps: true,
    }
);

// Add funds to wallet
walletSchema.methods.addFunds = async function (amount) {
    if (amount <= 0) {
        throw new Error('Amount must be positive');
    }
    this.balance += amount;
    await this.save();
    return this;
};

// Deduct funds from wallet
walletSchema.methods.deductFunds = async function (amount) {
    if (amount <= 0) {
        throw new Error('Amount must be positive');
    }
    if (this.balance < amount) {
        throw new Error('Insufficient balance');
    }
    this.balance -= amount;
    await this.save();
    return this;
};

walletSchema.index({ user_id: 1 });

const Wallet = mongoose.model('Wallet', walletSchema);

module.exports = Wallet;