const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  // User Reference
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  
  // Scheme Reference
  scheme: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Scheme',
    required: true
  },
  
  // Application Details
  applicationNumber: {
    type: String,
    unique: true,
    required: true
  },
  
  // Status Tracking
  status: {
    type: String,
    enum: [
      'Draft',
      'Submitted',
      'Under Review',
      'Documents Requested',
      'Documents Submitted',
      'Approved',
      'Rejected',
      'Cancelled'
    ],
    default: 'Draft'
  },
  
  // Status History
  statusHistory: [{
    status: String,
    timestamp: {
      type: Date,
      default: Date.now
    },
    comment: String,
    updatedBy: String
  }],
  
  // Documents
  documents: [{
    name: String,
    type: String,
    url: String,
    uploadedAt: {
      type: Date,
      default: Date.now
    },
    verified: {
      type: Boolean,
      default: false
    }
  }],
  
  // Additional Information
  additionalInfo: {
    type: Map,
    of: String
  },
  
  // Dates
  submittedAt: Date,
  reviewedAt: Date,
  approvedAt: Date,
  rejectedAt: Date,
  
  // Rejection/Cancellation Reason
  rejectionReason: String,
  cancellationReason: String,
  
  // Benefit Details (if approved)
  benefitAmount: Number,
  benefitDisbursedAt: Date,
  
  // Communication
  notifications: [{
    type: {
      type: String,
      enum: ['SMS', 'Email', 'WhatsApp', 'In-App']
    },
    message: String,
    sentAt: {
      type: Date,
      default: Date.now
    },
    delivered: {
      type: Boolean,
      default: false
    }
  }],
  
  // Notes (for admin)
  adminNotes: [{
    note: String,
    addedBy: String,
    addedAt: {
      type: Date,
      default: Date.now
    }
  }]
}, {
  timestamps: true
});

// Indexes
applicationSchema.index({ user: 1, createdAt: -1 });
applicationSchema.index({ scheme: 1 });
applicationSchema.index({ applicationNumber: 1 });
applicationSchema.index({ status: 1 });
applicationSchema.index({ submittedAt: -1 });

// Generate application number
applicationSchema.pre('save', async function(next) {
  if (this.isNew && !this.applicationNumber) {
    const year = new Date().getFullYear();
    const count = await this.constructor.countDocuments();
    this.applicationNumber = `APP${year}${String(count + 1).padStart(6, '0')}`;
  }
  next();
});

// Method to update status
applicationSchema.methods.updateStatus = async function(newStatus, comment, updatedBy) {
  this.status = newStatus;
  
  this.statusHistory.push({
    status: newStatus,
    timestamp: new Date(),
    comment,
    updatedBy
  });
  
  // Update relevant date fields
  if (newStatus === 'Submitted') {
    this.submittedAt = new Date();
  } else if (newStatus === 'Approved') {
    this.approvedAt = new Date();
  } else if (newStatus === 'Rejected') {
    this.rejectedAt = new Date();
  }
  
  await this.save();
};

// Method to add document
applicationSchema.methods.addDocument = async function(documentData) {
  this.documents.push(documentData);
  await this.save();
};

// Method to send notification
applicationSchema.methods.sendNotification = async function(type, message) {
  this.notifications.push({
    type,
    message,
    sentAt: new Date()
  });
  await this.save();
};

// Static method to get user applications
applicationSchema.statics.getUserApplications = function(userId) {
  return this.find({ user: userId })
    .populate('scheme', 'name category state')
    .sort({ createdAt: -1 });
};

// Static method to get pending applications
applicationSchema.statics.getPendingApplications = function() {
  return this.find({
    status: { $in: ['Submitted', 'Under Review', 'Documents Requested'] }
  })
    .populate('user', 'name mobile state')
    .populate('scheme', 'name category')
    .sort({ submittedAt: 1 });
};

// Virtual for days since submission
applicationSchema.virtual('daysSinceSubmission').get(function() {
  if (!this.submittedAt) return null;
  const diff = Date.now() - this.submittedAt.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
});

const Application = mongoose.model('Application', applicationSchema);

module.exports = Application;

// Made with Bob
