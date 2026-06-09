const express = require('express');
const router = express.Router();
const Message = require('../models/Message');
const { auth } = require('../middleware/auth');

// ✅ Send message
router.post('/', auth, async (req, res) => {
  try {
    const { receiverId, propertyId, message } = req.body;

    const newMessage = new Message({
      sender: req.user._id,
      receiver: receiverId,
      property: propertyId,
      message
    });

    await newMessage.save();
    res.status(201).json(newMessage);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
});

// ✅ Get messages
router.get('/', auth, async (req, res) => {
  try {
    const messages = await Message.find({
      $or: [
        { sender: req.user._id },
        { receiver: req.user._id }
      ]
    }).sort({ createdAt: -1 });

    res.json(messages);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
});

module.exports = router;