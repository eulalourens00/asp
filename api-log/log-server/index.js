const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

let logs = [];

app.post('/logs', (req, res) => {
    const { level, message, source, timestamp } = req.body;
    const entry = {
    id: Date.now() + Math.random(),
    level: level || 'info',
    message: message || '',
    source: source || 'unknown',
    timestamp: timestamp || new Date().toISOString(),
    };
    logs.push(entry);
    console.log(`[${entry.level}] [${entry.source}] ${entry.message}`);
    res.status(201).json({ status: 'ok', id: entry.id });
});

app.get('/logs', (req, res) => {
    let result = [...logs];
    if (req.query.level) result = result.filter(l => l.level === req.query.level);
    if (req.query.source) result = result.filter(l => l.source === req.query.source);
    if (req.query.search) {
        const s = req.query.search.toLowerCase();
        result = result.filter(l => l.message.toLowerCase().includes(s));
    }
    result.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    res.json(result);
});

app.delete('/logs', (req, res) => {
    logs = [];
    res.json({ status: 'cleared' });
});

app.listen(3001, () => console.log('Логи'));