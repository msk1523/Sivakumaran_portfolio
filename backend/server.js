const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5000;
const DATA_FILE = path.join(__dirname, 'data.json');

app.use(cors());
app.use(bodyParser.json());

// Helper to read data
const readData = () => {
    if (!fs.existsSync(DATA_FILE)) {
        return [];
    }
    const data = fs.readFileSync(DATA_FILE);
    return JSON.parse(data);
};

// Helper to write data
const writeData = (data) => {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
};

// GET portfolio data
app.get('/api/portfolio', (req, res) => {
    try {
        const data = readData();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: 'Failed to read data' });
    }
});

// POST (Update/Create) portfolio data
// For simplicity, we'll just replace the entire array or handle updates.
// But the admin panel sends the *entire* updated list in some cases or single items?
// Let's check Dashboard.jsx again. It updates the state and saves the whole list to localStorage.
// So we should probably have an endpoint to save the entire list.
app.post('/api/portfolio', (req, res) => {
    try {
        const newData = req.body;
        writeData(newData);
        res.json({ success: true, data: newData });
    } catch (error) {
        res.status(500).json({ error: 'Failed to save data' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
