import { Router } from 'express';
import CandidateController from './candidate.controller';
import protect from '../../common/middlewares/auth.middleware';
import restrictTo from '../../common/middlewares/role.middleware';
import validate from '../../common/middlewares/validate.middleware';
import { updateCandidateSchema } from './candidate.validation';

const router = Router();

// Secure candidate profile operations
router.use(protect);

router.get('/me', restrictTo('candidate'), CandidateController.getMyProfile);
router.patch('/me', restrictTo('candidate'), validate(updateCandidateSchema), CandidateController.updateMyProfile);

export default router;
