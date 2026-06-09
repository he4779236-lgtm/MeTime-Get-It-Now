// backend/middleware/auth.js

const jwt = require('jsonwebtoken');
const User = require('../models/User');

// 🔐 تحقق من تسجيل الدخول
const auth = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');

    if (!token) {
      return res.status(401).json({ msg: 'No token, access denied' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id).select('-password');

    if (!user) {
      return res.status(401).json({ msg: 'User not found' });
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ msg: 'Invalid token' });
  }
};

// 🛑 تحقق من الأدمن
const adminAuth = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ msg: 'Admin only' });
  }
  next();
};

module.exports = { auth, adminAuth };