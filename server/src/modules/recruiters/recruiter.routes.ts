import { Router } from 'express';
import RecruiterController from './recruiter.controller';
import protect from '../../common/middlewares/auth.middleware';
import restrictTo from '../../common/middlewares/role.middleware';
import validate from '../../common/middlewares/validate.middleware';
import { updateRecruiterSchema } from './recruiter.validation';

const router = Router();

// Secure recruiter profile operations
router.use(protect);

router.get('/me', restrictTo('recruiter'), RecruiterController.getMyProfile);
router.patch('/me', restrictTo('recruiter'), validate(updateRecruiterSchema), RecruiterController.updateMyProfile);

export default router;
