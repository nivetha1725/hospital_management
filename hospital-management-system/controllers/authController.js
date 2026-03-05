const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/database');

const generateId = (prefix) => {
  return prefix + Date.now().toString().slice(-8) + Math.floor(Math.random() * 100);
};

const register = async (req, res) => {
  try {
    const { username, email, password, role, first_name, last_name, phone } = req.body;

    // Check if user exists
    const [existingUsers] = await db.execute(
      'SELECT * FROM users WHERE username = ? OR email = ?',
      [username, email]
    );

    if (existingUsers.length > 0) {
      return res.status(400).json({ error: 'Username or email already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Insert user
    const [result] = await db.execute(
      'INSERT INTO users (username, email, password, role, first_name, last_name, phone) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [username, email, hashedPassword, role, first_name, last_name, phone]
    );

    const userId = result.insertId;

    // Create role-specific record
    if (role === 'patient') {
      const patientId = generateId('PAT');
      await db.execute(
        'INSERT INTO patients (user_id, patient_id) VALUES (?, ?)',
        [userId, patientId]
      );
    } else if (role === 'doctor') {
      const doctorId = generateId('DOC');
      await db.execute(
        'INSERT INTO doctors (user_id, doctor_id) VALUES (?, ?)',
        [userId, doctorId]
      );
    }

    res.status(201).json({ message: 'User registered successfully', userId });
  } catch (error) {
    res.status(500).json({ error: 'Registration failed', details: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    // Find user
    const [users] = await db.execute(
      'SELECT * FROM users WHERE username = ?',
      [username]
    );

    if (users.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const user = users[0];

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
        first_name: user.first_name,
        last_name: user.last_name
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Login failed', details: error.message });
  }
};

module.exports = { register, login };