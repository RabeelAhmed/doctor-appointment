const express = require('express');
const { createAppointment, getAppointments, updateAppointmentStatus, updatePaymentStatus } = require('../controllers/appointmentController');
const { authenticate } = require('../middleware/verifyToken');

const router = express.Router();

router.post('/', authenticate, createAppointment);
router.get('/', authenticate, getAppointments);
router.put('/:id', authenticate, updateAppointmentStatus);
router.put('/:id/payment', authenticate, updatePaymentStatus);

module.exports = router;
