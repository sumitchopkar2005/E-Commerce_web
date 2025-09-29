const express = require('express');
const Template = require('../models/Template');
const { auth, optionalAuth } = require('../middleware/auth');
const validate = require('../middleware/validate');
const Joi = require('joi');

const router = express.Router();

// Validation schemas
const createTemplateSchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),
  description: Joi.string().max(500),
  category: Joi.string().valid('t-shirt', 'mug', 'poster', 'business-card', 'sticker', 'banner').required(),
  designData: Joi.object().required(),
  thumbnail: Joi.string().required(),
  tags: Joi.array().items(Joi.string()),
  isPremium: Joi.boolean(),
  isPublic: Joi.boolean()
});

const updateTemplateSchema = Joi.object({
  name: Joi.string().min(2).max(100),
  description: Joi.string().max(500),
  category: Joi.string().valid('t-shirt', 'mug', 'poster', 'business-card', 'sticker', 'banner'),
  designData: Joi.object(),
  thumbnail: Joi.string(),
  tags: Joi.array().items(Joi.string()),
  isPremium: Joi.boolean(),
  isPublic: Joi.boolean(),
  isActive: Joi.boolean()
});

// @route   GET /api/templates
// @desc    Get all templates with filtering
// @access  Public
router.get('/', async (req, res) => {
  try {
    const {
      category,
      isPremium,
      isPublic = 'true',
      search,
      sortBy = 'createdAt',
      sortOrder = 'desc',
      page = 1,
      limit = 20
    } = req.query;

    // Build query
    const query = { 
      isActive: true,
      isPublic: isPublic === 'true'
    };

    if (category) {
      query.category = category;
    }

    if (isPremium !== undefined) {
      query.isPremium = isPremium === 'true';
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
    }

    // Build sort object
    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    // Execute query with pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const templates = await Template.find(query)
      .sort(sort)
      .skip(skip)
      .limit(parseInt(limit))
      .populate('createdBy', 'name')
      .select('-designData'); // Exclude large design data from list

    // Get total count for pagination
    const total = await Template.countDocuments(query);

    res.json({
      success: true,
      data: {
        templates,
        pagination: {
          page: parseInt(page),
          pages: Math.ceil(total / parseInt(limit)),
          total,
          limit: parseInt(limit)
        }
      }
    });

  } catch (error) {
    console.error('Get templates error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/templates/categories
// @desc    Get templates grouped by category
// @access  Public
router.get('/categories', async (req, res) => {
  try {
    const categories = await Template.aggregate([
      { $match: { isActive: true, isPublic: true } },
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
          premiumCount: {
            $sum: { $cond: ['$isPremium', 1, 0] }
          },
          freeCount: {
            $sum: { $cond: ['$isPremium', 0, 1] }
          }
        }
      },
      { $sort: { count: -1 } }
    ]);

    res.json({
      success: true,
      data: { categories }
    });

  } catch (error) {
    console.error('Get template categories error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/templates/popular
// @desc    Get popular templates
// @access  Public
router.get('/popular', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 12;
    const category = req.query.category;

    const query = {
      isActive: true,
      isPublic: true
    };

    if (category) {
      query.category = category;
    }

    const templates = await Template.find(query)
      .sort({ usageCount: -1, createdAt: -1 })
      .limit(limit)
      .populate('createdBy', 'name')
      .select('-designData');

    res.json({
      success: true,
      data: { templates }
    });

  } catch (error) {
    console.error('Get popular templates error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/templates/my-templates
// @desc    Get user's templates
// @access  Private
router.get('/my-templates', auth, async (req, res) => {
  try {
    const {
      category,
      isPublic,
      sortBy = 'createdAt',
      sortOrder = 'desc',
      page = 1,
      limit = 20
    } = req.query;

    // Build query
    const query = { 
      createdBy: req.user.userId,
      isActive: true
    };

    if (category) {
      query.category = category;
    }

    if (isPublic !== undefined) {
      query.isPublic = isPublic === 'true';
    }

    // Build sort object
    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    // Execute query with pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const templates = await Template.find(query)
      .sort(sort)
      .skip(skip)
      .limit(parseInt(limit))
      .select('-designData'); // Exclude design data from list

    // Get total count for pagination
    const total = await Template.countDocuments(query);

    res.json({
      success: true,
      data: {
        templates,
        pagination: {
          page: parseInt(page),
          pages: Math.ceil(total / parseInt(limit)),
          total,
          limit: parseInt(limit)
        }
      }
    });

  } catch (error) {
    console.error('Get user templates error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/templates/:id
// @desc    Get single template by ID with full design data
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const template = await Template.findById(req.params.id)
      .populate('createdBy', 'name');

    if (!template) {
      return res.status(404).json({
        success: false,
        message: 'Template not found'
      });
    }

    // Check if template is public or user owns it
    const isOwner = req.user && template.createdBy._id.toString() === req.user.userId;
    if (!template.isPublic && !isOwner) {
      return res.status(403).json({
        success: false,
        message: 'Access denied to private template'
      });
    }

    res.json({
      success: true,
      data: { template }
    });

  } catch (error) {
    console.error('Get template error:', error);
    if (error.name === 'CastError') {
      return res.status(404).json({
        success: false,
        message: 'Template not found'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   POST /api/templates
// @desc    Create new template
// @access  Private
router.post('/', auth, validate(createTemplateSchema), async (req, res) => {
  try {
    const template = new Template({
      ...req.body,
      createdBy: req.user.userId
    });

    await template.save();
    await template.populate('createdBy', 'name');

    res.status(201).json({
      success: true,
      message: 'Template created successfully',
      data: { template }
    });

  } catch (error) {
    console.error('Create template error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   PUT /api/templates/:id
// @desc    Update template
// @access  Private
router.put('/:id', auth, validate(updateTemplateSchema), async (req, res) => {
  try {
    const template = await Template.findById(req.params.id);

    if (!template) {
      return res.status(404).json({
        success: false,
        message: 'Template not found'
      });
    }

    // Check if user owns the template
    if (template.createdBy.toString() !== req.user.userId) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    // Create new version if design data is being updated
    if (req.body.designData && JSON.stringify(req.body.designData) !== JSON.stringify(template.designData)) {
      template.versions.push({
        version: template.versions.length + 1,
        designData: template.designData,
        thumbnail: template.thumbnail,
        createdAt: template.updatedAt
      });
    }

    // Update template fields
    Object.keys(req.body).forEach(key => {
      if (req.body[key] !== undefined) {
        template[key] = req.body[key];
      }
    });

    await template.save();
    await template.populate('createdBy', 'name');

    res.json({
      success: true,
      message: 'Template updated successfully',
      data: { template }
    });

  } catch (error) {
    console.error('Update template error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   DELETE /api/templates/:id
// @desc    Delete template (soft delete)
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const template = await Template.findById(req.params.id);

    if (!template) {
      return res.status(404).json({
        success: false,
        message: 'Template not found'
      });
    }

    // Check if user owns the template
    if (template.createdBy.toString() !== req.user.userId) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    // Soft delete
    template.isActive = false;
    await template.save();

    res.json({
      success: true,
      message: 'Template deleted successfully'
    });

  } catch (error) {
    console.error('Delete template error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   POST /api/templates/:id/clone
// @desc    Clone template
// @access  Private
router.post('/:id/clone', auth, async (req, res) => {
  try {
    const originalTemplate = await Template.findById(req.params.id);

    if (!originalTemplate) {
      return res.status(404).json({
        success: false,
        message: 'Template not found'
      });
    }

    // Check if template is accessible
    const isOwner = originalTemplate.createdBy.toString() === req.user.userId;
    if (!originalTemplate.isPublic && !isOwner) {
      return res.status(403).json({
        success: false,
        message: 'Access denied to private template'
      });
    }

    // Create clone
    const clonedTemplate = new Template({
      name: `${originalTemplate.name} (Copy)`,
      description: originalTemplate.description,
      category: originalTemplate.category,
      designData: originalTemplate.designData,
      thumbnail: originalTemplate.thumbnail,
      tags: originalTemplate.tags,
      isPremium: false, // Clones are always free
      isPublic: false, // Clones are private by default
      createdBy: req.user.userId
    });

    await clonedTemplate.save();
    await clonedTemplate.populate('createdBy', 'name');

    // Increment usage count of original template
    originalTemplate.usageCount += 1;
    await originalTemplate.save();

    res.status(201).json({
      success: true,
      message: 'Template cloned successfully',
      data: { template: clonedTemplate }
    });

  } catch (error) {
    console.error('Clone template error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   POST /api/templates/:id/use
// @desc    Increment template usage count
// @access  Public
router.post('/:id/use', async (req, res) => {
  try {
    const template = await Template.findById(req.params.id);

    if (!template) {
      return res.status(404).json({
        success: false,
        message: 'Template not found'
      });
    }

    template.usageCount += 1;
    await template.save();

    res.json({
      success: true,
      message: 'Usage count updated'
    });

  } catch (error) {
    console.error('Update usage count error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

module.exports = router;