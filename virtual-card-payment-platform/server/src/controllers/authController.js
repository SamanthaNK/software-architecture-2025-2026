const jwt = require('jsonwebtoken');
const User = require('../models/userModel');
const Wallet = require('../models/walletModel');
const { sendEmail } = require('../config/email');
const { welcomeEmail } = require('../utils/emailTemplates');

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '7d',
  });
};

// Register new user
// POST /api/v1/auth/register
exports.register = async (req, res) => {
  try {
    const { first_name, last_name, email, phone_number, address, password, language_preference } = req.body;

    // Check if all required fields are provided
    if (!first_name || !last_name || !email || !phone_number || !address || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields',
      });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User with this email already exists',
      });
    }

    const user = await User.create({
      first_name,
      last_name,
      email,
      phone_number,
      address,
      password,
      language_preference: language_preference || 'en',
    });

    // Create wallet for user with 0 XAF balance
    await Wallet.create({
      user_id: user._id,
      balance: 0,
      currency: 'XAF',
    });

    // Send welcome email
    const emailContent = welcomeEmail(user.first_name, user.language_preference);
    sendEmail({
      to: user.email,
      subject: emailContent.subject,
      html: emailContent.html,
    }).catch((err) => console.error('Email sending failed:', err));

    const token = generateToken(user._id);

    // Return user data without password
    res.status(201).json({
      success: true,
      message: 'Registration successful',
      data: {
        user: {
          id: user._id,
          first_name: user.first_name,
          last_name: user.last_name,
          email: user.email,
          phone_number: user.phone_number,
          role: user.role,
          status: user.status,
          language_preference: user.language_preference,
        },
        token,
      },
    });
  } catch (error) {
    console.error('Registration error:', error);

    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({
        success: false,
        message: messages[0],
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error during registration',
      error: error.message,
    });
  }
};

// Login user
// POST /api/v1/auth/login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if email and password are provided
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password',
      });
    }

    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');

    // Check if user exists
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    // Check if account is suspended
    if (user.status === 'suspended') {
      return res.status(403).json({
        success: false,
        message: 'Your account has been suspended. Please contact support.',
      });
    }

    // Verify password
    const isPasswordCorrect = await user.comparePassword(password);
    if (!isPasswordCorrect) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    // Update last login timestamp
    user.last_login = new Date();
    await user.save({ validateBeforeSave: false });

    const token = generateToken(user._id);

    // Return user data without password
    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: {
        user: {
          id: user._id,
          first_name: user.first_name,
          last_name: user.last_name,
          email: user.email,
          phone_number: user.phone_number,
          role: user.role,
          status: user.status,
          language_preference: user.language_preference,
          last_login: user.last_login,
        },
        token,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during login',
      error: error.message,
    });
  }
};

// Get current user profile
// GET /api/v1/auth/profile
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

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
      },
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching profile',
    });
  }
};

// Request password reset
// POST /api/v1/auth/forgot-password
exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email address',
      });
    }

    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user) {
      return res.status(200).json({
        success: true,
        message: 'If an account exists with that email, a password reset link has been sent',
      });
    }

    const resetToken = user.getResetPasswordToken();
    await user.save({ validateBeforeSave: false });

    // Create reset URL
    const resetUrl = `${process.env.FRONTEND_URL || 'http://localhost:5173'}/reset-password/${resetToken}`;

    const { resetPasswordEmail } = require('../utils/emailTemplates');
    const emailContent = resetPasswordEmail(user.first_name, resetUrl, user.language_preference);

    try {
      await sendEmail({
        to: user.email,
        subject: emailContent.subject,
        html: emailContent.html,
      });

      res.status(200).json({
        success: true,
        message: 'Password reset link sent to email',
      });
    } catch (emailError) {
      // Reset token fields if email fails
      user.reset_password_token = undefined;
      user.reset_password_expire = undefined;
      await user.save({ validateBeforeSave: false });

      console.error('Email sending failed:', emailError);
      return res.status(500).json({
        success: false,
        message: 'Email could not be sent. Please try again later.',
      });
    }
  } catch (error) {
    console.error('Forgot password error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during password reset request',
    });
  }
};

// Reset password with token
// PUT /api/v1/auth/reset-password/:resetToken
exports.resetPassword = async (req, res) => {
  try {
    const { password } = req.body;
    const { resetToken } = req.params;

    if (!password || password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters',
      });
    }

    // Hash token to compare with database
    const crypto = require('crypto');
    const hashedToken = crypto.createHash('sha256').update(resetToken).digest('hex');

    // Find user with valid reset token
    const user = await User.findOne({
      reset_password_token: hashedToken,
      reset_password_expire: { $gt: Date.now() },
    }).select('+reset_password_token +reset_password_expire');

    if (!user) {
      return res.status(400).json({
        success: false,
        message: 'Invalid or expired reset token',
      });
    }

    // Set new password
    user.password = password;
    user.reset_password_token = undefined;
    user.reset_password_expire = undefined;
    await user.save();

    // Send confirmation email
    const { passwordResetConfirmation } = require('../utils/emailTemplates');
    const emailContent = passwordResetConfirmation(user.first_name, user.language_preference);
    sendEmail({
      to: user.email,
      subject: emailContent.subject,
      html: emailContent.html,
    }).catch((err) => console.error('Confirmation email failed:', err));

    // Generate new token for auto-login
    const token = generateToken(user._id);

    res.status(200).json({
      success: true,
      message: 'Password reset successful',
      data: {
        token,
      },
    });
  } catch (error) {
    console.error('Reset password error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during password reset',
    });
  }
};