import { Router } from 'express';
import JobController from './job.controller';
import protect from '../../common/middlewares/auth.middleware';
import restrictTo from '../../common/middlewares/role.middleware';
import validate from '../../common/middlewares/validate.middleware';
import { createJobSchema, updateJobSchema } from './job.validation';

const router = Router();

// Public routes to explore job openings
router.get('/', JobController.listJobs);
router.get('/:id', JobController.getJob);

// Private routes to post a job vacancy
router.post(
  '/',
  protect,
  restrictTo('recruiter', 'admin'),
  validate(createJobSchema),
  JobController.createJob
);

router.patch(
  '/:id',
  protect,
  restrictTo('recruiter', 'admin'),
  validate(updateJobSchema),
  JobController.updateJob
);

router.delete(
  '/:id',
  protect,
  restrictTo('recruiter', 'admin'),
  JobController.deleteJob
);

export default router;
