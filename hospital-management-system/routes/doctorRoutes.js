const express = require('express');
const { 
  getDoctorProfile, 
  updateDoctorProfile, 
  getAllDoctors, 
  getDoctorById 
} = require('../controllers/doctorController');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');

const router = express.Router();

router.get('/profile', authenticateToken, authorizeRoles('doctor'), getDoctorProfile);
router.put('/profile', authenticateToken, authorizeRoles('doctor'), updateDoctorProfile);
router.get('/', authenticateToken, getAllDoctors);
router.get('/:id', authenticateToken, getDoctorById);

module.exports = router;