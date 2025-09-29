const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  orderNumber: {
    type: String,
    unique: true,
    required: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  items: [{
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true
    },
    name: {
      type: String,
      required: true
    },
    price: {
      type: Number,
      required: true
    },
    quantity: {
      type: Number,
      required: true,
      min: 1
    },
    customization: {
      isCustomized: {
        type: Boolean,
        default: false
      },
      designData: String, // Base64 image data
      canvasData: String, // JSON string of Fabric.js canvas data
      templateId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Template'
      },
      templateName: String,
      customFields: {
        type: Map,
        of: String
      },
      uploadedImages: [String],
      specialInstructions: String
    },
    specifications: {
      size: String,
      material: String,
      finish: String,
      color: String,
      printingOptions: [String]
    },
    subtotal: {
      type: Number,
      required: true
    }
  }],
  pricing: {
    subtotal: {
      type: Number,
      required: true
    },
    tax: {
      type: Number,
      default: 0
    },
    shipping: {
      type: Number,
      default: 0
    },
    discount: {
      type: Number,
      default: 0
    },
    rushOrderFee: {
      type: Number,
      default: 0
    },
    total: {
      type: Number,
      required: true
    }
  },
  shippingAddress: {
    name: {
      type: String,
      required: true
    },
    email: String,
    phone: String,
    street: {
      type: String,
      required: true
    },
    city: {
      type: String,
      required: true
    },
    state: {
      type: String,
      required: true
    },
    zipCode: {
      type: String,
      required: true
    },
    country: {
      type: String,
      required: true,
      default: 'US'
    },
    instructions: String
  },
  billingAddress: {
    name: String,
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String,
    sameAsShipping: {
      type: Boolean,
      default: true
    }
  },
  paymentInfo: {
    method: {
      type: String,
      enum: ['credit_card', 'paypal', 'stripe', 'bank_transfer'],
      required: true
    },
    transactionId: String,
    paymentStatus: {
      type: String,
      enum: ['pending', 'completed', 'failed', 'refunded'],
      default: 'pending'
    },
    paidAt: Date,
    paymentDetails: {
      type: Map,
      of: String
    }
  },
  status: {
    type: String,
    enum: [
      'pending',
      'confirmed',
      'processing',
      'printing',
      'quality_check',
      'packaging',
      'shipped',
      'delivered',
      'cancelled',
      'refunded'
    ],
    default: 'pending'
  },
  fulfillment: {
    estimatedDelivery: Date,
    actualDelivery: Date,
    trackingNumber: String,
    carrier: String,
    shippingMethod: {
      type: String,
      enum: ['standard', 'express', 'overnight', 'pickup'],
      default: 'standard'
    },
    isRushOrder: {
      type: Boolean,
      default: false
    },
    printingNotes: String,
    qualityCheckNotes: String
  },
  communication: {
    orderConfirmationSent: {
      type: Boolean,
      default: false
    },
    designApprovalRequired: {
      type: Boolean,
      default: false
    },
    designApproved: {
      type: Boolean,
      default: false
    },
    designApprovedAt: Date,
    statusUpdatesSent: [{
      status: String,
      sentAt: {
        type: Date,
        default: Date.now
      }
    }]
  },
  notes: [{
    message: String,
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    isInternal: {
      type: Boolean,
      default: false
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  refund: {
    isRefunded: {
      type: Boolean,
      default: false
    },
    refundAmount: Number,
    refundReason: String,
    refundedAt: Date,
    refundTransactionId: String
  },
  review: {
    rating: {
      type: Number,
      min: 1,
      max: 5
    },
    comment: String,
    reviewedAt: Date
  }
}, {
  timestamps: true
});

// Indexes for better performance
orderSchema.index({ user: 1, createdAt: -1 });
orderSchema.index({ orderNumber: 1 });
orderSchema.index({ status: 1, createdAt: -1 });
orderSchema.index({ 'paymentInfo.paymentStatus': 1 });
orderSchema.index({ 'fulfillment.estimatedDelivery': 1 });

// Generate order number before saving
orderSchema.pre('save', async function(next) {
  if (this.isNew && !this.orderNumber) {
    const date = new Date();
    const year = date.getFullYear().toString().slice(-2);
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    
    // Get the count of orders today
    const startOfDay = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const endOfDay = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);
    
    const todayOrderCount = await mongoose.models.Order.countDocuments({
      createdAt: { $gte: startOfDay, $lt: endOfDay }
    });
    
    const sequence = (todayOrderCount + 1).toString().padStart(3, '0');
    this.orderNumber = `ORD${year}${month}${day}${sequence}`;
  }
  next();
});

// Calculate totals before saving
orderSchema.pre('save', function(next) {
  // Calculate subtotal from items
  this.pricing.subtotal = this.items.reduce((sum, item) => sum + item.subtotal, 0);
  
  // Calculate total
  this.pricing.total = this.pricing.subtotal + 
                      this.pricing.tax + 
                      this.pricing.shipping + 
                      this.pricing.rushOrderFee - 
                      this.pricing.discount;
  
  next();
});

// Update status and send notifications
orderSchema.methods.updateStatus = function(newStatus, notes = '') {
  const oldStatus = this.status;
  this.status = newStatus;
  
  // Add status update to communication log
  this.communication.statusUpdatesSent.push({
    status: newStatus,
    sentAt: new Date()
  });
  
  // Add note if provided
  if (notes) {
    this.notes.push({
      message: `Status changed from ${oldStatus} to ${newStatus}. ${notes}`,
      isInternal: false,
      createdAt: new Date()
    });
  }
  
  return this.save();
};

// Get order with all populated data
orderSchema.methods.getFullOrder = function() {
  return this.populate([
    { path: 'user', select: 'name email phone' },
    { path: 'items.product', select: 'name category images' },
    { path: 'items.customization.templateId', select: 'name preview' },
    { path: 'notes.createdBy', select: 'name' }
  ]);
};

// Check if order can be cancelled
orderSchema.methods.canBeCancelled = function() {
  const cancellableStatuses = ['pending', 'confirmed', 'processing'];
  return cancellableStatuses.includes(this.status);
};

// Check if order can be refunded
orderSchema.methods.canBeRefunded = function() {
  const refundableStatuses = ['delivered', 'shipped'];
  return refundableStatuses.includes(this.status) && 
         this.paymentInfo.paymentStatus === 'completed' &&
         !this.refund.isRefunded;
};

// Virtual for order age in days
orderSchema.virtual('orderAge').get(function() {
  const now = new Date();
  const created = new Date(this.createdAt);
  return Math.floor((now - created) / (1000 * 60 * 60 * 24));
});

// Virtual for total items count
orderSchema.virtual('totalItems').get(function() {
  return this.items.reduce((sum, item) => sum + item.quantity, 0);
});

// Include virtuals in JSON output
orderSchema.set('toJSON', { virtuals: true });
orderSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Order', orderSchema);
