const express = require('express');
const { getNotifications, markAsRead } = require('../controllers/notificationController');
const { authenticate } = require('../middleware/verifyToken');

const router = express.Router();

router.get('/', authenticate, getNotifications);
router.put('/mark-read', authenticate, markAsRead);

module.exports = router;
