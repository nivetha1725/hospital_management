const db = require('../config/database');

const generateId = (prefix) => {
  return prefix + Date.now().toString().slice(-8) + Math.floor(Math.random() * 100);
};

const createMedicalRecord = async (req, res) => {
  try {
    const { patient_id, appointment_id, diagnosis, prescription, test_results, notes } = req.body;
    
    // Get doctor ID
    const [doctors] = await db.execute('SELECT id FROM doctors WHERE user_id = ?', [req.user.id]);
    if (doctors.length === 0) {
      return res.status(404).json({ error: 'Doctor profile not found' });
    }

    const recordId = generateId('MR');
    const recordDate = new Date().toISOString().split('T')[0];

    await db.execute(
      'INSERT INTO medical_records (record_id, patient_id, doctor_id, appointment_id, diagnosis, prescription, test_results, notes, record_date) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [recordId, patient_id, doctors[0].id, appointment_id, diagnosis, prescription, test_results, notes, recordDate]
    );

    res.status(201).json({ message: 'Medical record created successfully', recordId });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create medical record', details: error.message });
  }
};

const getPatientMedicalHistory = async (req, res) => {
  try {
    let patientId;
    
    if (req.user.role === 'patient') {
      const [patients] = await db.execute('SELECT id FROM patients WHERE user_id = ?', [req.user.id]);
      if (patients.length === 0) {
        return res.status(404).json({ error: 'Patient profile not found' });
      }
      patientId = patients[0].id;
    } else {
      patientId = req.params.patient_id;
    }

    const [records] = await db.execute(`
      SELECT mr.*, d.doctor_id, u.first_name as doctor_first_name, u.last_name as doctor_last_name, d.specialization
      FROM medical_records mr
      JOIN doctors d ON mr.doctor_id = d.id
      JOIN users u ON d.user_id = u.id
      WHERE mr.patient_id = ?
      ORDER BY mr.record_date DESC
    `, [patientId]);

    res.json(records);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch medical records', details: error.message });
  }
};

const getMedicalRecordById = async (req, res) => {
  try {
    const { id } = req.params;

    const [records] = await db.execute(`
      SELECT mr.*, 
             p.patient_id, pu.first_name as patient_first_name, pu.last_name as patient_last_name,
             d.doctor_id, du.first_name as doctor_first_name, du.last_name as doctor_last_name, d.specialization
      FROM medical_records mr
      JOIN patients p ON mr.patient_id = p.id
      JOIN users pu ON p.user_id = pu.id
      JOIN doctors d ON mr.doctor_id = d.id
      JOIN users du ON d.user_id = du.id
      WHERE mr.id = ?
    `, [id]);

    if (records.length === 0) {
      return res.status(404).json({ error: 'Medical record not found' });
    }

    res.json(records[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch medical record', details: error.message });
  }
};

const updateMedicalRecord = async (req, res) => {
  try {
    const { id } = req.params;
    const { diagnosis, prescription, test_results, notes } = req.body;

    await db.execute(
      'UPDATE medical_records SET diagnosis = ?, prescription = ?, test_results = ?, notes = ? WHERE id = ?',
      [diagnosis, prescription, test_results, notes, id]
    );

    res.json({ message: 'Medical record updated successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update medical record', details: error.message });
  }
};

const getAllMedicalRecords = async (req, res) => {
  try {
    const [records] = await db.execute(`
      SELECT mr.*, 
             p.patient_id, pu.first_name as patient_first_name, pu.last_name as patient_last_name,
             d.doctor_id, du.first_name as doctor_first_name, du.last_name as doctor_last_name, d.specialization
      FROM medical_records mr
      JOIN patients p ON mr.patient_id = p.id
      JOIN users pu ON p.user_id = pu.id
      JOIN doctors d ON mr.doctor_id = d.id
      JOIN users du ON d.user_id = du.id
      ORDER BY mr.record_date DESC
    `);

    res.json(records);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch medical records', details: error.message });
  }
};

module.exports = {
  createMedicalRecord,
  getPatientMedicalHistory,
  getMedicalRecordById,
  updateMedicalRecord,
  getAllMedicalRecords
};