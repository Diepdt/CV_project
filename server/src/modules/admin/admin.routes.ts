import { Router } from 'express';
import AdminController from './admin.controller';
import protect from '../../common/middlewares/auth.middleware';
import restrictTo from '../../common/middlewares/role.middleware';

const router = Router();

// Secure admin routes
router.use(protect);
router.use(restrictTo('admin'));

router.get('/stats', AdminController.getStats);

router.get('/users', AdminController.listUsers);
router.patch('/users/:id/role', AdminController.updateUserRole);

router.patch('/jobs/:id/moderate', AdminController.moderateJob);

router.get('/ai-logs', AdminController.getAILogs);

export default router;
