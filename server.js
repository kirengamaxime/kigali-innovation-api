const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const db = require('./db');

const app = express();
app.use(cors());
app.use(bodyParser.json());

/**
 * INSERT CLIENT
 */
app.post('/api/clients', (req, res) => {
    const { names, sex, address, phone, email } = req.body;

    if (!names || !sex) {
        return res.status(400).json({ message: 'Names and sex are required' });
    }

    const sql = `INSERT INTO clients (names, sex, address, phone, email)
                 VALUES (?, ?, ?, ?, ?)`;

    db.query(sql, [names, sex, address, phone, email], (err, result) => {
        if (err) {
            return res.status(500).json({ message: 'Failed to insert client', error: err });
        }
        res.status(201).json({ message: 'Client created successfully', id: result.insertId });
    });
});

/**
 * SELECT ALL CLIENTS
 */
app.get('/api/clients', (req, res) => {
    db.query('SELECT * FROM clients', (err, results) => {
        if (err) {
            return res.status(500).json({ message: 'Failed to fetch clients' });
        }
        res.status(200).json(results);
    });
});

/**
 * SELECT CLIENT BY ID
 */
app.get('/api/clients/:id', (req, res) => {
    const { id } = req.params;

    db.query('SELECT * FROM clients WHERE id = ?', [id], (err, result) => {
        if (err) {
            return res.status(500).json({ message: 'Server error' });
        }
        if (result.length === 0) {
            return res.status(404).json({ message: 'Client not found' });
        }
        res.status(200).json(result[0]);
    });
});

/**
 * UPDATE CLIENT
 */
app.put('/api/clients/:id', (req, res) => {
    const { id } = req.params;
    const { names, sex, address, phone, email } = req.body;

    const sql = `UPDATE clients 
                 SET names=?, sex=?, address=?, phone=?, email=?
                 WHERE id=?`;

    db.query(sql, [names, sex, address, phone, email, id], (err, result) => {
        if (err) {
            return res.status(500).json({ message: 'Failed to update client' });
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Client not found' });
        }
        res.status(200).json({ message: 'Client updated successfully' });
    });
});

/**
 * DELETE CLIENT
 */
app.delete('/api/clients/:id', (req, res) => {
    const { id } = req.params;

    db.query('DELETE FROM clients WHERE id=?', [id], (err, result) => {
        if (err) {
            return res.status(500).json({ message: 'Failed to delete client' });
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Client not found' });
        }
        res.status(200).json({ message: 'Client deleted successfully' });
    });
});

/**
 * SERVER
 */
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
