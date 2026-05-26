import api from './api.js';

export const getComments = (postId) => api.get(`/posts/${postId}/comments`);
export const addComment = (postId, text) =>
  api.post(`/posts/${postId}/comments`, { text });
