import { Router } from 'express';
import AIController from './ai.controller';
import protect from '../../common/middlewares/auth.middleware';
import restrictTo from '../../common/middlewares/role.middleware';

const router = Router();

// Secure AI service endpoints
router.use(protect);
router.use(restrictTo('recruiter', 'admin'));

router.post('/parse', AIController.parse);
router.post('/match', AIController.match);

export default router;
