const express = require('express');
const { 
  createBill, 
  getBillById, 
  getPatientBills, 
  getAllBills, 
  processPayment 
} = require('../controllers/billingController');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');

const router = express.Router();

router.post('/', authenticateToken, authorizeRoles('admin', 'doctor'), createBill);
router.get('/patient', authenticateToken, authorizeRoles('patient'), getPatientBills);
router.get('/:id', authenticateToken, getBillById);
router.get('/', authenticateToken, authorizeRoles('admin'), getAllBills);
router.post('/payment', authenticateToken, processPayment);

module.exports = router;