import { Router } from 'express';
import * as adminController from '../controllers/admin.controller.js';
import { protect } from '../middleware/auth.middleware.js';
import { restrictTo } from '../middleware/role.middleware.js';

const router = Router();

router.use(protect, restrictTo('admin'));

router.get('/dashboard', adminController.getDashboard);

export default router;
