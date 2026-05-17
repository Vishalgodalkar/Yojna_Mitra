const User = require('../models/User');
const { generateToken, generateRefreshToken } = require('../middleware/auth');
const emailService = require('../services/emailService');
const logger = require('../utils/logger');
const { asyncHandler } = require('../middleware/errorHandler');

// Store OTPs temporarily (in production, use Redis)
const otpStore = new Map();

/**
 * @desc    Register new user
 * @route   POST /api/auth/signup
 * @access  Public
 */
exports.signup = asyncHandler(async (req, res) => {
  const { name, email, password, mobile } = req.body;

  // Check if user already exists
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(400).json({
      success: false,
      message: 'User with this email already exists'
    });
  }

  // Create new user
  const user = await User.create({
    name,
    email,
    mobile,
    password // Will be hashed by pre-save hook
  });

  logger.info(`New user registered: ${email}`);

  res.status(201).json({
    success: true,
    message: 'Signup successful. Please login to continue.',
    data: {
      userId: user._id,
      name: user.name,
      email: user.email
    }
  });
});

/**
 * @desc    Login user and send OTP
 * @route   POST /api/auth/login
 * @access  Public
 */
exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  // Find user and include password field
  const user = await User.findOne({ email }).select('+password');

  if (!user) {
    return res.status(401).json({
      success: false,
      message: 'Invalid email or password'
    });
  }

  // Check password
  const isPasswordValid = await user.comparePassword(password);
  if (!isPasswordValid) {
    return res.status(401).json({
      success: false,
      message: 'Invalid email or password'
    });
  }

  // Check if account is active
  if (!user.isActive) {
    return res.status(403).json({
      success: false,
      message: 'Your account has been deactivated. Please contact support.'
    });
  }

  // Generate and send OTP
  const otp = emailService.generateOTP();
  otpStore.set(email, {
    otp,
    expiresAt: Date.now() + 10 * 60 * 1000, // 10 minutes
    attempts: 0
  });

  // Send OTP via Email
  await emailService.sendOTP(email, otp);

  logger.info(`OTP sent to ${email}`);

  res.json({
    success: true,
    message: 'OTP sent to your email address',
    data: {
      email,
      otpSent: true
    }
  });
});

/**
 * @desc    Verify OTP and complete login
 * @route   POST /api/auth/verify-otp
 * @access  Public
 */
exports.verifyOTP = asyncHandler(async (req, res) => {
  const { email, otp } = req.body;

  // Check if OTP exists
  const storedOTP = otpStore.get(email);
  if (!storedOTP) {
    return res.status(400).json({
      success: false,
      message: 'OTP expired or not found. Please request a new one.'
    });
  }

  // Check if OTP expired
  if (Date.now() > storedOTP.expiresAt) {
    otpStore.delete(email);
    return res.status(400).json({
      success: false,
      message: 'OTP has expired. Please request a new one.'
    });
  }

  // Check attempts
  if (storedOTP.attempts >= 3) {
    otpStore.delete(email);
    return res.status(429).json({
      success: false,
      message: 'Too many failed attempts. Please request a new OTP.'
    });
  }

  // Verify OTP
  if (storedOTP.otp !== otp) {
    storedOTP.attempts += 1;
    return res.status(400).json({
      success: false,
      message: 'Invalid OTP. Please try again.',
      attemptsRemaining: 3 - storedOTP.attempts
    });
  }

  // OTP verified - clear from store
  otpStore.delete(email);

  // Get user
  const user = await User.findOne({ email });
  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User not found'
    });
  }

  // Update last login
  user.lastLogin = new Date();
  await user.save();

  // Generate tokens
  const token = generateToken(user._id);
  const refreshToken = generateRefreshToken(user._id);

  logger.info(`User logged in: ${email}`);

  res.json({
    success: true,
    message: 'Login successful',
    data: {
      token,
      refreshToken,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        mobile: user.mobile,
        profileComplete: user.isProfileComplete(),
        profileCompletion: user.profileCompletion,
        preferredLanguage: user.preferredLanguage
      }
    }
  });
});

/**
 * @desc    Refresh access token
 * @route   POST /api/auth/refresh-token
 * @access  Public
 */
exports.refreshToken = asyncHandler(async (req, res) => {
  const { refreshToken } = req.body;

  if (!refreshToken) {
    return res.status(400).json({
      success: false,
      message: 'Refresh token is required'
    });
  }

  try {
    const jwt = require('jsonwebtoken');
    const decoded = jwt.verify(
      refreshToken,
      process.env.JWT_REFRESH_SECRET || process.env.JWT_SECRET
    );

    // Generate new access token
    const newToken = generateToken(decoded.id);

    res.json({
      success: true,
      data: {
        token: newToken
      }
    });
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired refresh token'
    });
  }
});

/**
 * @desc    Get current user
 * @route   GET /api/auth/me
 * @access  Private
 */
exports.getMe = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id);

  res.json({
    success: true,
    data: {
      ...user.toJSON(),
      profileCompletion: user.profileCompletion
    }
  });
});

/**
 * @desc    Logout user
 * @route   POST /api/auth/logout
 * @access  Private
 */
exports.logout = asyncHandler(async (req, res) => {
  // In a real app, you'd invalidate the token (using Redis blacklist)
  logger.info(`User logged out: ${req.user.email}`);

  res.json({
    success: true,
    message: 'Logged out successfully'
  });
});

/**
 * @desc    Resend OTP
 * @route   POST /api/auth/resend-otp
 * @access  Public
 */
exports.resendOTP = asyncHandler(async (req, res) => {
  const { email } = req.body;

  // Check if user exists
  const user = await User.findOne({ email });
  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User not found'
    });
  }

  // Generate and send new OTP
  const otp = emailService.generateOTP();
  otpStore.set(email, {
    otp,
    expiresAt: Date.now() + 10 * 60 * 1000,
    attempts: 0
  });

  await emailService.sendOTP(email, otp);

  logger.info(`OTP resent to ${email}`);

  res.json({
    success: true,
    message: 'New OTP sent to your email address'
  });
});

// Made with Bob
