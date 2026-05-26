import api from './api.js';

export const getNotifications = (page = 1) =>
  api.get('/notifications', { params: { page } });
export const markNotificationsRead = () => api.patch('/notifications/read');
export const getUnreadCount = () => api.get('/notifications/unread-count');
