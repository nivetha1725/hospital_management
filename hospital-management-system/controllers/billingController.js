const db = require('../config/database');

const generateId = (prefix) => {
  return prefix + Date.now().toString().slice(-8) + Math.floor(Math.random() * 100);
};

const createBill = async (req, res) => {
  try {
    const { patient_id, appointment_id, items, due_date } = req.body;
    const billId = generateId('BILL');
    const billDate = new Date().toISOString().split('T')[0];

    // Calculate total amount
    const totalAmount = items.reduce((sum, item) => sum + (item.quantity * item.unit_price), 0);

    // Insert bill
    const [billResult] = await db.execute(
      'INSERT INTO bills (bill_id, patient_id, appointment_id, total_amount, bill_date, due_date) VALUES (?, ?, ?, ?, ?, ?)',
      [billId, patient_id, appointment_id, totalAmount, billDate, due_date]
    );

    const billDbId = billResult.insertId;

    // Insert bill items
    for (const item of items) {
      await db.execute(
        'INSERT INTO bill_items (bill_id, description, quantity, unit_price, total_price) VALUES (?, ?, ?, ?, ?)',
        [billDbId, item.description, item.quantity, item.unit_price, item.quantity * item.unit_price]
      );
    }

    res.status(201).json({ message: 'Bill created successfully', billId, totalAmount });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create bill', details: error.message });
  }
};

const getBillById = async (req, res) => {
  try {
    const { id } = req.params;

    const [bills] = await db.execute(`
      SELECT b.*, p.patient_id, u.first_name, u.last_name
      FROM bills b
      JOIN patients p ON b.patient_id = p.id
      JOIN users u ON p.user_id = u.id
      WHERE b.id = ?
    `, [id]);

    if (bills.length === 0) {
      return res.status(404).json({ error: 'Bill not found' });
    }

    const [items] = await db.execute('SELECT * FROM bill_items WHERE bill_id = ?', [id]);

    res.json({ ...bills[0], items });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch bill', details: error.message });
  }
};

const getPatientBills = async (req, res) => {
  try {
    const [patients] = await db.execute('SELECT id FROM patients WHERE user_id = ?', [req.user.id]);
    if (patients.length === 0) {
      return res.status(404).json({ error: 'Patient profile not found' });
    }

    const [bills] = await db.execute(`
      SELECT b.*, 
             (SELECT SUM(amount) FROM payments WHERE bill_id = b.id) as paid_amount
      FROM bills b
      WHERE b.patient_id = ?
      ORDER BY b.bill_date DESC
    `, [patients[0].id]);

    res.json(bills);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch bills', details: error.message });
  }
};

const getAllBills = async (req, res) => {
  try {
    const [bills] = await db.execute(`
      SELECT b.*, p.patient_id, u.first_name, u.last_name,
             (SELECT SUM(amount) FROM payments WHERE bill_id = b.id) as paid_amount
      FROM bills b
      JOIN patients p ON b.patient_id = p.id
      JOIN users u ON p.user_id = u.id
      ORDER BY b.bill_date DESC
    `);

    res.json(bills);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch bills', details: error.message });
  }
};

const processPayment = async (req, res) => {
  try {
    const { bill_id, amount, payment_method, transaction_id } = req.body;
    const paymentId = generateId('PAY');
    const paymentDate = new Date().toISOString().split('T')[0];

    // Insert payment
    await db.execute(
      'INSERT INTO payments (payment_id, bill_id, amount, payment_method, payment_date, transaction_id) VALUES (?, ?, ?, ?, ?, ?)',
      [paymentId, bill_id, amount, payment_method, paymentDate, transaction_id]
    );

    // Update bill status
    const [totalPaid] = await db.execute(
      'SELECT SUM(amount) as total FROM payments WHERE bill_id = ?',
      [bill_id]
    );

    const [bill] = await db.execute('SELECT total_amount FROM bills WHERE id = ?', [bill_id]);
    
    let status = 'pending';
    if (totalPaid[0].total >= bill[0].total_amount) {
      status = 'paid';
    } else if (totalPaid[0].total > 0) {
      status = 'partial';
    }

    await db.execute('UPDATE bills SET status = ? WHERE id = ?', [status, bill_id]);

    res.status(201).json({ message: 'Payment processed successfully', paymentId });
  } catch (error) {
    res.status(500).json({ error: 'Failed to process payment', details: error.message });
  }
};

module.exports = {
  createBill,
  getBillById,
  getPatientBills,
  getAllBills,
  processPayment
};