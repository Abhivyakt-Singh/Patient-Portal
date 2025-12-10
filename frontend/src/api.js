export async function fetchFiles() {
  const res = await fetch('/api/documents');
  if (!res.ok) throw new Error('Failed to fetch');
  return res.json();
}

export async function uploadFile(file) {
  const form = new FormData();
  form.append('file', file);
  // Include a simple dev token by default. In production, replace with real auth flow.
  const token = getAuthToken() || 'devtoken';
  const headers = {};
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const res = await fetch('/api/documents', {
    method: 'POST',
    body: form,
    headers
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(text || 'Upload failed');
  }
  return res.json();
}

export async function deleteFile(id) {
  const token = getAuthToken() || 'devtoken';
  const headers = {};
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const res = await fetch(`/api/documents/${id}`, { method: 'DELETE', headers });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(text || 'Delete failed');
  }
  return res.json();
}

export function setAuthToken(token) {
  try {
    localStorage.setItem('apiToken', token || '');
  } catch (e) {
    // ignore
  }
}

export function getAuthToken() {
  try {
    return localStorage.getItem('apiToken') || '';
  } catch (e) {
    return '';
  }
}
