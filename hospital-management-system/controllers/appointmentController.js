const db = require('../config/database');

const generateId = (prefix) => {
  return prefix + Date.now().toString().slice(-8) + Math.floor(Math.random() * 100);
};

const bookAppointment = async (req, res) => {
  try {
    const { doctor_id, appointment_date, appointment_time, reason } = req.body;

    // Get patient ID
    const [patients] = await db.execute('SELECT id FROM patients WHERE user_id = ?', [req.user.id]);
    if (patients.length === 0) {
      return res.status(404).json({ error: 'Patient profile not found' });
    }

    const patientId = patients[0].id;
    const appointmentId = generateId('APT');

    // Check if slot is available
    const [existingAppointments] = await db.execute(
      'SELECT * FROM appointments WHERE doctor_id = ? AND appointment_date = ? AND appointment_time = ? AND status != "cancelled"',
      [doctor_id, appointment_date, appointment_time]
    );

    if (existingAppointments.length > 0) {
      return res.status(400).json({ error: 'Time slot not available' });
    }

    // Book appointment
    await db.execute(
      'INSERT INTO appointments (appointment_id, patient_id, doctor_id, appointment_date, appointment_time, reason) VALUES (?, ?, ?, ?, ?, ?)',
      [appointmentId, patientId, doctor_id, appointment_date, appointment_time, reason]
    );

    res.status(201).json({ message: 'Appointment booked successfully', appointmentId });
  } catch (error) {
    res.status(500).json({ error: 'Failed to book appointment', details: error.message });
  }
};

const getPatientAppointments = async (req, res) => {
  try {
    const [patients] = await db.execute('SELECT id FROM patients WHERE user_id = ?', [req.user.id]);
    if (patients.length === 0) {
      return res.status(404).json({ error: 'Patient profile not found' });
    }

    const [appointments] = await db.execute(`
      SELECT a.*, d.doctor_id, u.first_name as doctor_first_name, u.last_name as doctor_last_name, d.specialization
      FROM appointments a
      JOIN doctors d ON a.doctor_id = d.id
      JOIN users u ON d.user_id = u.id
      WHERE a.patient_id = ?
      ORDER BY a.appointment_date DESC, a.appointment_time DESC
    `, [patients[0].id]);

    res.json(appointments);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch appointments', details: error.message });
  }
};

const getDoctorAppointments = async (req, res) => {
  try {
    const [doctors] = await db.execute('SELECT id FROM doctors WHERE user_id = ?', [req.user.id]);
    if (doctors.length === 0) {
      return res.status(404).json({ error: 'Doctor profile not found' });
    }

    const [appointments] = await db.execute(`
      SELECT a.*, p.patient_id, u.first_name as patient_first_name, u.last_name as patient_last_name
      FROM appointments a
      JOIN patients p ON a.patient_id = p.id
      JOIN users u ON p.user_id = u.id
      WHERE a.doctor_id = ?
      ORDER BY a.appointment_date, a.appointment_time
    `, [doctors[0].id]);

    res.json(appointments);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch appointments', details: error.message });
  }
};

const updateAppointmentStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, notes } = req.body;

    await db.execute(
      'UPDATE appointments SET status = ?, notes = ? WHERE id = ?',
      [status, notes, id]
    );

    res.json({ message: 'Appointment updated successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update appointment', details: error.message });
  }
};

const getAllAppointments = async (req, res) => {
  try {
    const [appointments] = await db.execute(`
      SELECT a.*, 
             p.patient_id, pu.first_name as patient_first_name, pu.last_name as patient_last_name,
             d.doctor_id, du.first_name as doctor_first_name, du.last_name as doctor_last_name, d.specialization
      FROM appointments a
      JOIN patients p ON a.patient_id = p.id
      JOIN users pu ON p.user_id = pu.id
      JOIN doctors d ON a.doctor_id = d.id
      JOIN users du ON d.user_id = du.id
      ORDER BY a.appointment_date DESC, a.appointment_time DESC
    `);

    res.json(appointments);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch appointments', details: error.message });
  }
};

module.exports = {
  bookAppointment,
  getPatientAppointments,
  getDoctorAppointments,
  updateAppointmentStatus,
  getAllAppointments
};