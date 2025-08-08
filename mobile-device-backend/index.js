// index.js

import bodyParser from 'body-parser';
import cors from 'cors';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

// ⬇️ Required for ES Module compatibility (__dirname replacement)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3001;

// 🛡️ Middlewares
app.use(cors());
app.use(bodyParser.json());

// 🔌 In-memory stores (reset on server restart)
const devices = [];
const analytics = [];

// ✅ Receive device info
app.post('/device', (req, res) => {
  const data = req.body;
  console.log('📩 Received device info:', data);
  devices.push({ ...data, receivedAt: new Date() });
  res.status(200).json({ success: true });
});

// 📥 View all device infos
app.get('/device', (req, res) => {
  res.json(devices);
});

// ✅ Receive analytics events
app.post('/analytics', (req, res) => {
  const data = req.body;
  console.log('📥 Received analytics event:', data);
  analytics.push(data);
  res.status(200).json({ message: 'Analytics received' });
});

// 🔍 View analytics events (used by HTML)
app.get('/analytics', (req, res) => {
  res.json(analytics);
});

// 🌐 Serve analytics.html viewer
app.get('/analytics-view', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'analytics.html'));
});

// 🚀 Start server
app.listen(PORT, () => {
  console.log(`✅ Server is running at http://localhost:${PORT}`);
});
