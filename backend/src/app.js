import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_FILE = path.join(__dirname, 'data.json');

const app = express();

app.use(cors());
app.use(express.json());

// Serve static files from the frontend build directory
app.use(express.static(path.join(__dirname, '../../frontend/dist')));

// Helper to read data
function readData() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const rawData = fs.readFileSync(DATA_FILE, 'utf8');
      return JSON.parse(rawData);
    }
  } catch (error) {
    console.error('Error reading data file:', error);
  }
  return {};
}

// Helper to write data
function writeData(data) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
  } catch (error) {
    console.error('Error writing data file:', error);
    throw error;
  }
}

// Helper to get UTC date string (YYYY-MM-DD)
function getUTCDateString(date = new Date()) {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// GET all coffee entries
app.get('/api/coffee', (req, res) => {
  const data = readData();
  res.json(data);
});

// GET coffee entry for a specific date (YYYY-MM-DD format)
app.get('/api/coffee/:date', (req, res) => {
  const { date } = req.params;
  const data = readData();
  const cups = data[date] || 0;
  res.json({ date, cups });
});

// POST coffee entry (create/update for a date)
app.post('/api/coffee', (req, res) => {
  const { date, cups } = req.body;

  if (!date || typeof cups !== 'number' || cups < 0) {
    return res.status(400).json({ error: 'Invalid date or cups value' });
  }

  const data = readData();
  data[date] = cups;
  writeData(data);

  res.json({ date, cups });
});

// POST increment coffee count for a date
app.post('/api/coffee/:date/increment', (req, res) => {
  const { date } = req.params;
  const data = readData();
  const currentCups = data[date] || 0;
  data[date] = currentCups + 1;
  writeData(data);

  res.json({ date, cups: data[date] });
});

// Serve React app for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../../frontend/dist/index.html'));
});

export default app;
