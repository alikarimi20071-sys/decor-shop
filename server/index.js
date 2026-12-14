// Node 13 compatible: CommonJS, no optional chaining (?.) or nullish (??).
const express = require('express');
const fs = require('fs');
const path = require('path');
const products = require('./products');

const app = express();
const ORDERS = path.join(__dirname, 'orders.json');
app.use(express.json());

app.get('/api/products', function (req, res) {
  var c = req.query.category;
  res.json(c && c !== 'all' ? products.filter(function (p) { return p.category === c; }) : products);
});

app.get('/api/products/:id', function (req, res) {
  var p = products.find(function (x) { return x.id === Number(req.params.id); });
  if (!p) return res.status(404).json({ error: 'Not found' });
  res.json(p);
});

app.post('/api/orders', function (req, res) {
  var b = req.body || {};
  var items = Array.isArray(b.items) ? b.items : [];
  var c = b.customer || {};
  if (!c.name || !c.phone || !c.address || items.length === 0) {
    return res.status(400).json({ error: 'Missing customer details or items' });
  }
  var total = 0;
  var lines = [];
  for (var i = 0; i < items.length; i++) {
    var p = products.find(function (x) { return x.id === Number(items[i].id); });
    var qty = Math.max(1, Math.min(99, parseInt(items[i].qty, 10) || 1));
    if (!p) return res.status(400).json({ error: 'Unknown product' });
    total += p.price * qty; // price always taken from the server
    lines.push({ id: p.id, name: p.name, qty: qty, price: p.price });
  }
  var orders = [];
  try { orders = JSON.parse(fs.readFileSync(ORDERS, 'utf8')); } catch (e) { orders = []; }
  var order = { id: Date.now(), customer: { name: c.name, phone: c.phone, address: c.address }, items: lines, total: total };
  orders.push(order);
  fs.writeFileSync(ORDERS, JSON.stringify(orders, null, 2));
  res.json({ ok: true, orderId: order.id, total: total });
});

var dist = path.join(__dirname, '..', 'client', 'dist');
app.use(express.static(dist));
app.get('*', function (req, res) { res.sendFile(path.join(dist, 'index.html')); });

var PORT = process.env.PORT || 3000;
app.listen(PORT, function () { console.log('Shop running on http://localhost:' + PORT); });
