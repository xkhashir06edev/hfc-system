const express = require('express');
const fs = require('fs');
const cors = require('cors');
const path = require('path');
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname)); 

const MENU_FILE = path.join(__dirname, 'menu.json');
const ORDERS_FILE = path.join(__dirname, 'orders.json');
const RES_FILE = path.join(__dirname, 'reservations.json');

const readData = (file, fallback = []) => {
  if (!fs.existsSync(file)) fs.writeFileSync(file, JSON.stringify(fallback));
  return JSON.parse(fs.readFileSync(file, 'utf8'));
};
const writeData = (file, data) => fs.writeFileSync(file, JSON.stringify(data, null, 2));

// PAGE ROUTING
app.get('/portal', (req, res) => res.sendFile(path.join(__dirname, 'portal.html')));
app.get('/pos', (req, res) => res.sendFile(path.join(__dirname, 'pos.html')));

// APIS
app.get('/api/menu', (req, res) => res.json(readData(MENU_FILE)));

app.post('/api/orders', (req, res) => {
  const orders = readData(ORDERS_FILE);
  const newOrder = { 
    id: 'HFC-' + Math.random().toString(36).substr(2,6).toUpperCase(),
    ...req.body, 
    time: new Date().toLocaleTimeString('en-GB', {hour: '2-digit', minute:'2-digit'}),
    status: 'new' 
  };
  orders.unshift(newOrder);
  writeData(ORDERS_FILE, orders);
  res.json({ success: true, order: newOrder });
});

app.get('/api/orders', (req, res) => res.json(readData(ORDERS_FILE)));

app.patch('/api/orders/:id', (req, res) => {
  let orders = readData(ORDERS_FILE);
  orders = orders.map(o => o.id === req.params.id ? { ...o, status: req.body.status } : o);
  writeData(ORDERS_FILE, orders);
  res.json({ success: true });
});

app.get('/api/reservations', (req, res) => res.json(readData(RES_FILE)));

app.post('/api/reservations', (req, res) => {
  const resList = readData(RES_FILE);
  const newRes = { ...req.body, id: Date.now() };
  resList.push(newRes);
  writeData(RES_FILE, resList);
  res.json({ success: true, reservation: newRes });
});

// THE CRUCIAL LINE FOR RAILWAY
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`\n✅ HFC Server running on port ${PORT}\n✅ Open your Railway URL to test.`));