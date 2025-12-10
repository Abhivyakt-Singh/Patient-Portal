const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Documents = require('../models/documentsModel');
const auth = require('../middleware/auth');

const router = express.Router();

const uploadsDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadsDir);
  },
  filename: function (req, file, cb) {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, unique + path.extname(file.originalname));
  }
});

// Limit to 5MB and allow common document/image MIME types
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: function (req, file, cb) {
    const allowed = [
      'application/pdf',
      'image/png',
      'image/jpeg',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ];
    if (allowed.includes(file.mimetype)) cb(null, true);
    else cb(null, false);
  }
});

router.get('/', (req, res) => {
  Documents.all((err, rows) => {
    if (err) return res.status(500).json({ error: 'DB error' });
    res.json(rows);
  });
});

// Protect uploads with a simple token-based auth in dev
router.post('/', auth, upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded or invalid file type' });
  const doc = {
    filename: req.file.filename,
    originalname: req.file.originalname,
    mimetype: req.file.mimetype,
    size: req.file.size
  };
  Documents.create(doc, (err, id) => {
    if (err) return res.status(500).json({ error: 'DB save error' });
    res.json({ id, ...doc });
  });
});

// Delete a document by id (protected)
router.delete('/:id', auth, (req, res) => {
  const id = req.params.id;
  Documents.deleteById(id, (err, filename) => {
    if (err) return res.status(500).json({ error: 'DB delete error' });
    if (!filename) return res.status(404).json({ error: 'Not found' });
    const filePath = path.join(uploadsDir, filename);
    fs.unlink(filePath, (unlinkErr) => {
      // If unlink fails, still respond success about DB deletion but include a warning
      if (unlinkErr) console.warn('Failed to delete file:', filePath, unlinkErr.message);
      res.json({ deleted: true });
    });
  });
});

module.exports = router;
