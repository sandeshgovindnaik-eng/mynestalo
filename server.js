const express = require('express');
const path = require('path');
const app = express();

const PORT = process.env.PORT || 5500;

// 1️⃣ Redirect root '/' to /login
app.get('/', (req, res) => res.redirect('/login'));

// 2️⃣ Routes for pages (before static middleware!)
app.get('/login', (req, res) => res.sendFile(path.join(__dirname, 'login.html')));
app.get('/pgDetails', (req, res) => res.sendFile(path.join(__dirname, 'pgDetails.html')));
app.get('/index', (req, res) => res.sendFile(path.join(__dirname, 'index.html')));

// 3️⃣ Serve static files (CSS, JS, images) — after routes
app.use(express.static(__dirname));

// Start server
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
