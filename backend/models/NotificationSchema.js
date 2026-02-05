const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  recipient: {
    type: mongoose.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  type: {
    type: String,
    enum: ['NEW_APPOINTMENT', 'APPOINTMENT_STATUS_UPDATE', 'REVIEW_RECEIVED', 'CHAT_MESSAGE', 'PAYMENT_UPDATE'],
    required: true,
  },
  message: {
    type: String,
    required: true,
  },
  isRead: {
    type: Boolean,
    default: false,
  },
  data: {
    type: Object, // Stores related appointment/review ID
  }
}, { timestamps: true });

module.exports = mongoose.model('Notification', notificationSchema);
