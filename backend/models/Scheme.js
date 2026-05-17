const mongoose = require('mongoose');

const schemeSchema = new mongoose.Schema({
  // Basic Information
  name: {
    type: String,
    required: [true, 'Scheme name is required'],
    trim: true,
    unique: true
  },
  description: {
    type: String,
    required: [true, 'Scheme description is required']
  },
  category: {
    type: String,
    required: true,
    enum: [
      'Agriculture',
      'Financial Aid',
      'Irrigation',
      'Equipment',
      'Social Welfare',
      'Business',
      'Fisheries',
      'Livestock',
      'Horticulture',
      'Rural Development',
      'All'
    ]
  },
  state: {
    type: String,
    default: 'All'
  },
  cropType: {
    type: String,
    default: 'All'
  },
  
  // Eligibility Criteria
  maxLand: {
    type: Number,
    min: 0
  },
  maxIncome: {
    type: Number,
    min: 0
  },
  minAge: {
    type: Number,
    min: 18
  },
  maxAge: {
    type: Number
  },
  eligibility: [{
    type: String
  }],
  
  // Benefits
  benefits: [{
    type: String
  }],
  benefitAmount: {
    type: Number,
    min: 0
  },
  
  // Documents Required
  documents: [{
    type: String
  }],
  
  // Additional Details
  subsidy: {
    type: String
  },
  duration: {
    type: String
  },
  ministry: {
    type: String,
    enum: ['Central Government', 'State Government', 'Both']
  },
  
  // Application Information
  applyLink: {
    type: String
  },
  applicationDeadline: {
    type: Date
  },
  isActive: {
    type: Boolean,
    default: true
  },
  
  // FAQ
  faqs: [{
    question: {
      type: String,
      required: true
    },
    answer: {
      type: String,
      required: true
    }
  }],
  
  // Media
  youtubeVideo: {
    type: String
  },
  image: {
    type: String
  },
  
  // Multilingual Support
  translations: {
    hi: {
      name: String,
      description: String,
      benefits: [String]
    },
    mr: {
      name: String,
      description: String,
      benefits: [String]
    }
  },
  
  // Statistics
  viewCount: {
    type: Number,
    default: 0
  },
  applicationCount: {
    type: Number,
    default: 0
  },
  successRate: {
    type: Number,
    default: 0,
    min: 0,
    max: 100
  },
  
  // Seasonal Information
  season: {
    type: String,
    enum: ['Kharif', 'Rabi', 'Zaid', 'All Year']
  },
  
  // Priority
  priority: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Indexes for faster queries
schemeSchema.index({ name: 'text', description: 'text' });
schemeSchema.index({ state: 1, category: 1 });
schemeSchema.index({ cropType: 1 });
schemeSchema.index({ isActive: 1, priority: -1 });
schemeSchema.index({ createdAt: -1 });

// Method to check if user is eligible
schemeSchema.methods.checkEligibility = function(user) {
  const checks = {
    eligible: true,
    reasons: []
  };
  
  // Check land eligibility
  if (this.maxLand && user.land > this.maxLand) {
    checks.eligible = false;
    checks.reasons.push(`Land holding exceeds maximum limit of ${this.maxLand} acres`);
  }
  
  // Check income eligibility
  if (this.maxIncome && user.income > this.maxIncome) {
    checks.eligible = false;
    checks.reasons.push(`Annual income exceeds maximum limit of ₹${this.maxIncome}`);
  }
  
  // Check age eligibility
  if (this.minAge && user.age < this.minAge) {
    checks.eligible = false;
    checks.reasons.push(`Minimum age requirement is ${this.minAge} years`);
  }
  
  if (this.maxAge && user.age > this.maxAge) {
    checks.eligible = false;
    checks.reasons.push(`Maximum age limit is ${this.maxAge} years`);
  }
  
  // Check state eligibility
  if (this.state !== 'All' && user.state !== this.state) {
    checks.eligible = false;
    checks.reasons.push(`Scheme is only available in ${this.state}`);
  }
  
  // Check crop type eligibility
  if (this.cropType !== 'All' && user.cropType && user.cropType !== this.cropType) {
    checks.eligible = false;
    checks.reasons.push(`Scheme is only for ${this.cropType} farmers`);
  }
  
  return checks;
};

// Method to increment view count
schemeSchema.methods.incrementViews = async function() {
  this.viewCount += 1;
  await this.save();
};

// Method to increment application count
schemeSchema.methods.incrementApplications = async function() {
  this.applicationCount += 1;
  await this.save();
};

// Static method to get popular schemes
schemeSchema.statics.getPopularSchemes = function(limit = 10) {
  return this.find({ isActive: true })
    .sort({ viewCount: -1, applicationCount: -1 })
    .limit(limit);
};

// Static method to get schemes by state
schemeSchema.statics.getByState = function(state) {
  return this.find({
    isActive: true,
    $or: [{ state: 'All' }, { state }]
  }).sort({ priority: -1, createdAt: -1 });
};

const Scheme = mongoose.model('Scheme', schemeSchema);

module.exports = Scheme;

// Made with Bob
