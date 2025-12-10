const express = require('express');
const path = require('path');
const fs = require('fs');
const cors = require('cors');
const documentsRouter = require('./routes/documents');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());
app.use(cors()); // Allow all origins for development

// Serve uploaded files statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// If frontend build exists, serve it (single deployable app)
const frontendDist = path.join(__dirname, '..', 'frontend', 'dist');
if (fs.existsSync(frontendDist)) {
  app.use(express.static(frontendDist));
  app.get('*', (req, res) => {
    res.sendFile(path.join(frontendDist, 'index.html'));
  });
}

// API
app.use('/api/documents', documentsRouter);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Readiness: check DB
app.get('/ready', (req, res) => {
  db.get('SELECT 1 as ok', (err, row) => {
    if (err) return res.status(503).json({ ready: false, error: err.message });
    res.json({ ready: true });
  });
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
