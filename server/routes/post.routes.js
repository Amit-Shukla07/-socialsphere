import { Router } from 'express';
import * as postController from '../controllers/post.controller.js';
import { protect } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import {
  createPostSchema,
  postIdParamSchema,
  feedQuerySchema,
  userPostsSchema,
} from '../validations/post.validation.js';

const router = Router();

router.use(protect);

router.get('/feed', validate(feedQuerySchema), postController.getFeed);
router.post('/', validate(createPostSchema), postController.createPost);
router.get('/user/:userId', validate(userPostsSchema), postController.getUserPosts);
router.patch('/:postId/like', validate(postIdParamSchema), postController.toggleLike);
router.delete('/:postId', validate(postIdParamSchema), postController.deletePost);

export default router;
