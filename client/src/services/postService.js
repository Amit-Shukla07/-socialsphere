import api from './api.js';

export const getFeed = (page = 1) => api.get('/posts/feed', { params: { page } });
export const createPost = (payload) => api.post('/posts', payload);
export const getUserPosts = (userId, page = 1) =>
  api.get(`/posts/user/${userId}`, { params: { page } });
export const toggleLike = (postId) => api.patch(`/posts/${postId}/like`);
export const deletePost = (postId) => api.delete(`/posts/${postId}`);
