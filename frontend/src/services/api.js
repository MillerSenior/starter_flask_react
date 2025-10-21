import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid, logout user
      localStorage.removeItem('access_token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth endpoints
export const authAPI = {
  register: (userData) => api.post('/api/auth/register', userData),
  login: (credentials) => api.post('/api/auth/login', credentials),
  getCurrentUser: () => api.get('/api/auth/me'),
  createAdmin: (userData) => api.post('/api/auth/create-admin', userData),
};

// Users endpoints
export const usersAPI = {
  getUsers: () => api.get('/api/users'),
  getUser: (userId) => api.get(`/api/users/${userId}`),
  updateUser: (userId, userData) => api.put(`/api/users/${userId}`, userData),
  deleteUser: (userId) => api.delete(`/api/users/${userId}`),
  getUserStats: () => api.get('/api/users/stats'),
};

// Messages endpoints
export const messagesAPI = {
  getMessages: () => api.get('/api/messages'),
  getConversations: () => api.get('/api/messages/conversations'),
  getMessageThread: (otherUserId) => api.get(`/api/messages/thread/${otherUserId}`),
  sendMessage: (messageData) => api.post('/api/messages', messageData),
  markMessageRead: (messageId) => api.put(`/api/messages/${messageId}/read`),
  getUnreadCount: () => api.get('/api/messages/unread-count'),
};

// Health check
export const healthAPI = {
  check: () => api.get('/api/health'),
};

export default api;