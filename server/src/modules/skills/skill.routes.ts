import { Router } from 'express';
import SkillController from './skill.controller';
import protect from '../../common/middlewares/auth.middleware';
import restrictTo from '../../common/middlewares/role.middleware';

const router = Router();

router.get('/', SkillController.list);

// Admin only route to add new skills to catalog
router.post(
  '/',
  protect,
  restrictTo('admin'),
  SkillController.create
);

export default router;
