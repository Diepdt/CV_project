import { Router } from 'express';
import UserController from './user.controller';
import protect from '../../common/middlewares/auth.middleware';
import validate from '../../common/middlewares/validate.middleware';
import { updateUserSchema } from './user.validation';

const router = Router();

// All user routes require authentication
router.use(protect);

router.get('/profile', UserController.getProfile);
router.patch('/profile', validate(updateUserSchema), UserController.updateProfile);

export default router;
