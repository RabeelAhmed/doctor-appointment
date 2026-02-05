const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  specialization: {
    type: String,
    required: true,
  },
  qualifications: {
    type: Array,
  },
  experiences: {
    type: Array,
  },
  bio: {
    type: String,
    maxLength: 100,
  },
  about: {
    type: String,
  },
  reviews: [{ type: mongoose.Types.ObjectId, ref: 'Review' }],
  averageRating: {
    type: Number,
    default: 0,
  },
  totalRating: {
    type: Number,
    default: 0,
  },
  isApproved: {
    type: String,
    enum: ['pending', 'approved', 'cancelled'],
    default: 'pending',
  },
  appointments: [{ type: mongoose.Types.ObjectId, ref: 'Appointment' }],
  photo: { type: String },
  hospital: { type: String },
  ticketPrice: { type: Number },
  timeSlots: { type: Array },
}, { timestamps: true });

module.exports = mongoose.model('Doctor', doctorSchema);
