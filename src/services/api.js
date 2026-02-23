// src/services/api.js
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 seconds timeout
});

// Request interceptor for logging
api.interceptors.request.use(
  (config) => {
    console.log(`📤 ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const taskApi = {
  getTasks: async ({ column, page = 1, limit = 5, search = '' }) => {
    const params = new URLSearchParams();
    
    if (column) {
      params.append('column', column);
    }
    
    if (search) {
      params.append('q', search);
    }
    
    params.append('_page', page);
    params.append('_limit', limit);
    params.append('_sort', 'createdAt');
    params.append('_order', 'desc');

    const response = await api.get(`/tasks?${params.toString()}`);
    const totalCount = parseInt(response.headers['x-total-count'] || '0', 10);
    
    return {
      tasks: response.data,
      totalCount,
      hasMore: page * limit < totalCount,
      nextPage: page + 1,
    };
  },

  getAllTasks: async (search = '') => {
    const params = search ? `?q=${search}` : '';
    const response = await api.get(`/tasks${params}`);
    return response.data;
  },

  createTask: async (task) => {
    const response = await api.post('/tasks', {
      ...task,
      createdAt: new Date().toISOString(),
    });
    return response.data;
  },

  updateTask: async ({ id, ...updates }) => {
    const response = await api.patch(`/tasks/${id}`, updates);
    return response.data;
  },

  deleteTask: async (id) => {
    await api.delete(`/tasks/${id}`);
    return id;
  },
};

export default api;