const Message = require('../models/MessageSchema');
const Appointment = require('../models/AppointmentSchema');
const User = require('../models/UserSchema');
const Doctor = require('../models/DoctorSchema');

const sendMessage = async (req, res) => {
  const { appointmentId, receiverId, content, senderType } = req.body;
  const senderId = req.userId; // From verifyToken middleware

  try {
    // 1. Verify Appointment exists
    const appointment = await Appointment.findById(appointmentId);
    if (!appointment) {
      return res.status(404).json({ success: false, message: 'Appointment not found' });
    }

    // 2. Security Check: Ensure sender is part of this appointment
    const isPatient = appointment.user.toString() === senderId;
    
    let isDoctor = false;
    // Check if the sender is the doctor associated with the appointment
    // The appointment.doctor field is a reference to the Doctor model (not User)
    // But senderId is from the User model (via token)
    // We need to find the Doctor document associated with this senderId
    const doctorObj = await Doctor.findOne({ userId: senderId });
    if(doctorObj) {
        isDoctor = appointment.doctor.toString() === doctorObj._id.toString();
    }

    if (!isPatient && !isDoctor) {
      return res.status(403).json({ success: false, message: 'You are not authorized to chat for this appointment' });
    }

    // 3. Condition Check: Appointment must be Approved
    if (appointment.status !== 'approved') {
        return res.status(400).json({ success: false, message: 'Chat is only available for approved appointments' });
    }

    // 4. Condition Check: Chat locks after appointment date
    const appointmentDate = new Date(appointment.appointmentDate);
    const now = new Date();
    // Normalize to comparable dates/times if needed, but simple comparison works for "after"
    // Assuming locking happens at the END of the appointment day or strictly after the time?
    // Let's implement strict date check: if now > appointmentDate (assuming appointmentDate has time)
    // If appointmentDate is only Date (00:00:00), we might want to allow chat until end of that day.
    
    // Let's assume we allow chat until end of the appointment day (23:59:59)
    const expiryDate = new Date(appointmentDate);
    expiryDate.setHours(23, 59, 59, 999);

    if (now > expiryDate) {
        return res.status(400).json({ success: false, message: 'Chat is locked. Appointment time has passed.' });
    }

    // 5. Create Message
    const newMessage = new Message({
      appointment: appointmentId,
      sender: senderId,
      senderType,
      receiver: receiverId,
      content,
    });

    await newMessage.save();

    // 6. Determine the actual User ID of the recipient for notifications
    // receiverId is passed from frontend. 
    // If sender is Patient, receiverId is the Doctor ID.
    // If sender is Doctor, receiverId is the Patient's User ID.
    let recipientUserId = receiverId;
    if (senderType === 'Patient') {
      const doctor = await Doctor.findById(receiverId);
      if (doctor) {
        recipientUserId = doctor.userId.toString();
      }
    }

    // 7. Create Notification for the receiver (if not self)
    if (recipientUserId.toString() !== senderId.toString()) {
      const Notification = require('../models/NotificationSchema');
      const senderObj = await User.findById(senderId);
      const senderName = senderObj ? senderObj.name : "Someone";
      
      const newNotification = new Notification({
        recipient: recipientUserId,
        type: 'CHAT_MESSAGE',
        message: `New message from ${senderName}`,
        data: { appointmentId, messageId: newMessage._id }
      });
      await newNotification.save();

      // 8. Socket Emission (Real-time message and notification)
      const io = req.app.get('io');
      const socketUsers = req.app.get('socketUsers');
      
      // Send to recipient
      const receiverSocketId = socketUsers[recipientUserId];
      if (receiverSocketId) {
        io.to(receiverSocketId).emit('receiveMessage', newMessage);
        io.to(receiverSocketId).emit('notification', newNotification);
      }
    }

    res.status(200).json({ success: true, message: 'Message sent', data: newMessage });

  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Failed to send message' });
  }
};

const getMessages = async (req, res) => {
  const { appointmentId } = req.params;

  try {
    const messages = await Message.find({ appointment: appointmentId }).sort({ createdAt: 1 });
    res.status(200).json({ success: true, message: 'Messages fetched', data: messages });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch messages' });
  }
};

module.exports = { sendMessage, getMessages };
