const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    maxlength: [100, 'Name cannot exceed 100 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email address']
  },
  mobile: {
    type: String,
    required: false,
    unique: true,
    sparse: true,
    match: [/^[6-9]\d{9}$/, 'Please enter a valid Indian mobile number']
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters'],
    select: false // Don't return password by default
  },
  
  // Profile Information
  age: {
    type: Number,
    min: [18, 'Age must be at least 18'],
    max: [120, 'Age cannot exceed 120']
  },
  gender: {
    type: String,
    enum: ['Male', 'Female', 'Other']
  },
  state: {
    type: String,
    trim: true
  },
  district: {
    type: String,
    trim: true
  },
  
  // Farm Information
  land: {
    type: Number,
    min: [0, 'Land area cannot be negative']
  },
  cropType: {
    type: String,
    trim: true
  },
  income: {
    type: Number,
    min: [0, 'Income cannot be negative']
  },
  category: {
    type: String,
    enum: ['Small Farmer', 'Marginal Farmer', 'Large Farmer', 'General', 'SC', 'ST', 'OBC']
  },
  
  // Infrastructure
  irrigation: {
    type: String,
    enum: ['Yes', 'No']
  },
  
  // Documents
  bank: {
    type: Boolean,
    default: false
  },
  aadhaar: {
    type: Boolean,
    default: false
  },
  landRecord: {
    type: Boolean,
    default: false
  },
  
  // Account Status
  isActive: {
    type: Boolean,
    default: true
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  role: {
    type: String,
    enum: ['farmer', 'admin'],
    default: 'farmer'
  },
  
  // Language Preference
  preferredLanguage: {
    type: String,
    enum: ['en', 'hi', 'mr', 'pa', 'ta', 'te', 'bn', 'gu'],
    default: 'hi'
  },
  
  // Timestamps
  lastLogin: {
    type: Date
  },
  profileCompletedAt: {
    type: Date
  }
}, {
  timestamps: true
});

// Index for faster queries
// Note: mobile field already has unique: true and sparse: true in schema definition
// so we don't need to create a separate index for it
userSchema.index({ state: 1, district: 1 });
userSchema.index({ createdAt: -1 });

// Hash password before saving
userSchema.pre('save', async function() {
  // Only hash if password is modified
  if (!this.isModified('password')) {
    return;
  }
  
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Method to compare password
userSchema.methods.comparePassword = async function(candidatePassword) {
  try {
    return await bcrypt.compare(candidatePassword, this.password);
  } catch (error) {
    throw new Error('Password comparison failed');
  }
};

// Method to check if profile is complete
userSchema.methods.isProfileComplete = function() {
  return !!(
    this.age &&
    this.gender &&
    this.state &&
    this.district &&
    this.land !== undefined &&
    this.income !== undefined &&
    this.category
  );
};

// Virtual for profile completion percentage
userSchema.virtual('profileCompletion').get(function() {
  const fields = [
    'age', 'gender', 'state', 'district', 
    'land', 'cropType', 'income', 'category',
    'irrigation', 'bank', 'aadhaar', 'landRecord'
  ];
  
  const completedFields = fields.filter(field => {
    const value = this[field];
    return value !== undefined && value !== null && value !== '';
  }).length;
  
  return Math.round((completedFields / fields.length) * 100);
});

// Don't return sensitive data in JSON
userSchema.methods.toJSON = function() {
  const user = this.toObject();
  delete user.password;
  return user;
};

const User = mongoose.model('User', userSchema);

module.exports = User;

// Made with Bob
