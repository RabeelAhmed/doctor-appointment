const User = require('../models/UserSchema');
const Appointment = require('../models/AppointmentSchema');
const Doctor = require('../models/DoctorSchema');

const updateUser = async (req, res) => {
  const id = req.params.id;

  try {
    const updatedUser = await User.findByIdAndUpdate(
      id,
      { $set: req.body },
      { new: true }
    ).select('-password');

    res.status(200).json({
      success: true,
      message: 'Successfully updated',
      data: updatedUser,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to update' });
  }
};

const deleteUser = async (req, res) => {
  const id = req.params.id;

  try {
    await User.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: 'Successfully deleted',
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to delete' });
  }
};

const getSingleUser = async (req, res) => {
  const id = req.params.id;

  try {
    const user = await User.findById(id).select('-password');

    if (!user) {
        return res.status(404).json({ success: false, message: 'No user found' });
    }

    res.status(200).json({
      success: true,
      message: 'User found',
      data: user,
    });
  } catch (err) {
    res.status(404).json({ success: false, message: 'No user found' });
  }
};

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}).select('-password');

    res.status(200).json({
      success: true,
      message: 'Users found',
      data: users,
    });
  } catch (err) {
    res.status(404).json({ success: false, message: 'Not found' });
  }
};

const getUserProfile = async (req, res) => {
  const userId = req.userId;

  try {
    const user = await User.findById(userId).populate('appointments');

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const { password, ...rest } = user._doc;

    res.status(200).json({
      success: true,
      message: 'Profile info is getting',
      data: { ...rest },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Something went wrong, cannot get' });
  }
};

const getMyAppointments = async (req, res) => {
    try {
        // Retrieve appointments for the specific user and populate doctor details
        const appointments = await Appointment.find({ user: req.userId })
            .populate({
                path: 'doctor',
                select: '-password'
            })
            .sort({ appointmentDate: -1 }); // Sort by most recent first

        res.status(200).json({
            success: true, 
            message: 'Appointments retrieved successfully', 
            data: appointments
        });

    } catch (err) {
        console.error('Error fetching appointments:', err);
        res.status(500).json({ 
            success: false, 
            message: 'Something went wrong, cannot get appointments' 
        });
    }
}

module.exports = { updateUser, deleteUser, getSingleUser, getAllUsers, getUserProfile, getMyAppointments };
