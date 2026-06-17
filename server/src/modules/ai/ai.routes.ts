import { Router } from 'express';
import AIController from './ai.controller';
import protect from '../../common/middlewares/auth.middleware';
import restrictTo from '../../common/middlewares/role.middleware';

const router = Router();

router.use(protect);

router.post('/analyze-cv', restrictTo('candidate', 'recruiter', 'admin'), AIController.analyzeCV);
router.post('/analyze-job', restrictTo('recruiter', 'admin'), AIController.analyzeJob);
router.post('/match-cv-job', restrictTo('candidate', 'recruiter', 'admin'), AIController.matchCVWithJob);
router.post('/improve-cv', restrictTo('candidate', 'recruiter', 'admin'), AIController.improveCV);
router.post('/generate-interview-questions', restrictTo('candidate', 'recruiter', 'admin'), AIController.generateInterviewQuestions);

export default router;
