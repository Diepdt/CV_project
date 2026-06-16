import { Router } from 'express';
import InterviewController from './interview.controller';
import protect from '../../common/middlewares/auth.middleware';
import restrictTo from '../../common/middlewares/role.middleware';
import validate from '../../common/middlewares/validate.middleware';
import { scheduleInterviewSchema } from './interview.validation';

const router = Router();

// All interview routes require authentication
router.use(protect);

router.post(
  '/',
  restrictTo('recruiter', 'admin'),
  validate(scheduleInterviewSchema),
  InterviewController.schedule
);

router.get(
  '/me',
  restrictTo('candidate', 'recruiter', 'admin'),
  InterviewController.listMyInterviews
);

router.get(
  '/:id',
  restrictTo('candidate', 'recruiter', 'admin'),
  InterviewController.getDetails
);

export default router;
