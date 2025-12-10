import React, { useState, useRef, useEffect } from 'react'
import { uploadFile, getAuthToken, setAuthToken } from '../api'

export default function UploadForm({ onUpload }) {
  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const inputRef = useRef(null)
  const [token, setToken] = useState('')
  const [validationError, setValidationError] = useState('')

  useEffect(() => {
    setToken(getAuthToken() || '')
  }, [])

  async function submit(e) {
    e.preventDefault()
    if (!file) return
    setLoading(true)
    setMessage('')
    try {
      // client-side validation (5MB and allowed mime types)
      const allowed = [
        'application/pdf',
        'image/png',
        'image/jpeg',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
      ];
      if (file.size > 5 * 1024 * 1024) throw new Error('File is too large (max 5 MB)');
      if (!allowed.includes(file.type)) throw new Error('File type not allowed');

      await uploadFile(file)
      // clear file state and input element so the field resets visually
      setFile(null)
      if (inputRef.current) inputRef.current.value = ''
      setMessage('Upload successful')
      if (onUpload) onUpload()
    } catch (err) {
      console.error(err)
      setMessage(err.message || 'Upload failed')
    } finally {
      setLoading(false)
      // remove success message after a short time
      setTimeout(() => setMessage(''), 3000)
    }
  }

  function saveToken() {
    setAuthToken(token)
    setMessage('Token saved')
    setTimeout(() => setMessage(''), 2000)
  }

  return (
    <div>
      <form onSubmit={submit} className="upload-form">
        <input ref={inputRef} type="file" onChange={(e) => { setFile(e.target.files[0]); setValidationError('') }} />
        <button type="submit" disabled={loading}>{loading ? 'Uploading...' : 'Upload'}</button>
        {message && <span style={{ marginLeft: 8 }}>{message}</span>}
      </form>
      <div className="token-input">
        <label style={{ marginRight: 8 }}>API Token:</label>
        <input value={token} onChange={(e) => setToken(e.target.value)} placeholder="paste token here" />
        <button onClick={saveToken}>Save token</button>
      </div>
      {validationError && <div style={{ color: 'red', marginTop: 8 }}>{validationError}</div>}
    </div>
  )
}
