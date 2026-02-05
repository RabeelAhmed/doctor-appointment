const jwt = require('jsonwebtoken');
const User = require('../models/UserSchema');

const authenticate = async (req, res, next) => {
  const authToken = req.headers.authorization;

  if (!authToken || !authToken.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, message: 'No token, authorization denied' });
  }

  try {
    const token = authToken.split(' ')[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.userId = decoded.id;
    req.role = decoded.role;

    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Token is expired' });
    }

    return res.status(401).json({ success: false, message: 'Invalid token' });
  }
};

const restrict = (roles) => async (req, res, next) => {
  const userId = req.userId;

  let user;

  const patient = await User.findById(userId);

  if(patient) {
      user = patient;
  }
  // If we had separate collections for auth credentials, we would search them. 
  // But strictly speaking, if 'User' collection holds all auths, we just need User.findById.

  if (!user || !roles.includes(user.role)) {
    return res.status(401).json({ success: false, message: "You're not authorized" });
  }

  next();
};

module.exports = { authenticate, restrict };
