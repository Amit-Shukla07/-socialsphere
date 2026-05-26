import api from './api.js';

export const getProfile = (userId) => api.get(`/users/${userId}`);
export const updateProfile = (payload) => api.patch('/users/profile', payload);
export const searchUsers = (q, page = 1) => api.get('/users/search', { params: { q, page } });
export const followUser = (userId) => api.post(`/users/${userId}/follow`);
export const unfollowUser = (userId) => api.delete(`/users/${userId}/follow`);
