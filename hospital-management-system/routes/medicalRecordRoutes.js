const express = require('express');
const { 
  createMedicalRecord, 
  getPatientMedicalHistory, 
  getMedicalRecordById, 
  updateMedicalRecord, 
  getAllMedicalRecords 
} = require('../controllers/medicalRecordController');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');

const router = express.Router();

router.post('/', authenticateToken, authorizeRoles('doctor'), createMedicalRecord);
router.get('/patient', authenticateToken, authorizeRoles('patient'), getPatientMedicalHistory);
router.get('/patient/:patient_id', authenticateToken, authorizeRoles('doctor', 'admin'), getPatientMedicalHistory);
router.get('/:id', authenticateToken, getMedicalRecordById);
router.put('/:id', authenticateToken, authorizeRoles('doctor'), updateMedicalRecord);
router.get('/', authenticateToken, authorizeRoles('admin'), getAllMedicalRecords);

module.exports = router;