import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      // Only redirect if not already on login page
      if (!window.location.pathname.includes('/login')) {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// ==================== AUTH API ====================
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (data) => api.post('/auth/register', data),
  me: () => api.get('/auth/me'),
  updateProfile: (data) => api.put('/auth/profile', data),
  changePassword: (data) => api.put('/auth/password', data),
};

// ==================== SERVICES API ====================
export const servicesAPI = {
  getAll: (params) => api.get('/services', { params }),
  getById: (id) => api.get(`/services/${id}`),
  getBySlug: (slug) => api.get(`/services/slug/${slug}`),
  create: (data) => api.post('/services', data),
  update: (id, data) => api.put(`/services/${id}`, data),
  delete: (id) => api.delete(`/services/${id}`),
};

// ==================== BOOKING API (PUBLIC) ====================
export const bookingAPI = {
  // Obtener disponibilidad del calendario
  getCalendar: (month, year, serviceId) => 
    api.get('/booking/calendar', { params: { month, year, serviceId } }),
  
  // Obtener slots disponibles para una fecha
  getSlots: (date, serviceId) => 
    api.get('/booking/slots', { params: { date, serviceId } }),
  
  // Crear cita (público)
  create: (data) => api.post('/booking', data),
  
  // Buscar citas por RUT o email
  search: (params) => api.get('/booking/search', { params }),
  
  // Obtener cita por token de cancelación
  getByToken: (token) => api.get(`/booking/cancel/${token}`),
  
  // Cancelar cita por token
  cancel: (token, reason) => api.post(`/booking/cancel/${token}`, { reason }),
};

// ==================== APPOINTMENTS API (AUTHENTICATED) ====================
export const appointmentsAPI = {
  getAll: (params) => api.get('/appointments', { params }),
  getById: (id) => api.get(`/appointments/${id}`),
  getMine: () => api.get('/appointments/mine'),
  create: (data) => api.post('/appointments', data),
  update: (id, data) => api.put(`/appointments/${id}`, data),
  cancel: (id) => api.put(`/appointments/${id}/cancel`),
  updateStatus: (id, status) => api.put(`/appointments/${id}/status`, { status }),
};

// ==================== REVIEWS API ====================
export const reviewsAPI = {
  getAll: (params) => api.get('/reviews', { params }),
  create: (data) => api.post('/reviews', data),
  update: (id, data) => api.put(`/reviews/${id}`, data),
  delete: (id) => api.delete(`/reviews/${id}`),
  approve: (id) => api.put(`/reviews/${id}/approve`),
  feature: (id) => api.put(`/reviews/${id}/feature`),
};

// ==================== CONTENT API ====================
export const contentAPI = {
  getAll: (section) => api.get('/content', { params: { section } }),
  getByKey: (key) => api.get(`/content/${key}`),
  update: (key, data) => api.put(`/content/${key}`, data),
};

// ==================== TEAM API ====================
export const teamAPI = {
  getAll: () => api.get('/team'),
  getById: (id) => api.get(`/team/${id}`),
  create: (data) => api.post('/team', data),
  update: (id, data) => api.put(`/team/${id}`, data),
  delete: (id) => api.delete(`/team/${id}`),
};

// ==================== USERS API ====================
export const usersAPI = {
  getAll: (params) => api.get('/users', { params }),
  getById: (id) => api.get(`/users/${id}`),
  create: (data) => api.post('/users', data),
  update: (id, data) => api.put(`/users/${id}`, data),
  delete: (id) => api.delete(`/users/${id}`),
};

// ==================== CONTACT API ====================
export const contactAPI = {
  send: (data) => api.post('/contact', data),
  getAll: (params) => api.get('/contact', { params }),
  markAsRead: (id) => api.put(`/contact/${id}/read`),
  delete: (id) => api.delete(`/contact/${id}`),
};

// ==================== SETTINGS API ====================
export const settingsAPI = {
  getAll: () => api.get('/settings'),
  getByKey: (key) => api.get(`/settings/${key}`),
  update: (key, data) => api.put(`/settings/${key}`, data),
};

// ==================== STATS API ====================
export const statsAPI = {
  getDashboard: () => api.get('/stats/dashboard'),
  getAppointments: (params) => api.get('/stats/appointments', { params }),
};

export default api;