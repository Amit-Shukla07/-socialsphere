import * as postService from '../services/post.service.js';
import { sendSuccess } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const createPost = asyncHandler(async (req, res) => {
  const post = await postService.createPost(req.user._id, req.body);
  sendSuccess(res, { statusCode: 201, message: 'Post created', data: { post } });
});

export const getFeed = asyncHandler(async (req, res) => {
  const result = await postService.getFeed(req.user._id, {
    page: req.query.page,
    limit: req.query.limit,
  });
  sendSuccess(res, { data: result });
});

export const getUserPosts = asyncHandler(async (req, res) => {
  const result = await postService.getPostsByUser(req.params.userId, req.user._id, {
    page: req.query.page,
    limit: req.query.limit,
  });
  sendSuccess(res, { data: result });
});

export const toggleLike = asyncHandler(async (req, res) => {
  const post = await postService.toggleLike(req.params.postId, req.user._id);
  sendSuccess(res, { data: { post } });
});

export const deletePost = asyncHandler(async (req, res) => {
  await postService.deletePost(req.params.postId, req.user._id, req.user.role === 'admin');
  sendSuccess(res, { message: 'Post deleted' });
});
