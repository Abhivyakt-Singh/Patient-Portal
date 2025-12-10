const db = require('../db');

const Documents = {
  all: (cb) => db.all('SELECT * FROM documents ORDER BY created_at DESC', cb),
  create: (doc, cb) => {
    const stmt = `INSERT INTO documents (filename, originalname, mimetype, size, created_at) VALUES (?,?,?,?,datetime('now'))`;
    db.run(stmt, [doc.filename, doc.originalname, doc.mimetype, doc.size], function (err) {
      cb(err, this && this.lastID);
    });
  }
  ,
  findById: (id, cb) => db.get('SELECT * FROM documents WHERE id = ?', [id], cb),
  deleteById: (id, cb) => {
    // Return the filename of the deleted row via callback (err, filename)
    db.get('SELECT filename FROM documents WHERE id = ?', [id], (err, row) => {
      if (err) return cb(err);
      if (!row) return cb(null, null);
      db.run('DELETE FROM documents WHERE id = ?', [id], function (delErr) {
        if (delErr) return cb(delErr);
        cb(null, row.filename);
      });
    });
  }
};

module.exports = Documents;
