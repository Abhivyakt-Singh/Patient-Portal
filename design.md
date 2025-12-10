# Design Notes

Simple patient portal prototype focused on document uploads and listing.

Backend
- Node/Express API
- SQLite for lightweight persistence
- `uploads/` directory for file storage
- `migrations/init.sql` contains table initialization

Frontend
- Minimal React components: `UploadForm` and `FileList`
- `api.js` provides `uploadFile` and `fetchFiles` helpers

Security & Next Steps
- Add authentication (JWT) and authorization checks
- Validate uploaded file types and sizes
- Move file storage to cloud (S3 / Blob) for production
