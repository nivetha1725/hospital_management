const express = require('express');
const { 
  bookAppointment, 
  getPatientAppointments, 
  getDoctorAppointments, 
  updateAppointmentStatus, 
  getAllAppointments 
} = require('../controllers/appointmentController');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');
const { validateAppointment } = require('../middleware/validation');

const router = express.Router();

router.post('/', authenticateToken, authorizeRoles('patient'), validateAppointment, bookAppointment);
router.get('/patient', authenticateToken, authorizeRoles('patient'), getPatientAppointments);
router.get('/doctor', authenticateToken, authorizeRoles('doctor'), getDoctorAppointments);
router.put('/:id', authenticateToken, authorizeRoles('doctor', 'admin'), updateAppointmentStatus);
router.get('/', authenticateToken, authorizeRoles('admin'), getAllAppointments);

module.exports = router;