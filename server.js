const express = require('express');
const path = require('path');
const app = express();
const PORT = 5500; // You can change the port if needed

// Serve static files (HTML, CSS, JS)
app.use(express.static(path.join(__dirname)));

// Start server
app.listen(PORT, () => {
    console.log(`Nestalo server running at http://localhost:${PORT}`);
});
