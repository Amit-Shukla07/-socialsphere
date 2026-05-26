import * as authService from '../services/auth.service.js';
import { sendSuccess } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const register = asyncHandler(async (req, res) => {
  const result = await authService.registerUser(req.body);
  sendSuccess(res, { statusCode: 201, message: 'Account created', data: result });
});

export const login = asyncHandler(async (req, res) => {
  const result = await authService.loginUser(req.body);
  sendSuccess(res, { message: 'Logged in', data: result });
});

export const logout = asyncHandler(async (req, res) => {
  sendSuccess(res, { message: 'Logged out' });
});

export const getMe = asyncHandler(async (req, res) => {
  const user = await authService.getCurrentUser(req.user._id);
  sendSuccess(res, { data: { user } });
});
