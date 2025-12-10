import React, { useEffect, useState } from 'react'
import UploadForm from './components/UploadForm'
import FileList from './components/FileList'
import { fetchFiles } from './api'

export default function App() {
  const [files, setFiles] = useState([])

  useEffect(() => {
    loadFiles();
  }, [])

  function loadFiles() {
    fetchFiles().then(setFiles).catch(console.error)
  }

  return (
    <div className="app">
      <h1>Patient Portal - Documents</h1>
      <UploadForm onUpload={loadFiles} />
      <FileList files={files} onDelete={loadFiles} />
    </div>
  )
}
