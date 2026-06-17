import { Router } from 'express';
import CandidateController from './candidate.controller';
import protect from '../../common/middlewares/auth.middleware';
import restrictTo from '../../common/middlewares/role.middleware';
import validate from '../../common/middlewares/validate.middleware';
import { updateCandidateSchema } from './candidate.validation';
import { uploadCVMiddleware } from '../../common/middlewares/upload.middleware';

const router = Router();

// Secure candidate profile operations
router.use(protect);
router.use(restrictTo('candidate'));

router.get('/me', CandidateController.getMyProfile);
router.patch('/me', validate(updateCandidateSchema), CandidateController.updateMyProfile);

// CV routes
router.get('/me/cv', CandidateController.getCurrentCV);
router.get('/me/cv/history', CandidateController.getCVHistory);
router.post('/me/cv', uploadCVMiddleware.single('file'), CandidateController.uploadCV);

export default router;
