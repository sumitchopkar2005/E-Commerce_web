const mongoose = require('mongoose');

const cartSchema = new mongoose.Schema({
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
      min: 1,
      default: 1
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
      specialInstructions: String,
      designName: String, // User-defined name for the design
      lastModified: {
        type: Date,
        default: Date.now
      }
    },
    specifications: {
      size: String,
      material: String,
      finish: String,
      color: String,
      printingOptions: [String]
    },
    addedAt: {
      type: Date,
      default: Date.now
    },
    subtotal: {
      type: Number,
      required: true
    }
  }],
  totals: {
    subtotal: {
      type: Number,
      default: 0
    },
    estimatedTax: {
      type: Number,
      default: 0
    },
    estimatedShipping: {
      type: Number,
      default: 0
    },
    estimatedTotal: {
      type: Number,
      default: 0
    }
  },
  shippingEstimate: {
    address: {
      zipCode: String,
      city: String,
      state: String,
      country: {
        type: String,
        default: 'US'
      }
    },
    methods: [{
      name: String,
      price: Number,
      estimatedDays: String,
      description: String
    }],
    selectedMethod: String,
    lastUpdated: Date
  },
  promoCode: {
    code: String,
    discount: Number,
    discountType: {
      type: String,
      enum: ['percentage', 'fixed'],
      default: 'percentage'
    },
    appliedAt: Date
  },
  session: {
    sessionId: String, // For guest users
    ipAddress: String,
    userAgent: String
  },
  status: {
    type: String,
    enum: ['active', 'abandoned', 'converted', 'expired'],
    default: 'active'
  },
  expiresAt: {
    type: Date,
    default: function() {
      // Cart expires after 30 days of inactivity
      return new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
    }
  },
  lastActivity: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Indexes for better performance
cartSchema.index({ user: 1, status: 1 });
cartSchema.index({ 'session.sessionId': 1 });
cartSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 }); // Auto-delete expired carts
cartSchema.index({ lastActivity: -1 });

// Calculate totals before saving
cartSchema.pre('save', function(next) {
  // Calculate subtotal from items
  this.totals.subtotal = this.items.reduce((sum, item) => sum + item.subtotal, 0);
  
  // Apply promo code discount
  let discount = 0;
  if (this.promoCode && this.promoCode.code) {
    if (this.promoCode.discountType === 'percentage') {
      discount = (this.totals.subtotal * this.promoCode.discount) / 100;
    } else {
      discount = this.promoCode.discount;
    }
  }
  
  // Calculate estimated total
  this.totals.estimatedTotal = this.totals.subtotal + 
                               this.totals.estimatedTax + 
                               this.totals.estimatedShipping - 
                               discount;
  
  // Update last activity
  this.lastActivity = new Date();
  
  // Extend expiration date
  this.expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
  
  next();
});

// Add item to cart
cartSchema.methods.addItem = function(itemData) {
  const existingItemIndex = this.items.findIndex(item => {
    if (item.product.toString() !== itemData.product.toString()) {
      return false;
    }
    
    // If both items are customized, they're considered different
    if (item.customization.isCustomized || itemData.customization?.isCustomized) {
      return false;
    }
    
    // Check if specifications match
    const specsMatch = JSON.stringify(item.specifications) === JSON.stringify(itemData.specifications || {});
    return specsMatch;
  });
  
  if (existingItemIndex > -1) {
    // Update existing item
    this.items[existingItemIndex].quantity += itemData.quantity || 1;
    this.items[existingItemIndex].subtotal = this.items[existingItemIndex].price * this.items[existingItemIndex].quantity;
  } else {
    // Add new item
    const newItem = {
      ...itemData,
      subtotal: itemData.price * (itemData.quantity || 1),
      addedAt: new Date()
    };
    this.items.push(newItem);
  }
  
  return this.save();
};

// Update item quantity
cartSchema.methods.updateItemQuantity = function(itemId, quantity) {
  const item = this.items.id(itemId);
  if (!item) {
    throw new Error('Item not found in cart');
  }
  
  if (quantity <= 0) {
    this.items.pull(itemId);
  } else {
    item.quantity = quantity;
    item.subtotal = item.price * quantity;
  }
  
  return this.save();
};

// Remove item from cart
cartSchema.methods.removeItem = function(itemId) {
  this.items.pull(itemId);
  return this.save();
};

// Clear all items
cartSchema.methods.clearCart = function() {
  this.items = [];
  return this.save();
};

// Apply promo code
cartSchema.methods.applyPromoCode = function(code, discount, discountType = 'percentage') {
  this.promoCode = {
    code,
    discount,
    discountType,
    appliedAt: new Date()
  };
  return this.save();
};

// Remove promo code
cartSchema.methods.removePromoCode = function() {
  this.promoCode = undefined;
  return this.save();
};

// Update shipping estimate
cartSchema.methods.updateShippingEstimate = function(address, methods, selectedMethod) {
  this.shippingEstimate = {
    address,
    methods,
    selectedMethod,
    lastUpdated: new Date()
  };
  
  // Update estimated shipping cost
  const selectedShipping = methods.find(method => method.name === selectedMethod);
  this.totals.estimatedShipping = selectedShipping ? selectedShipping.price : 0;
  
  return this.save();
};

// Get cart with populated product data
cartSchema.methods.getFullCart = function() {
  return this.populate([
    { 
      path: 'items.product', 
      select: 'name price images category specifications inventory' 
    },
    { 
      path: 'items.customization.templateId', 
      select: 'name preview' 
    }
  ]);
};

// Check if cart is empty
cartSchema.methods.isEmpty = function() {
  return this.items.length === 0;
};

// Get total items count
cartSchema.methods.getTotalItemsCount = function() {
  return this.items.reduce((sum, item) => sum + item.quantity, 0);
};

// Mark cart as abandoned (for analytics)
cartSchema.methods.markAsAbandoned = function() {
  if (this.status === 'active' && !this.isEmpty()) {
    this.status = 'abandoned';
    return this.save();
  }
};

// Convert cart to order format
cartSchema.methods.toOrderFormat = function() {
  return {
    items: this.items.map(item => ({
      product: item.product,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      customization: item.customization,
      specifications: item.specifications,
      subtotal: item.subtotal
    })),
    pricing: {
      subtotal: this.totals.subtotal,
      estimatedTax: this.totals.estimatedTax,
      estimatedShipping: this.totals.estimatedShipping
    },
    promoCode: this.promoCode
  };
};

// Virtual for total unique items
cartSchema.virtual('uniqueItemsCount').get(function() {
  return this.items.length;
});

// Virtual for cart value (subtotal)
cartSchema.virtual('cartValue').get(function() {
  return this.totals.subtotal;
});

// Include virtuals in JSON output
cartSchema.set('toJSON', { virtuals: true });
cartSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Cart', cartSchema);
