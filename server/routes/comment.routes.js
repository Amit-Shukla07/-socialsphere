import { Router } from 'express';
import * as commentController from '../controllers/comment.controller.js';
import { protect } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { createCommentSchema, postIdParamSchema } from '../validations/post.validation.js';

const router = Router({ mergeParams: true });

router.use(protect);

router.get('/:postId/comments', validate(postIdParamSchema), commentController.getComments);
router.post('/:postId/comments', validate(createCommentSchema), commentController.createComment);

export default router;
