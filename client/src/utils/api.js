import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Reports API
export const submitReport = async (reportData) => {
  const response = await api.post('/api/reports', reportData);
  return response.data;
};

export const getReports = async (limit = 10) => {
  const response = await api.get(`/api/reports?limit=${limit}`);
  return response.data;
};

// Volunteers API
export const registerVolunteer = async (volunteerData) => {
  const response = await api.post('/api/volunteers', volunteerData);
  return response.data;
};

export const getVolunteers = async () => {
  const response = await api.get('/api/volunteers');
  return response.data;
};

// Child Labour Reports API
export const submitChildReport = async (reportData) => {
  const response = await api.post('/api/child-reports', reportData);
  return response.data;
};

export const getChildReports = async () => {
  const response = await api.get('/api/child-reports');
  return response.data;
};

export default api;

