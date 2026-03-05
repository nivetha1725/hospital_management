const db = require('../config/database');

const getDoctorProfile = async (req, res) => {
  try {
    const [doctors] = await db.execute(`
      SELECT d.*, u.first_name, u.last_name, u.email, u.phone 
      FROM doctors d 
      JOIN users u ON d.user_id = u.id 
      WHERE d.user_id = ?
    `, [req.user.id]);

    if (doctors.length === 0) {
      return res.status(404).json({ error: 'Doctor profile not found' });
    }

    res.json(doctors[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch doctor profile', details: error.message });
  }
};

const updateDoctorProfile = async (req, res) => {
  try {
    const { specialization, license_number, experience_years, consultation_fee, available_from, available_to } = req.body;

    await db.execute(`
      UPDATE doctors 
      SET specialization = ?, license_number = ?, experience_years = ?, consultation_fee = ?, available_from = ?, available_to = ?
      WHERE user_id = ?
    `, [specialization, license_number, experience_years, consultation_fee, available_from, available_to, req.user.id]);

    res.json({ message: 'Doctor profile updated successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update doctor profile', details: error.message });
  }
};

const getAllDoctors = async (req, res) => {
  try {
    const [doctors] = await db.execute(`
      SELECT d.*, u.first_name, u.last_name, u.email, u.phone 
      FROM doctors d 
      JOIN users u ON d.user_id = u.id 
      ORDER BY u.first_name, u.last_name
    `);

    res.json(doctors);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch doctors', details: error.message });
  }
};

const getDoctorById = async (req, res) => {
  try {
    const { id } = req.params;
    const [doctors] = await db.execute(`
      SELECT d.*, u.first_name, u.last_name, u.email, u.phone 
      FROM doctors d 
      JOIN users u ON d.user_id = u.id 
      WHERE d.id = ?
    `, [id]);

    if (doctors.length === 0) {
      return res.status(404).json({ error: 'Doctor not found' });
    }

    res.json(doctors[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch doctor', details: error.message });
  }
};

module.exports = {
  getDoctorProfile,
  updateDoctorProfile,
  getAllDoctors,
  getDoctorById
};