import * as userService from '../services/user.service.js';
import { sendSuccess } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getDashboard = asyncHandler(async (req, res) => {
  const stats = await userService.getAdminStats();
  sendSuccess(res, { data: { stats } });
});
