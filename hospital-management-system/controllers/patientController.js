const db = require('../config/database');

const getPatientProfile = async (req, res) => {
  try {
    const [patients] = await db.execute(`
      SELECT p.*, u.first_name, u.last_name, u.email, u.phone 
      FROM patients p 
      JOIN users u ON p.user_id = u.id 
      WHERE p.user_id = ?
    `, [req.user.id]);

    if (patients.length === 0) {
      return res.status(404).json({ error: 'Patient profile not found' });
    }

    res.json(patients[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch patient profile', details: error.message });
  }
};

const updatePatientProfile = async (req, res) => {
  try {
    const { date_of_birth, gender, address, emergency_contact, blood_group, allergies } = req.body;

    await db.execute(`
      UPDATE patients 
      SET date_of_birth = ?, gender = ?, address = ?, emergency_contact = ?, blood_group = ?, allergies = ?
      WHERE user_id = ?
    `, [date_of_birth, gender, address, emergency_contact, blood_group, allergies, req.user.id]);

    res.json({ message: 'Patient profile updated successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update patient profile', details: error.message });
  }
};

const getAllPatients = async (req, res) => {
  try {
    const [patients] = await db.execute(`
      SELECT p.*, u.first_name, u.last_name, u.email, u.phone 
      FROM patients p 
      JOIN users u ON p.user_id = u.id 
      ORDER BY u.first_name, u.last_name
    `);

    res.json(patients);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch patients', details: error.message });
  }
};

const getPatientById = async (req, res) => {
  try {
    const { id } = req.params;
    const [patients] = await db.execute(`
      SELECT p.*, u.first_name, u.last_name, u.email, u.phone 
      FROM patients p 
      JOIN users u ON p.user_id = u.id 
      WHERE p.id = ?
    `, [id]);

    if (patients.length === 0) {
      return res.status(404).json({ error: 'Patient not found' });
    }

    res.json(patients[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch patient', details: error.message });
  }
};

module.exports = {
  getPatientProfile,
  updatePatientProfile,
  getAllPatients,
  getPatientById
};