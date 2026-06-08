import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authApi = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (name, email, password, confirmPassword) =>
    api.post('/auth/register', { name, email, password, confirmPassword }),
  logout: () => api.post('/auth/logout'),
};

// Registration API
export const registrationApi = {
  submitRegistration: (registrationData) => api.post('/registration', registrationData),
};

// Hostel API
export const hostelApi = {
  registerHostel: (hostelData) => api.post('/hostel/register', hostelData),
  getAllHostels: (page = 1, limit = 10) =>
    api.get('/hostel/all', { params: { page, limit } }),
  getHostelById: (id) => api.get(`/hostel/${id}`),
  getUserHostels: () => api.get('/hostel/user'),
  updateHostel: (id, hostelData) => api.put(`/hostel/${id}`, hostelData),
  deleteHostel: (id) => api.delete(`/hostel/${id}`),
  searchHostels: (query, page = 1, limit = 10) =>
    api.get('/hostel/search', { params: { q: query, page, limit } }),
  filterHostels: (filters, page = 1, limit = 10) =>
    api.get('/hostel/filter', { params: { ...filters, page, limit } }),
};

export default api;
