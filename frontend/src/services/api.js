import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000',
  headers: { 'Content-Type': 'application/json' }
});

api.interceptors.request.use(config => {
  const token = localStorage.getItem('smartgrid_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const login = payload => api.post('/api/auth/login', payload);
export const getEnergy = () => api.get('/api/energy');
export const exportCsv = () => api.get('/api/energy/export', { responseType: 'blob' });

export default api;
