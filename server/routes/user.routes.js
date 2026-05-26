import { Router } from 'express';
import * as userController from '../controllers/user.controller.js';
import { protect } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import {
  updateProfileSchema,
  userIdParamSchema,
  searchUsersSchema,
} from '../validations/user.validation.js';

const router = Router();

router.use(protect);

router.get('/search', validate(searchUsersSchema), userController.searchUsers);
router.patch('/profile', validate(updateProfileSchema), userController.updateProfile);
router.get('/:userId', validate(userIdParamSchema), userController.getProfile);
router.post('/:userId/follow', validate(userIdParamSchema), userController.followUser);
router.delete('/:userId/follow', validate(userIdParamSchema), userController.unfollowUser);

export default router;
