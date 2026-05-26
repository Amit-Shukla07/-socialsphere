import * as commentService from '../services/comment.service.js';
import { sendSuccess } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const createComment = asyncHandler(async (req, res) => {
  const comment = await commentService.addComment(req.params.postId, req.user._id, req.body.text);
  sendSuccess(res, { statusCode: 201, message: 'Comment added', data: { comment } });
});

export const getComments = asyncHandler(async (req, res) => {
  const result = await commentService.getComments(req.params.postId, {
    page: Number(req.query.page) || 1,
    limit: Number(req.query.limit) || 20,
  });
  sendSuccess(res, { data: result });
});
