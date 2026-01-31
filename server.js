const express = require('express');
const path = require('path');
const app = express();

// Use the port Render assigns, fallback to 5500 for local testing
const PORT = process.env.PORT || 5500;

// Serve static files from the project root
app.use(express.static(path.join(__dirname)));

// Redirect root URL '/' to login.html
app.get('/', (req, res) => {
    res.redirect('/login.html');
});

// Optional routes for direct access
app.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, 'login.html'));
});

app.get('/index', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/pageDetails', (req, res) => {
    res.sendFile(path.join(__dirname, 'pageDetails.html')); // match filename exactly
});

// Start the server
app.listen(PORT, () => {
    console.log(`Nestalo server running at http://localhost:${PORT}`);
});
