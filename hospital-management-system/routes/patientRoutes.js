const express = require('express');
const { 
  getPatientProfile, 
  updatePatientProfile, 
  getAllPatients, 
  getPatientById 
} = require('../controllers/patientController');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');

const router = express.Router();

router.get('/profile', authenticateToken, authorizeRoles('patient'), getPatientProfile);
router.put('/profile', authenticateToken, authorizeRoles('patient'), updatePatientProfile);
router.get('/', authenticateToken, authorizeRoles('admin', 'doctor'), getAllPatients);
router.get('/:id', authenticateToken, authorizeRoles('admin', 'doctor'), getPatientById);

module.exports = router;