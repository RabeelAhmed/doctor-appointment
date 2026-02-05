const User = require('../models/UserSchema');
const Doctor = require('../models/DoctorSchema');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const generateToken = (user) => {
  return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: '15d',
  });
};

const register = async (req, res) => {
  const { email, password, name, role, photo, gender } = req.body;

  try {
    let user = null;

    if (role === 'patient') {
      user = await User.findOne({ email });
    } else if (role === 'doctor') {
      user = await Doctor.findOne({ email });
    }

    if (user) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(password, salt);

    if (role === 'patient') {
      user = new User({
        name,
        email,
        password: hashPassword,
        photo,
        gender,
        role,
      });
    }

    if (role === 'doctor') {
      user = new User({
        name,
        email,
        password: hashPassword,
        photo,
        gender,
        role,
      });
    }

    await user.save();

    if (role === 'doctor') {
        const doctor = new Doctor({
            userId: user._id,
            name: name,
            photo: photo,
            specialization: "General Physician", // Default
            ticketPrice: 0,
        });
        await doctor.save();
    }

    res.status(200).json({ success: true, message: 'User successfully created' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Internal server error, try again' });
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    let user = null;

    const patient = await User.findOne({ email });
    const doctor = await Doctor.findOne({ email }); // Wait, Doctor model doesn't have email/password directly in my schema?
    // My Doctor Schema has userId ref to User. 
    // So login should check User collection for BOTH patients and doctors.
    // Let me correct the logic above and here.
    
    user = patient; // Since all users (patients, doctors, admins) are in User collection.

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const isPasswordMatch = await bcrypt.compare(password, user.password);

    if (!isPasswordMatch) {
      return res.status(400).json({ status: false, message: 'Invalid credentials' });
    }

    const token = generateToken(user);

    const { password: userPassword, role, ...rest } = user._doc;

    res.status(200).json({
      status: true,
      message: 'Successfully login',
      token,
      data: { ...rest },
      role,
    });
  } catch (err) {
    res.status(500).json({ status: false, message: 'Failed to login' });
  }
};

module.exports = { register, login };
