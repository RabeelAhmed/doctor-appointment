const Doctor = require('../models/DoctorSchema');
const Appointment = require('../models/AppointmentSchema');

const updateDoctor = async (req, res) => {
  const id = req.params.id;

  try {
    const updatedDoctor = await Doctor.findByIdAndUpdate(
      id,
      { $set: req.body },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: 'Successfully updated',
      data: updatedDoctor,
    });
  } catch (err) {
    console.log("Update Doctor Error:", err);
    res.status(500).json({ success: false, message: 'Failed to update' });
  }
};

const deleteDoctor = async (req, res) => {
  const id = req.params.id;

  try {
    await Doctor.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: 'Successfully deleted',
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to delete' });
  }
};

const getSingleDoctor = async (req, res) => {
  const id = req.params.id;

  try {
    const doctor = await Doctor.findById(id).populate('reviews').select('-password');

    if (!doctor) {
        return res.status(404).json({ success: false, message: 'No Doctor found' });
    }

    res.status(200).json({
      success: true,
      message: 'Doctor found',
      data: doctor,
    });
  } catch (err) {
    console.log(err);
    res.status(404).json({ success: false, message: 'No Doctor found' });
  }
};

const getAllDoctors = async (req, res) => {
  try {
    const { query } = req.query;
    let doctors;

    if (query) {
      doctors = await Doctor.find({
        $or: [
          { name: { $regex: query, $options: 'i' } },
          { specialization: { $regex: query, $options: 'i' } },
          { hospital: { $regex: query, $options: 'i' } },
          { bio: { $regex: query, $options: 'i' } },
        ],
      }).select('-password');
    } else {
        // Simple getAll
       doctors = await Doctor.find({}).select('-password');
    }

    res.status(200).json({
      success: true,
      message: 'Doctors found',
      data: doctors,
    });
  } catch (err) {
    res.status(404).json({ success: false, message: 'Not found' });
  }
};

const getDoctorProfile = async (req, res) => {
    const userId = req.userId;

    try {
      // The req.userId comes from the User collection (auth).
      // But the Doctor info is in the Doctor collection, linked by userId.
      // Wait, need to check if the doctor actually exists in Doctor collection using userId.
      
      const doctor = await Doctor.findOne({userId: userId}).populate({
        path: 'appointments',
        populate: { path: 'user', select: 'name photo gender' }
      });

      if (!doctor) {
        return res.status(404).json({ success: false, message: 'Doctor not found' });
      }

      // We probably also want the user info (name, email, photo)
      // Since doctor schema has userId ref User.
      // But my previous Doctor model had 'photo' inside it? 
      // Let's re-read the DoctorSchema created earlier.
      // "userId: { type: ObjectId, ref: 'User' }"
      // "photo: { type: String }"
      // So some info is duplicated or split.
      
      // Let's just return the doctor document for now.
      res.status(200).json({
        success: true,
        message: 'Profile info is getting',
        data: doctor,
      });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Something went wrong, cannot get' });
    }
}

module.exports = { updateDoctor, deleteDoctor, getSingleDoctor, getAllDoctors, getDoctorProfile };
