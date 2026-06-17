import { Router } from 'express';
import MatchController from './match.controller';
import protect from '../../common/middlewares/auth.middleware';
import restrictTo from '../../common/middlewares/role.middleware';

const router = Router();

router.use(protect);

router.get('/candidates/matches', restrictTo('candidate'), MatchController.getCandidateMatches);
router.get('/jobs/:jobId/matches', restrictTo('recruiter', 'admin'), MatchController.getJobMatches);

export default router;
