const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
    {
        first_name: {
            type: String,
            required: [true, 'First name is required'],
            trim: true,
            minlength: [2, 'First name must be at least 2 characters'],
        },
        last_name: {
            type: String,
            required: [true, 'Last name is required'],
            trim: true,
            minlength: [2, 'Last name must be at least 2 characters'],
        },
        email: {
            type: String,
            required: [true, 'Email is required'],
            unique: true,
            lowercase: true,
            trim: true,
            match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
        },
        phone_number: {
            type: String,
            required: [true, 'Phone number is required'],
            match: [/^\+237[0-9]{9}$/, 'Phone number must be in format +237XXXXXXXXX'],
        },
        address: {
            type: String,
            required: [true, 'Address is required'],
            minlength: [10, 'Address must be at least 10 characters'],
        },
        password: {
            type: String,
            required: [true, 'Password is required'],
            minlength: [6, 'Password must be at least 6 characters'],
            select: false,
        },
        role: {
            type: String,
            enum: ['user', 'admin'],
            default: 'user',
        },
        status: {
            type: String,
            enum: ['active', 'suspended'],
            default: 'active',
        },
        language_preference: {
            type: String,
            enum: ['en', 'fr'],
            default: 'en',
        },
        reset_password_token: {
            type: String,
            select: false
        },
        reset_password_expire: {
            type: Date,
            select: false
        },
        last_login: {
            type: Date,
        },
    },
    {
        timestamps: true,
    }
);

// Hash password before saving user
userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) {
        return next();
    }

    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (error) {
        next(error);
    }
});

// Compare entered password with hashed password
userSchema.methods.comparePassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

// Get user's full name
userSchema.methods.getFullName = function () {
    return `${this.first_name} ${this.last_name}`;
};

// Generate password reset token
userSchema.methods.getResetPasswordToken = function () {
    const crypto = require('crypto');

    // Generate token
    const resetToken = crypto.randomBytes(32).toString('hex');

    // Hash token and set to resetPasswordToken field
    this.reset_password_token = crypto
        .createHash('sha256')
        .update(resetToken)
        .digest('hex');

    // Set expire (10 minutes)
    this.reset_password_expire = Date.now() + 10 * 60 * 1000;

    return resetToken;
};

userSchema.index({ email: 1 });
userSchema.index({ role: 1 });
userSchema.index({ status: 1 });

const User = mongoose.model('User', userSchema);

module.exports = User;