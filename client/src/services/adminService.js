import api from './api.js';

export const getDashboard = () => api.get('/admin/dashboard');
