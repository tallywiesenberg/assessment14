const jwt = require('jsonwebtoken');
const { secretKey } = require('../config/config');

const requireAuth = (req, res, next) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7, header.length) : null;
  if (!token) {
    return res.status(401).json({ message: 'Unauthorized: No token provided' });
  }
  try {
    const decoded = jwt.verify(token, secretKey);
    req.user = decoded.user;
    return next();
  } catch (err) {
    return res.status(401).json({ message: 'Unauthorized: Invalid auth token' });
  }
}

const requireAdmin = (req, res, next) => {
  if (!req.user || req.user.isAdmin !== true) {
    return res.status(403).json({ message: 'Forbidden: Admins only' });
  } 
    return next();
}

module.exports = { requireAuth, requireAdmin };