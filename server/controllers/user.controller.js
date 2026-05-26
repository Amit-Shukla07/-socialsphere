import * as userService from '../services/user.service.js';
import { sendSuccess } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getProfile = asyncHandler(async (req, res) => {
  const profile = await userService.getUserProfile(req.params.userId, req.user._id);
  sendSuccess(res, { data: { profile } });
});

export const updateProfile = asyncHandler(async (req, res) => {
  const profile = await userService.updateUserProfile(req.user._id, req.body);
  sendSuccess(res, { message: 'Profile updated', data: { profile } });
});

export const searchUsers = asyncHandler(async (req, res) => {
  const result = await userService.searchUsers(req.query.q, req.user._id, {
    page: req.query.page,
    limit: req.query.limit,
  });
  sendSuccess(res, { data: result });
});

export const followUser = asyncHandler(async (req, res) => {
  const profile = await userService.followUser(req.user._id, req.params.userId);
  sendSuccess(res, { message: 'User followed', data: { profile } });
});

export const unfollowUser = asyncHandler(async (req, res) => {
  const profile = await userService.unfollowUser(req.user._id, req.params.userId);
  sendSuccess(res, { message: 'User unfollowed', data: { profile } });
});
