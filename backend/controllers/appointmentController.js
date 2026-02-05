const Appointment = require('../models/AppointmentSchema');
const Doctor = require('../models/DoctorSchema');
const User = require('../models/UserSchema');
const Notification = require('../models/NotificationSchema');

const getAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find();

    res.status(200).json({
        success: true,
        message: 'Appointments found',
        data: appointments,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

const createAppointment = async (req, res) => {
    try {
        const payload = { ...req.body, user: req.userId }; 
        
        const doctor = await Doctor.findById(req.body.doctor);
        if(!doctor) {
             return res.status(404).json({ success: false, message: 'Doctor not found' });
        }

        const appointment = new Appointment(payload);
        const savedAppointment = await appointment.save();

        await Doctor.findByIdAndUpdate(req.body.doctor, {
            $push: { appointments: savedAppointment._id }
        })
        await User.findByIdAndUpdate(req.userId, {
            $push: { appointments: savedAppointment._id }
        })

        // Persist notification to doctor
        const newNotification = new Notification({
          recipient: doctor.userId,
          type: 'NEW_APPOINTMENT',
          message: `New appointment booked by ${req.body.userName || 'a patient'}`,
          data: { appointmentId: savedAppointment._id }
        });
        await newNotification.save();

        // Real-time notification to doctor
        const io = req.app.get('io');
        const socketUsers = req.app.get('socketUsers');
        const doctorSocketId = socketUsers[doctor.userId]; // DoctorSchema has userId

        if (doctorSocketId) {
          io.to(doctorSocketId).emit('notification', newNotification);
        }

        res.status(200).json({ success: true, message: 'Appointment successfully created', data: savedAppointment });
    } catch (error) {
         console.log(error);
         res.status(500).json({ success: false, message: 'Error creating appointment' });
    }
}

const updateAppointmentStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    const appointment = await Appointment.findByIdAndUpdate(id, { status }, { new: true }).populate('user');
    
    if(!appointment) {
        return res.status(404).json({ success: false, message: 'Appointment not found' });
    }

    // Persist notification to patient
    const newNotification = new Notification({
      recipient: appointment.user._id,
      type: 'APPOINTMENT_STATUS_UPDATE',
      message: `Your appointment status has been updated to ${status}`,
      data: { appointmentId: appointment._id }
    });
    await newNotification.save();

    // Real-time notification to patient
    const io = req.app.get('io');
    const socketUsers = req.app.get('socketUsers');
    const patientSocketId = socketUsers[appointment.user._id];

    if (patientSocketId) {
      io.to(patientSocketId).emit('notification', newNotification);
    }

    res.status(200).json({ success: true, message: 'Appointment updated', data: appointment });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to update' });
  }
};


const updatePaymentStatus = async (req, res) => {
  const { id } = req.params;
  const { isPaid } = req.body;

  try {
    const appointment = await Appointment.findByIdAndUpdate(id, { isPaid }, { new: true }).populate('user');
    
    if(!appointment) {
        return res.status(404).json({ success: false, message: 'Appointment not found' });
    }

    // Persist notification to patient
    if (isPaid) {
        const newNotification = new Notification({
            recipient: appointment.user._id,
            type: 'PAYMENT_UPDATE',
            message: `Your payment for the appointment has been confirmed.`,
            data: { appointmentId: appointment._id }
        });
        await newNotification.save();

        // Real-time notification to patient
        const io = req.app.get('io');
        const socketUsers = req.app.get('socketUsers');
        const patientSocketId = socketUsers[appointment.user._id];

        if (patientSocketId) {
            io.to(patientSocketId).emit('notification', newNotification);
        }
    }

    res.status(200).json({ success: true, message: 'Payment status updated', data: appointment });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to update' });
  }
};


module.exports = { getAppointments, createAppointment, updateAppointmentStatus, updatePaymentStatus };
