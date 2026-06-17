import { Router } from 'express';
import ApplicationController from './application.controller';
import protect from '../../common/middlewares/auth.middleware';
import restrictTo from '../../common/middlewares/role.middleware';
import validate from '../../common/middlewares/validate.middleware';
import { createApplicationSchema, updateApplicationStatusSchema } from './application.validation';

const router = Router();

// All application routes require authentication
router.use(protect);

router.post(
  '/',
  restrictTo('candidate'),
  validate(createApplicationSchema),
  ApplicationController.apply
);

router.get(
  '/me',
  restrictTo('candidate'),
  ApplicationController.getMyApplications
);

router.get(
  '/job/:jobId',
  restrictTo('recruiter', 'admin'),
  ApplicationController.getJobApplications
);

router.get(
  '/:id',
  restrictTo('candidate', 'recruiter', 'admin'),
  ApplicationController.getDetails
);

router.patch(
  '/:id/status',
  restrictTo('recruiter', 'admin'),
  validate(updateApplicationStatusSchema),
  ApplicationController.updateStatus
);

export default router;
