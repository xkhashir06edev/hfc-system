const express = require('express');
const http = require('http');
const { Server } = require("socket.io");
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.json());
app.use(express.static(__dirname));

// 1. SETUP DATABASE
const db = new sqlite3.Database('./hfc_restaurant.db', (err) => {
  if (err) console.error(err.message);
  console.log('Connected to the HFC SQLite database.');
});

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    orderId TEXT, type TEXT, tableNum TEXT, total REAL, payment TEXT, time TEXT, status TEXT, items TEXT
  )`);
  db.run(`CREATE TABLE IF NOT EXISTS reservations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT, phone TEXT, tableNum TEXT, time TEXT
  )`);
});

// 2. PAGES
app.get('/portal', (req, res) => res.sendFile(path.join(__dirname, 'portal.html')));
app.get('/pos', (req, res) => res.sendFile(path.join(__dirname, 'pos.html')));

// 3. APIS
// Create Order
app.post('/api/orders', (req, res) => {
  const { type, table, total, paymentMethod, lines } = req.body;
  const orderId = 'HFC-' + Math.random().toString(36).substr(2,6).toUpperCase();
  const time = new Date().toLocaleTimeString('en-GB', {hour: '2-digit', minute:'2-digit'});
  const itemsJson = JSON.stringify(lines);

  db.run(`INSERT INTO orders (orderId, type, tableNum, total, payment, time, status, items) VALUES (?, ?, ?, ?, ?, ?, 'new', ?)`,
    [orderId, type, table || 'N/A', total, paymentMethod, time, itemsJson],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      
      const newOrder = { id: this.lastID, orderId, type, table, total, paymentMethod, time, status: 'new', lines };
      
      // Instantly push the order to the Kitchen Portal
      io.emit('new_order', newOrder); 
      
      res.json({ success: true, order: newOrder });
    });
});

// Get Orders
app.get('/api/orders', (req, res) => {
  db.all(`SELECT * FROM orders ORDER BY id DESC`, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    const formatted = rows.map(r => ({ ...r, lines: JSON.parse(r.items) }));
    res.json(formatted);
  });
});

// Update Status
app.patch('/api/orders/:id', (req, res) => {
  db.run(`UPDATE orders SET status = ? WHERE id = ?`, [req.body.status, req.params.id], (err) => {
    res.json({ success: true });
  });
});

// Reservations
app.get('/api/reservations', (req, res) => {
  db.all(`SELECT * FROM reservations`, [], (err, rows) => res.json(rows));
});

app.post('/api/reservations', (req, res) => {
  const { name, phone, table, time } = req.body;
  db.run(`INSERT INTO reservations (name, phone, tableNum, time) VALUES (?, ?, ?, ?)`, [name, phone, table, time], () => {
    res.json({ success: true });
  });
});

// START SERVER
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`\n✅ HFC Server running on port ${PORT}`));