import { Router } from 'express';
import CompanyController from './company.controller';
import protect from '../../common/middlewares/auth.middleware';
import restrictTo from '../../common/middlewares/role.middleware';
import validate from '../../common/middlewares/validate.middleware';
import { createCompanySchema } from './company.validation';

const router = Router();

// Public routes
router.get('/', CompanyController.listCompanies);
router.get('/:id', CompanyController.getCompany);

// Private routes for recruiter / admin
router.post(
  '/', 
  protect, 
  restrictTo('recruiter', 'admin'), 
  validate(createCompanySchema), 
  CompanyController.createCompany
);

export default router;
