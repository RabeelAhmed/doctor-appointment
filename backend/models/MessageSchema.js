const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  appointment: {
    type: mongoose.Types.ObjectId,
    ref: 'Appointment',
    required: true,
  },
  sender: {
    type: mongoose.Types.ObjectId,
    required: true, // Can be User or Doctor ID
  },
  senderType: {
    type: String,
    enum: ['Patient', 'Doctor'],
    required: true
  },
  receiver: {
    type: mongoose.Types.ObjectId,
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  read: {
    type: Boolean,
    default: false
  },
}, { timestamps: true });

module.exports = mongoose.model('Message', messageSchema);
