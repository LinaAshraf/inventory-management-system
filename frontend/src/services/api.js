import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8001/api';


const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});


api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});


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


export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  logout: () => api.post('/auth/logout'),
  me: () => api.get('/auth/me'),
  updateProfile: (data) => api.patch('/auth/me', data),
  forgotPassword: (data) => api.post('/auth/forgot-password', data),
  resetPassword: (data) => api.post('/auth/reset-password', data),
};


export const itemsAPI = {
  list: (params) => api.get('/items', { params }),
  get: (id) => api.get(`/items/${id}`),
  create: (data) => {
    const formData = new FormData();
    Object.keys(data).forEach(key => {
      if (key === 'image_file' && data[key] instanceof File) {
        formData.append('image_file', data[key]);
      } else if (key !== 'image_file') {
        formData.append(key, data[key]);
      }
    });
    return api.post('/items', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  update: (id, data) => {
    if (data.image_file instanceof File) {
      const formData = new FormData();
      Object.keys(data).forEach(key => {
        if (key === 'image_file') {
          formData.append('image_file', data[key]);
        } else {
          formData.append(key, data[key]);
        }
      });
      return api.post(`/items/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
    } else {
      return api.put(`/items/${id}`, data);
    }
  },
  delete: (id) => api.delete(`/items/${id}`),
};


export const clientsAPI = {
  list: (params) => api.get('/clients', { params }),
  get: (id) => api.get(`/clients/${id}`),
  create: (data) => api.post('/clients', data),
  update: (id, data) => api.put(`/clients/${id}`, data),
  delete: (id) => api.delete(`/clients/${id}`),
};


export const checkoutAPI = {
  checkout: (data) => api.post('/checkout', data),
};


export const ordersAPI = {
  list: (params) => api.get('/orders', { params }),
  get: (receiptRef) => api.get(`/orders/${receiptRef}`),
};


export const reportsAPI = {
  summary: () => api.get('/reports/summary'),
  revenueByMonth: () => api.get('/reports/revenue-by-month'),
  salesByCategory: () => api.get('/reports/sales-by-category'),
  exportPdf: () => api.post('/reports/export-pdf'),
};


export const dashboardAPI = {
  kpis: () => api.get('/dashboard/kpis'),
  topClientsBySales: () => api.get('/dashboard/top-clients-by-sales'),
};


export const filesAPI = {
  list: () => api.get('/files'),
  upload: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post('/files', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};

export default api;

