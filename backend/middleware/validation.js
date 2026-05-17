const { body, param, query, validationResult } = require('express-validator');

// Validation error handler
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map(err => ({
        field: err.path,
        message: err.msg
      }))
    });
  }
  next();
};

// User validation rules
const userValidation = {
  signup: [
    body('name')
      .trim()
      .notEmpty().withMessage('Name is required')
      .isLength({ min: 2, max: 100 }).withMessage('Name must be between 2 and 100 characters'),
    body('mobile')
      .trim()
      .notEmpty().withMessage('Mobile number is required')
      .matches(/^[6-9]\d{9}$/).withMessage('Please enter a valid 10-digit Indian mobile number'),
    body('password')
      .notEmpty().withMessage('Password is required')
      .isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
    validate
  ],
  
  login: [
    body('mobile')
      .trim()
      .notEmpty().withMessage('Mobile number is required')
      .matches(/^[6-9]\d{9}$/).withMessage('Please enter a valid mobile number'),
    body('password')
      .notEmpty().withMessage('Password is required'),
    validate
  ],
  
  verifyOTP: [
    body('mobile')
      .trim()
      .notEmpty().withMessage('Mobile number is required'),
    body('otp')
      .trim()
      .notEmpty().withMessage('OTP is required')
      .isLength({ min: 4, max: 6 }).withMessage('OTP must be 4-6 digits'),
    validate
  ],
  
  updateProfile: [
    body('age')
      .optional()
      .isInt({ min: 18, max: 120 }).withMessage('Age must be between 18 and 120'),
    body('gender')
      .optional()
      .isIn(['Male', 'Female', 'Other']).withMessage('Invalid gender'),
    body('state')
      .optional()
      .trim()
      .notEmpty().withMessage('State cannot be empty'),
    body('land')
      .optional()
      .isFloat({ min: 0 }).withMessage('Land area must be a positive number'),
    body('income')
      .optional()
      .isFloat({ min: 0 }).withMessage('Income must be a positive number'),
    body('category')
      .optional()
      .isIn(['Small Farmer', 'Marginal Farmer', 'Large Farmer', 'General', 'SC', 'ST', 'OBC'])
      .withMessage('Invalid category'),
    validate
  ]
};

// Scheme validation rules
const schemeValidation = {
  create: [
    body('name')
      .trim()
      .notEmpty().withMessage('Scheme name is required')
      .isLength({ max: 200 }).withMessage('Scheme name too long'),
    body('description')
      .trim()
      .notEmpty().withMessage('Description is required'),
    body('category')
      .notEmpty().withMessage('Category is required')
      .isIn([
        'Agriculture', 'Financial Aid', 'Irrigation', 'Equipment',
        'Social Welfare', 'Business', 'Fisheries', 'Livestock',
        'Horticulture', 'Rural Development', 'All'
      ]).withMessage('Invalid category'),
    body('maxLand')
      .optional()
      .isFloat({ min: 0 }).withMessage('Max land must be positive'),
    body('maxIncome')
      .optional()
      .isFloat({ min: 0 }).withMessage('Max income must be positive'),
    validate
  ],
  
  search: [
    query('state').optional().trim(),
    query('cropType').optional().trim(),
    query('category').optional().trim(),
    query('search').optional().trim(),
    validate
  ],
  
  getById: [
    param('id')
      .notEmpty().withMessage('Scheme ID is required')
      .isMongoId().withMessage('Invalid scheme ID'),
    validate
  ]
};

// Application validation rules
const applicationValidation = {
  create: [
    body('schemeId')
      .notEmpty().withMessage('Scheme ID is required')
      .isMongoId().withMessage('Invalid scheme ID'),
    validate
  ],
  
  updateStatus: [
    param('id')
      .notEmpty().withMessage('Application ID is required')
      .isMongoId().withMessage('Invalid application ID'),
    body('status')
      .notEmpty().withMessage('Status is required')
      .isIn([
        'Draft', 'Submitted', 'Under Review', 'Documents Requested',
        'Documents Submitted', 'Approved', 'Rejected', 'Cancelled'
      ]).withMessage('Invalid status'),
    body('comment').optional().trim(),
    validate
  ]
};

// File validation
const fileValidation = {
  image: (req, res, next) => {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please upload a file'
      });
    }
    
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png'];
    if (!allowedTypes.includes(req.file.mimetype)) {
      return res.status(400).json({
        success: false,
        message: 'Only JPEG, JPG and PNG images are allowed'
      });
    }
    
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (req.file.size > maxSize) {
      return res.status(400).json({
        success: false,
        message: 'File size cannot exceed 5MB'
      });
    }
    
    next();
  },
  
  document: (req, res, next) => {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please upload a file'
      });
    }
    
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf'];
    if (!allowedTypes.includes(req.file.mimetype)) {
      return res.status(400).json({
        success: false,
        message: 'Only JPEG, PNG and PDF files are allowed'
      });
    }
    
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (req.file.size > maxSize) {
      return res.status(400).json({
        success: false,
        message: 'File size cannot exceed 10MB'
      });
    }
    
    next();
  }
};

module.exports = {
  validate,
  userValidation,
  schemeValidation,
  applicationValidation,
  fileValidation
};

// Made with Bob
