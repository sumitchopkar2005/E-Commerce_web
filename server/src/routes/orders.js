const express = require('express');
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const { auth } = require('../middleware/auth');
const validate = require('../middleware/validate');
const Joi = require('joi');

const router = express.Router();

// Validation schemas
const createOrderSchema = Joi.object({
  shippingAddress: Joi.object({
    street: Joi.string().required(),
    city: Joi.string().required(),
    state: Joi.string().required(),
    zipCode: Joi.string().required(),
    country: Joi.string().required()
  }).required(),
  billingAddress: Joi.object({
    street: Joi.string().required(),
    city: Joi.string().required(),
    state: Joi.string().required(),
    zipCode: Joi.string().required(),
    country: Joi.string().required()
  }),
  paymentMethod: Joi.string().valid('credit-card', 'paypal', 'stripe').required(),
  paymentDetails: Joi.object().required(),
  specialInstructions: Joi.string().max(500).allow('')
});

const updateOrderStatusSchema = Joi.object({
  status: Joi.string().valid('pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled').required(),
  trackingNumber: Joi.string().allow(''),
  notes: Joi.string().max(500).allow('')
});

// @route   GET /api/orders
// @desc    Get user's orders with pagination
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const {
      status,
      sortBy = 'createdAt',
      sortOrder = 'desc',
      page = 1,
      limit = 10
    } = req.query;

    // Build query
    const query = { user: req.user.userId };

    if (status) {
      query.status = status;
    }

    // Build sort object
    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    // Execute query with pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const orders = await Order.find(query)
      .sort(sort)
      .skip(skip)
      .limit(parseInt(limit))
      .populate('items.product', 'name images category');

    // Get total count for pagination
    const total = await Order.countDocuments(query);

    res.json({
      success: true,
      data: {
        orders,
        pagination: {
          page: parseInt(page),
          pages: Math.ceil(total / parseInt(limit)),
          total,
          limit: parseInt(limit)
        }
      }
    });

  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/orders/:id
// @desc    Get single order by ID
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('items.product', 'name images category specifications');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Check if user owns the order
    if (order.user.toString() !== req.user.userId) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    res.json({
      success: true,
      data: { order }
    });

  } catch (error) {
    console.error('Get order error:', error);
    if (error.name === 'CastError') {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   POST /api/orders
// @desc    Create new order from cart
// @access  Private
router.post('/', auth, validate(createOrderSchema), async (req, res) => {
  try {
    const { shippingAddress, billingAddress, paymentMethod, paymentDetails, specialInstructions } = req.body;

    // Get user's cart
    const cart = await Cart.findOne({ user: req.user.userId })
      .populate('items.product', 'name images basePrice category specifications');

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Cart is empty'
      });
    }

    // Verify all products are available
    for (const item of cart.items) {
      if (item.product.status !== 'active') {
        return res.status(400).json({
          success: false,
          message: `Product "${item.product.name}" is no longer available`
        });
      }
    }

    // Generate order number
    const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

    // Create order
    const order = new Order({
      orderNumber,
      user: req.user.userId,
      items: cart.items.map(item => ({
        product: item.product._id,
        quantity: item.quantity,
        price: item.price,
        customization: item.customization
      })),
      subtotal: cart.subtotal,
      discount: cart.discount,
      shippingCost: cart.shippingCost,
      tax: cart.tax,
      total: cart.total,
      shippingAddress,
      billingAddress: billingAddress || shippingAddress,
      paymentMethod,
      paymentDetails,
      specialInstructions,
      promoCode: cart.promoCode
    });

    await order.save();
    await order.populate('items.product', 'name images category specifications');

    // Clear the cart
    cart.items = [];
    cart.promoCode = null;
    cart.discount = 0;
    cart.shippingCost = 0;
    cart.shippingAddress = null;
    cart.shippingMethod = null;
    await cart.save();

    // Here you would typically integrate with payment processor
    // For now, we'll simulate successful payment
    setTimeout(async () => {
      try {
        order.status = 'confirmed';
        order.paymentStatus = 'paid';
        order.paymentDate = new Date();
        await order.save();
      } catch (error) {
        console.error('Error updating order status:', error);
      }
    }, 2000);

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      data: { 
        order,
        orderNumber: order.orderNumber
      }
    });

  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during order creation'
    });
  }
});

// @route   PUT /api/orders/:id/status
// @desc    Update order status (Admin only)
// @access  Private/Admin
router.put('/:id/status', auth, validate(updateOrderStatusSchema), async (req, res) => {
  try {
    const { status, trackingNumber, notes } = req.body;

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Update order status
    const statusUpdate = {
      status,
      updatedAt: new Date(),
      notes
    };

    if (trackingNumber) {
      statusUpdate.trackingNumber = trackingNumber;
    }

    order.status = status;
    if (trackingNumber) {
      order.trackingNumber = trackingNumber;
    }

    // Add to status history
    order.statusHistory.push(statusUpdate);

    // Update specific status dates
    switch (status) {
      case 'confirmed':
        order.confirmedDate = new Date();
        break;
      case 'shipped':
        order.shippedDate = new Date();
        if (trackingNumber) {
          order.trackingNumber = trackingNumber;
        }
        break;
      case 'delivered':
        order.deliveredDate = new Date();
        break;
      case 'cancelled':
        order.cancelledDate = new Date();
        break;
    }

    await order.save();
    await order.populate('items.product', 'name images category specifications');

    res.json({
      success: true,
      message: 'Order status updated successfully',
      data: { order }
    });

  } catch (error) {
    console.error('Update order status error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   POST /api/orders/:id/cancel
// @desc    Cancel order
// @access  Private
router.post('/:id/cancel', auth, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Check if user owns the order
    if (order.user.toString() !== req.user.userId) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    // Check if order can be cancelled
    if (['shipped', 'delivered', 'cancelled'].includes(order.status)) {
      return res.status(400).json({
        success: false,
        message: 'Order cannot be cancelled'
      });
    }

    const reasonSchema = Joi.object({
      reason: Joi.string().max(500).required()
    });

    const { error } = reasonSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: error.details[0].message
      });
    }

    const { reason } = req.body;

    // Update order
    order.status = 'cancelled';
    order.cancelledDate = new Date();
    order.cancellationReason = reason;

    // Add to status history
    order.statusHistory.push({
      status: 'cancelled',
      updatedAt: new Date(),
      notes: `Cancelled by customer: ${reason}`
    });

    await order.save();

    res.json({
      success: true,
      message: 'Order cancelled successfully',
      data: { order }
    });

  } catch (error) {
    console.error('Cancel order error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/orders/:id/tracking
// @desc    Get order tracking information
// @access  Private
router.get('/:id/tracking', auth, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Check if user owns the order
    if (order.user.toString() !== req.user.userId) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    const trackingInfo = {
      orderNumber: order.orderNumber,
      status: order.status,
      trackingNumber: order.trackingNumber,
      estimatedDelivery: order.estimatedDelivery,
      statusHistory: order.statusHistory.sort((a, b) => new Date(a.updatedAt) - new Date(b.updatedAt)),
      shippingAddress: order.shippingAddress
    };

    res.json({
      success: true,
      data: { tracking: trackingInfo }
    });

  } catch (error) {
    console.error('Get tracking error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/orders/stats/summary
// @desc    Get order statistics for user
// @access  Private
router.get('/stats/summary', auth, async (req, res) => {
  try {
    const stats = await Order.aggregate([
      { $match: { user: req.user.userId } },
      {
        $group: {
          _id: null,
          totalOrders: { $sum: 1 },
          totalSpent: { $sum: '$total' },
          avgOrderValue: { $avg: '$total' },
          statusCounts: {
            $push: '$status'
          }
        }
      }
    ]);

    const statusCounts = {};
    if (stats.length > 0) {
      stats[0].statusCounts.forEach(status => {
        statusCounts[status] = (statusCounts[status] || 0) + 1;
      });
    }

    const summary = stats.length > 0 ? {
      totalOrders: stats[0].totalOrders,
      totalSpent: Math.round(stats[0].totalSpent * 100) / 100,
      avgOrderValue: Math.round(stats[0].avgOrderValue * 100) / 100,
      statusCounts
    } : {
      totalOrders: 0,
      totalSpent: 0,
      avgOrderValue: 0,
      statusCounts: {}
    };

    res.json({
      success: true,
      data: { summary }
    });

  } catch (error) {
    console.error('Get order stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

module.exports = router;