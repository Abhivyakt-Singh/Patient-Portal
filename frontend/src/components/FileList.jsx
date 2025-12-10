import React, { useState } from 'react'
import { deleteFile } from '../api'

export default function FileList({ files = [], onDelete }) {
  const [deleting, setDeleting] = useState(null)

  async function handleDelete(id) {
    if (!confirm('Delete this document?')) return;
    setDeleting(id)
    try {
      await deleteFile(id)
      if (onDelete) onDelete()
    } catch (err) {
      console.error(err)
      alert('Delete failed: ' + (err.message || ''))
    } finally {
      setDeleting(null)
    }
  }

  return (
    <div className="file-list">
      <h2>Uploaded Documents</h2>
      {files.length === 0 && <p>No documents yet.</p>}
      <ul>
        {files.map(f => (
          <li key={f.id} className="file-item">
            <div className="file-left">
              <a href={`/uploads/${f.filename}`} target="_blank" rel="noreferrer">{f.originalname}</a>
              <span className="meta"> ({f.mimetype}, {f.size} bytes)</span>
            </div>
            <div className="file-actions">
              <button className="btn-delete" onClick={() => handleDelete(f.id)} disabled={deleting === f.id}>
                {deleting === f.id ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
