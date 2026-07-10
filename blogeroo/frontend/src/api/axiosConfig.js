import axios from 'axios';

// The React dev server proxies /api requests to http://localhost:8000
// (see the "proxy" field in package.json), so a relative base URL works
// out of the box in development. Set REACT_APP_API_URL to point at a
// deployed backend in production.
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || '/api',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('blogeroo_token');
  if (token) {
    config.headers.Authorization = `Token ${token}`;
  }
  return config;
});

export default api;
