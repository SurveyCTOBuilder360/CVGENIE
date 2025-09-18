import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:5001';

export async function generateResume(resumeJson, format = 'pdf') {
  const url = `${API_BASE}/api/resume/generate?format=${format}`;
  const resp = await axios.post(url, resumeJson, {
    responseType: 'blob' // important for file download
  });
  return resp.data; // Blob
}
