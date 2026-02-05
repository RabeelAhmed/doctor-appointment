const express = require('express');
const { sendMessage, getMessages } = require('../controllers/chatController');
const { authenticate } = require('../middleware/verifyToken');

const router = express.Router();

router.post('/send', authenticate, sendMessage);
router.get('/:appointmentId', authenticate, getMessages);

module.exports = router;
