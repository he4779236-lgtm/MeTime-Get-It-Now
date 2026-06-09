const express = require('express');
const router = express.Router();
const Property = require('../models/Property');
const User = require('../models/User');
const { auth } = require('../middleware/auth');

// ✅ Get all properties
router.get('/', async (req, res) => {
  try {
    const properties = await Property.find().populate('seller', 'name phone');
    res.json(properties);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
});

// ✅ Create property
router.post('/', auth, async (req, res) => {
  try {
    if (req.user.role !== 'seller') {
      return res.status(403).json({ msg: 'Only sellers can add properties' });
    }

    const property = new Property({
      ...req.body,
      seller: req.user._id
    });

    await property.save();
    res.status(201).json(property);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
});

// ✅ Toggle favorite
router.patch('/:id/favorite', auth, async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    const user = await User.findById(req.user._id);

    const exists = user.favorites.includes(property._id);

    if (exists) {
      user.favorites.pull(property._id);
    } else {
      user.favorites.push(property._id);
    }

    await user.save();
    res.json(user.favorites);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
});

module.exports = router;