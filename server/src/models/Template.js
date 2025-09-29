const mongoose = require('mongoose');

const templateSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Template name is required'],
    trim: true,
    maxlength: [100, 'Template name cannot exceed 100 characters']
  },
  description: {
    type: String,
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  category: {
    type: String,
    required: [true, 'Template category is required'],
    enum: [
      'business-cards', 
      'flyers', 
      't-shirts', 
      'mugs', 
      'posters', 
      'banners', 
      'brochures', 
      'letterheads',
      'stickers',
      'calendars',
      'invitations'
    ]
  },
  style: {
    type: String,
    required: true,
    enum: ['modern', 'classic', 'creative', 'minimalist', 'elegant', 'vintage', 'professional']
  },
  preview: {
    thumbnail: {
      type: String,
      required: true
    },
    fullSize: String
  },
  design: {
    canvasData: {
      type: String, // JSON string of Fabric.js canvas data
      required: true
    },
    dimensions: {
      width: {
        type: Number,
        required: true
      },
      height: {
        type: Number,
        required: true
      }
    },
    backgroundColor: {
      type: String,
      default: '#ffffff'
    },
    elements: [{
      type: {
        type: String,
        enum: ['text', 'image', 'shape', 'logo-placeholder'],
        required: true
      },
      content: String,
      style: {
        fontSize: Number,
        fontFamily: String,
        fontWeight: String,
        color: String,
        textAlign: String,
        opacity: Number
      },
      position: {
        x: Number,
        y: Number,
        width: Number,
        height: Number,
        rotation: Number
      },
      layer: {
        type: Number,
        default: 0
      },
      editable: {
        type: Boolean,
        default: true
      }
    }]
  },
  colorScheme: {
    primary: {
      type: String,
      required: true
    },
    secondary: String,
    accent: String,
    background: String,
    text: String
  },
  customizableFields: [{
    fieldName: {
      type: String,
      required: true
    },
    fieldType: {
      type: String,
      enum: ['text', 'image', 'color', 'font'],
      required: true
    },
    defaultValue: String,
    required: {
      type: Boolean,
      default: false
    },
    maxLength: Number,
    placeholder: String,
    options: [String] // For dropdowns
  }],
  pricing: {
    isFree: {
      type: Boolean,
      default: true
    },
    price: {
      type: Number,
      default: 0,
      min: [0, 'Price cannot be negative']
    },
    isPremium: {
      type: Boolean,
      default: false
    }
  },
  usage: {
    downloadCount: {
      type: Number,
      default: 0
    },
    popularityScore: {
      type: Number,
      default: 0
    },
    lastUsed: Date
  },
  rating: {
    average: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    count: {
      type: Number,
      default: 0
    }
  },
  reviews: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5
    },
    comment: {
      type: String,
      maxlength: [300, 'Review comment cannot exceed 300 characters']
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  tags: [String],
  status: {
    type: String,
    enum: ['active', 'inactive', 'pending'],
    default: 'active'
  },
  featured: {
    type: Boolean,
    default: false
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  approvedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  approvedAt: Date,
  version: {
    type: String,
    default: '1.0.0'
  },
  changelog: [{
    version: String,
    changes: String,
    date: {
      type: Date,
      default: Date.now
    }
  }]
}, {
  timestamps: true
});

// Indexes for better performance
templateSchema.index({ category: 1, status: 1 });
templateSchema.index({ style: 1, category: 1 });
templateSchema.index({ featured: 1, status: 1 });
templateSchema.index({ 'rating.average': -1 });
templateSchema.index({ 'usage.popularityScore': -1 });
templateSchema.index({ createdAt: -1 });
templateSchema.index({ 'pricing.isFree': 1 });

// Text search index
templateSchema.index({
  name: 'text',
  description: 'text',
  tags: 'text'
});

// Update rating when reviews change
templateSchema.methods.updateRating = function() {
  if (this.reviews.length === 0) {
    this.rating.average = 0;
    this.rating.count = 0;
  } else {
    const totalRating = this.reviews.reduce((sum, review) => sum + review.rating, 0);
    this.rating.average = Number((totalRating / this.reviews.length).toFixed(1));
    this.rating.count = this.reviews.length;
  }
  return this.save();
};

// Increment download count
templateSchema.methods.incrementDownload = function() {
  this.usage.downloadCount += 1;
  this.usage.lastUsed = new Date();
  // Simple popularity score calculation
  this.usage.popularityScore = this.usage.downloadCount * 0.5 + (this.rating.average * this.rating.count);
  return this.save();
};

// Get template with populated user data
templateSchema.methods.getPopulatedTemplate = function() {
  return this.populate([
    { path: 'createdBy', select: 'name email' },
    { path: 'approvedBy', select: 'name email' },
    { path: 'reviews.user', select: 'name' }
  ]);
};

// Virtual for compatibility score (how well template works with different products)
templateSchema.virtual('compatibilityScore').get(function() {
  // Simple compatibility scoring based on usage and rating
  return Math.min(100, (this.usage.downloadCount * 0.1 + this.rating.average * 10));
});

// Include virtuals in JSON output
templateSchema.set('toJSON', { virtuals: true });
templateSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Template', templateSchema);
