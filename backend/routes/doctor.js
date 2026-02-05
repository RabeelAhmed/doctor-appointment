const express = require('express');
const {
  updateDoctor,
  deleteDoctor,
  getAllDoctors,
  getSingleDoctor,
  getDoctorProfile,
} = require('../controllers/doctorController.js');
const { authenticate, restrict } = require('../middleware/verifyToken.js');

const router = express.Router();

// Specific routes MUST come before parameterized routes
router.get('/profile/me', authenticate, restrict(['doctor']), getDoctorProfile);
router.get('/:id', getSingleDoctor);
router.get('/', getAllDoctors);
router.put('/:id', authenticate, restrict(['doctor']), updateDoctor);
router.delete('/:id', authenticate, restrict(['doctor']), deleteDoctor);

module.exports = router;
