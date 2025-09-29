const express = require('express');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const { auth } = require('../middleware/auth');
const validate = require('../middleware/validate');
const Joi = require('joi');

const router = express.Router();

// Validation schemas
const addItemSchema = Joi.object({
  productId: Joi.string().required(),
  quantity: Joi.number().min(1).required(),
  customization: Joi.object({
    designData: Joi.object(),
    selectedOptions: Joi.object(),
    personalizations: Joi.object()
  }),
  price: Joi.number().min(0).required()
});

const updateItemSchema = Joi.object({
  quantity: Joi.number().min(1),
  customization: Joi.object({
    designData: Joi.object(),
    selectedOptions: Joi.object(),
    personalizations: Joi.object()
  }),
  price: Joi.number().min(0)
});

const applyPromoSchema = Joi.object({
  promoCode: Joi.string().required()
});

// @route   GET /api/cart
// @desc    Get user's cart
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    let cart = await Cart.findOne({ user: req.user.userId })
      .populate('items.product', 'name images basePrice category specifications');

    if (!cart) {
      cart = new Cart({ user: req.user.userId });
      await cart.save();
    }

    res.json({
      success: true,
      data: { cart }
    });

  } catch (error) {
    console.error('Get cart error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   POST /api/cart/items
// @desc    Add item to cart
// @access  Private
router.post('/items', auth, validate(addItemSchema), async (req, res) => {
  try {
    const { productId, quantity, customization, price } = req.body;

    // Verify product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    if (product.status !== 'active') {
      return res.status(400).json({
        success: false,
        message: 'Product is not available'
      });
    }

    // Get or create cart
    let cart = await Cart.findOne({ user: req.user.userId });
    if (!cart) {
      cart = new Cart({ user: req.user.userId });
    }

    // Check if item with same customization already exists
    const existingItemIndex = cart.items.findIndex(item => 
      item.product.toString() === productId &&
      JSON.stringify(item.customization) === JSON.stringify(customization)
    );

    if (existingItemIndex > -1) {
      // Update existing item quantity
      cart.items[existingItemIndex].quantity += quantity;
      cart.items[existingItemIndex].price = price; // Update price in case it changed
    } else {
      // Add new item
      cart.items.push({
        product: productId,
        quantity,
        customization,
        price
      });
    }

    await cart.save();
    await cart.populate('items.product', 'name images basePrice category specifications');

    res.json({
      success: true,
      message: 'Item added to cart',
      data: { cart }
    });

  } catch (error) {
    console.error('Add to cart error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   PUT /api/cart/items/:itemId
// @desc    Update cart item
// @access  Private
router.put('/items/:itemId', auth, validate(updateItemSchema), async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.userId });
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found'
      });
    }

    const item = cart.items.id(req.params.itemId);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found in cart'
      });
    }

    // Update item fields
    Object.keys(req.body).forEach(key => {
      if (req.body[key] !== undefined) {
        item[key] = req.body[key];
      }
    });

    await cart.save();
    await cart.populate('items.product', 'name images basePrice category specifications');

    res.json({
      success: true,
      message: 'Cart item updated',
      data: { cart }
    });

  } catch (error) {
    console.error('Update cart item error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   DELETE /api/cart/items/:itemId
// @desc    Remove item from cart
// @access  Private
router.delete('/items/:itemId', auth, async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.userId });
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found'
      });
    }

    const item = cart.items.id(req.params.itemId);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found in cart'
      });
    }

    cart.items.pull(req.params.itemId);
    await cart.save();
    await cart.populate('items.product', 'name images basePrice category specifications');

    res.json({
      success: true,
      message: 'Item removed from cart',
      data: { cart }
    });

  } catch (error) {
    console.error('Remove cart item error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   DELETE /api/cart
// @desc    Clear cart
// @access  Private
router.delete('/', auth, async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.userId });
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found'
      });
    }

    cart.items = [];
    cart.promoCode = null;
    cart.discount = 0;
    await cart.save();

    res.json({
      success: true,
      message: 'Cart cleared',
      data: { cart }
    });

  } catch (error) {
    console.error('Clear cart error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   POST /api/cart/promo
// @desc    Apply promo code
// @access  Private
router.post('/promo', auth, validate(applyPromoSchema), async (req, res) => {
  try {
    const { promoCode } = req.body;

    const cart = await Cart.findOne({ user: req.user.userId });
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found'
      });
    }

    if (cart.items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Cart is empty'
      });
    }

    // Simple promo code validation (you can expand this)
    const validPromoCodes = {
      'SAVE10': { discount: 10, type: 'percentage' },
      'SAVE20': { discount: 20, type: 'percentage' },
      'FIRST50': { discount: 50, type: 'fixed' },
      'WELCOME': { discount: 15, type: 'percentage' }
    };

    const promo = validPromoCodes[promoCode.toUpperCase()];
    if (!promo) {
      return res.status(400).json({
        success: false,
        message: 'Invalid promo code'
      });
    }

    // Calculate discount
    const subtotal = cart.subtotal;
    let discountAmount = 0;

    if (promo.type === 'percentage') {
      discountAmount = (subtotal * promo.discount) / 100;
    } else {
      discountAmount = Math.min(promo.discount, subtotal);
    }

    cart.promoCode = promoCode.toUpperCase();
    cart.discount = discountAmount;
    await cart.save();
    await cart.populate('items.product', 'name images basePrice category specifications');

    res.json({
      success: true,
      message: 'Promo code applied successfully',
      data: { 
        cart,
        discount: {
          code: promoCode.toUpperCase(),
          amount: discountAmount,
          type: promo.type,
          value: promo.discount
        }
      }
    });

  } catch (error) {
    console.error('Apply promo code error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   DELETE /api/cart/promo
// @desc    Remove promo code
// @access  Private
router.delete('/promo', auth, async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.userId });
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found'
      });
    }

    cart.promoCode = null;
    cart.discount = 0;
    await cart.save();
    await cart.populate('items.product', 'name images basePrice category specifications');

    res.json({
      success: true,
      message: 'Promo code removed',
      data: { cart }
    });

  } catch (error) {
    console.error('Remove promo code error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   POST /api/cart/shipping
// @desc    Calculate shipping estimate
// @access  Private
router.post('/shipping', auth, async (req, res) => {
  try {
    const shippingSchema = Joi.object({
      address: Joi.object({
        street: Joi.string().required(),
        city: Joi.string().required(),
        state: Joi.string().required(),
        zipCode: Joi.string().required(),
        country: Joi.string().required()
      }).required(),
      method: Joi.string().valid('standard', 'express', 'overnight').default('standard')
    });

    const { error } = shippingSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: error.details[0].message
      });
    }

    const { address, method } = req.body;

    const cart = await Cart.findOne({ user: req.user.userId });
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Cart is empty'
      });
    }

    // Simple shipping calculation (you can integrate with shipping APIs)
    const shippingRates = {
      standard: { rate: 9.99, days: '5-7' },
      express: { rate: 19.99, days: '2-3' },
      overnight: { rate: 39.99, days: '1' }
    };

    const shipping = shippingRates[method];
    
    // Free shipping for orders over $100
    const subtotal = cart.subtotal;
    const shippingCost = subtotal > 100 ? 0 : shipping.rate;

    cart.shippingMethod = method;
    cart.shippingCost = shippingCost;
    cart.shippingAddress = address;
    await cart.save();

    res.json({
      success: true,
      message: 'Shipping calculated',
      data: {
        shipping: {
          method,
          cost: shippingCost,
          estimatedDays: shipping.days,
          freeShippingThreshold: 100,
          qualifiesForFreeShipping: subtotal > 100
        },
        cart
      }
    });

  } catch (error) {
    console.error('Calculate shipping error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/cart/summary
// @desc    Get cart summary with totals
// @access  Private
router.get('/summary', auth, async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.userId })
      .populate('items.product', 'name images basePrice category specifications');

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found'
      });
    }

    const summary = {
      itemCount: cart.itemCount,
      subtotal: cart.subtotal,
      discount: cart.discount,
      shippingCost: cart.shippingCost,
      tax: cart.tax,
      total: cart.total,
      promoCode: cart.promoCode,
      shippingMethod: cart.shippingMethod
    };

    res.json({
      success: true,
      data: { summary }
    });

  } catch (error) {
    console.error('Get cart summary error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

module.exports = router;